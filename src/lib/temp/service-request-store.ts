import fs from "fs";
import path from "path";
import { ServiceRequest } from "@/types/operations/service-request";

const dataDir = path.join(process.cwd(), "tmp");
const dataFile = path.join(dataDir, "service-requests.json");

function ensureStore() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, JSON.stringify([], null, 2), "utf-8");
  }
}

export function addServiceRequest(request: ServiceRequest) {
  ensureStore();

  const raw = fs.readFileSync(dataFile, "utf-8");
  const requests: ServiceRequest[] = JSON.parse(raw);

  requests.push(request);

  fs.writeFileSync(dataFile, JSON.stringify(requests, null, 2), "utf-8");
}

export function getServiceRequests(): ServiceRequest[] {
  ensureStore();

  const raw = fs.readFileSync(dataFile, "utf-8");
  return JSON.parse(raw) as ServiceRequest[];
}