import { ServiceRequest } from "@/types/operations/service-request";
import { addServiceRequest } from "@/lib/temp/service-request-store";

export async function createServiceRequest(
  input: Partial<ServiceRequest>
): Promise<ServiceRequest> {
  if (!input.issueDescription) {
    throw new Error("Issue description is required");
  }

  const now = new Date().toISOString();

  const request: ServiceRequest = {
    id: crypto.randomUUID(),
    tenantId: input.tenantId || "demo-tenant",
    driverId: input.driverId || "demo-driver",
    equipmentType: input.equipmentType || "truck",
    unitNumber: input.unitNumber,
    trailerNumber: input.trailerNumber,
    issueDescription: input.issueDescription,
    severity: input.severity || "medium",
    equipmentOperational: input.equipmentOperational ?? true,
    canWaitForSafeHaven: input.canWaitForSafeHaven ?? true,
    warningLightsPresent: input.warningLightsPresent ?? false,
    fluidLeakPresent: input.fluidLeakPresent ?? false,
    tireIssuePresent: input.tireIssuePresent ?? false,
    affectingSafety: input.affectingSafety ?? false,
    affectingLoadSecurity: input.affectingLoadSecurity ?? false,
    affectingDotCompliance: input.affectingDotCompliance ?? false,
    driverHasFunds: input.driverHasFunds ?? false,
    estimatedCost: input.estimatedCost,
    location: input.location,
    createdAt: now,
    updatedAt: now,
    status: "submitted",
    adminNotes: "",
  };

  addServiceRequest(request);
  console.log("SERVICE REQUEST CREATED:", request);

  return request;
}