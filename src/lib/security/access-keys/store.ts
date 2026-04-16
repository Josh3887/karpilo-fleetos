import fs from "fs";
import path from "path";
import type { AccessKeyRecord } from "./types";
import { hashKey } from "./hash";

const dataDir = path.join(process.cwd(), "tmp");
const dataFile = path.join(dataDir, "access-keys.json");

function ensureStore() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(dataFile)) fs.writeFileSync(dataFile, JSON.stringify([], null, 2), "utf-8");
}

export function readAccessKeys(): AccessKeyRecord[] {
  ensureStore();
  return JSON.parse(fs.readFileSync(dataFile, "utf-8")) as AccessKeyRecord[];
}

export function writeAccessKeys(records: AccessKeyRecord[]) {
  ensureStore();
  fs.writeFileSync(dataFile, JSON.stringify(records, null, 2), "utf-8");
}

export function saveAccessKey(record: AccessKeyRecord) {
  const records = readAccessKeys();

  const hashed = {
    ...record,
    key: hashKey(record.key),
  };

  records.push(hashed);
  writeAccessKeys(records);

  return record; // return original (unhashed) to caller
}

export function findAccessKey(key: string): AccessKeyRecord | null {
  const records = readAccessKeys();
  const hashed = hashKey(key);
  return records.find((r) => r.key === hashed) || null;
}

export function revokeAccessKey(key: string) {
  const records = readAccessKeys();
  const hashed = hashKey(key);

  const updated = records.map(r =>
    r.key === hashed
      ? { ...r, revokedAt: new Date().toISOString(), active: false }
      : r
  );

  writeAccessKeys(updated);
  return updated.find(r => r.key === hashed) || null;
}
