import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { eq } from "drizzle-orm";
import { isAdminEmail } from "./config";
import { db, getDb } from "./db";
import { authSchema, goals } from "./db/schema";
import { deliverPasswordReset } from "./mail";

const secret = process.env.BETTER_AUTH_SECRET || "dev-only-finishline-secret-change-me-32";

if (
  process.env.NODE_ENV === "production" &&
  !process.env.BETTER_AUTH_SECRET &&
  process.env.NEXT_PHASE !== "phase-production-build"
) {
  throw new Error("BETTER_AUTH_SECRET is required in production.");
}

const google =
  process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
    ? {
        clientId: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      }
    : null;

export const auth = betterAuth({
  appName: "FinishLine",
  secret,
  baseURL: {
    allowedHosts: ["localhost", "127.0.0.1", "*.vercel.app"],
    fallback: process.env.BETTER_AUTH_URL ?? "http://127.0.0.1:43123",
    protocol: process.env.NODE_ENV === "production" ? "auto" : "http",
  },
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: authSchema,
    camelCase: true,
  }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: async ({ user, url }) => {
      await deliverPasswordReset(user.email, url);
    },
  },
  socialProviders: google ? { google } : undefined,
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: true,
        defaultValue: "user",
        input: false,
      },
      timezone: {
        type: "string",
        required: true,
        defaultValue: "UTC",
        input: true,
      },
    },
    changeEmail: {
      enabled: true,
      updateEmailWithoutVerification: true,
    },
    deleteUser: {
      enabled: true,
      beforeDelete: async (user) => {
        const db = await getDb();
        await db
          .update(goals)
          .set({ status: "abandoned", updatedAt: new Date() })
          .where(eq(goals.userId, user.id));
      },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          if (!isAdminEmail(user.email)) return;
          return { data: { ...user, role: "admin" } };
        },
      },
    },
  },
  plugins: [nextCookies()],
});
