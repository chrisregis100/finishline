export interface QueuedCheckIn {
  clientId: string;
  outcome: "done" | "partly" | "missed";
  note: string;
  createdAt: string;
}

export interface TodaySnapshot {
  title: string;
  dayLabel: string;
  task: string;
  detail: string;
  unitsDone: number;
  totalUnits: number;
  unitLabel: string;
  savedAt: string;
}

const DB_NAME = "finishline";
const VERSION = 1;

function openDb() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains("queue")) db.createObjectStore("queue", { keyPath: "clientId" });
      if (!db.objectStoreNames.contains("snapshot")) db.createObjectStore("snapshot");
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function enqueueCheckIn(item: QueuedCheckIn) {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction("queue", "readwrite");
    tx.objectStore("queue").put(item);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function readQueue() {
  const db = await openDb();
  return new Promise<QueuedCheckIn[]>((resolve, reject) => {
    const tx = db.transaction("queue", "readonly");
    const request = tx.objectStore("queue").getAll();
    request.onsuccess = () => resolve(request.result as QueuedCheckIn[]);
    request.onerror = () => reject(request.error);
  });
}

export async function removeQueued(clientId: string) {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction("queue", "readwrite");
    tx.objectStore("queue").delete(clientId);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function saveSnapshot(snapshot: TodaySnapshot) {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction("snapshot", "readwrite");
    tx.objectStore("snapshot").put(snapshot, "today");
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function readSnapshot() {
  const db = await openDb();
  return new Promise<TodaySnapshot | null>((resolve, reject) => {
    const tx = db.transaction("snapshot", "readonly");
    const request = tx.objectStore("snapshot").get("today");
    request.onsuccess = () => resolve((request.result as TodaySnapshot | undefined) ?? null);
    request.onerror = () => reject(request.error);
  });
}
