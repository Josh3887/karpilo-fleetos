import fs from "fs";
import path from "path";

type Entry = { key: string; count: number; expires: number };

const dataDir = path.join(process.cwd(), "tmp");
const dataFile = path.join(dataDir, "rate-limit.json");

function ensureStore() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(dataFile)) fs.writeFileSync(dataFile, JSON.stringify([], null, 2), "utf-8");
}

function readEntries(): Entry[] {
  ensureStore();
  return JSON.parse(fs.readFileSync(dataFile, "utf-8")) as Entry[];
}

function writeEntries(entries: Entry[]) {
  ensureStore();
  fs.writeFileSync(dataFile, JSON.stringify(entries, null, 2), "utf-8");
}

export function rateLimit(key: string, limit = 5, windowMs = 60000): boolean {
  const now = Date.now();
  const entries = readEntries().filter((e) => e.expires > now);
  const idx = entries.findIndex((e) => e.key === key);

  if (idx === -1) {
    entries.push({ key, count: 1, expires: now + windowMs });
    writeEntries(entries);
    return true;
  }

  if (entries[idx].count >= limit) {
    writeEntries(entries);
    return false;
  }

  entries[idx].count += 1;
  writeEntries(entries);
  return true;
}
