import fs from "fs";
import path from "path";

type AccessAuditEntry = {
  at: string;
  ip: string;
  key: string;
  success: boolean;
  reason?: string;
  destination?: string;
  scope?: string;
  tenantSlug?: string;
};

const dataDir = path.join(process.cwd(), "tmp");
const dataFile = path.join(dataDir, "access-audit.json");

function ensureStore() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(dataFile)) fs.writeFileSync(dataFile, JSON.stringify([], null, 2), "utf-8");
}

export function appendAccessAudit(entry: AccessAuditEntry) {
  ensureStore();
  const raw = fs.readFileSync(dataFile, "utf-8");
  const rows = JSON.parse(raw) as AccessAuditEntry[];
  rows.push(entry);
  fs.writeFileSync(dataFile, JSON.stringify(rows, null, 2), "utf-8");
}
