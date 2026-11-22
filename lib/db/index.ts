import { drizzle as drizzlePglite, type PgliteDatabase } from "drizzle-orm/pglite";
import { drizzle as drizzlePostgres, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { migrationSql } from "./migrate";
import { schema } from "./schema";

export type AppDatabase = PgliteDatabase<typeof schema> | PostgresJsDatabase<typeof schema>;

const globalForDb = globalThis as unknown as {
  finishlineDb?: AppDatabase;
  finishlineInit?: Promise<AppDatabase>;
};

async function createDatabase() {
  if (process.env.DATABASE_URL) {
    const postgres = (await import("postgres")).default;
    const client = postgres(process.env.DATABASE_URL, { max: 1 });
    await client.unsafe(migrationSql);
    return drizzlePostgres(client, { schema });
  }

  const { PGlite } = await import("@electric-sql/pglite");
  const dir = path.resolve(/*turbopackIgnore: true*/ process.cwd(), process.env.PGLITE_DIR ?? ".data/pglite");
  mkdirSync(dir, { recursive: true });
  try {
    const client = new PGlite(dir);
    await client.waitReady;
    await client.exec(migrationSql);
    return drizzlePglite(client, { schema });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (!/Aborted|lock|busy/i.test(message)) throw error;
    const client = new PGlite();
    await client.waitReady;
    await client.exec(migrationSql);
    return drizzlePglite(client, { schema });
  }
}

export const db: AppDatabase =
  globalForDb.finishlineDb ??
  (await (globalForDb.finishlineInit ??= createDatabase().then((created) => {
    globalForDb.finishlineDb = created;
    return created;
  })));

export function getDb() {
  return Promise.resolve(db);
}
