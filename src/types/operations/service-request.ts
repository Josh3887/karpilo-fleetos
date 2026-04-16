export type ServiceRequestSeverity = "low" | "medium" | "high" | "critical";

export type ServiceRequestStatus =
  | "submitted"
  | "in_review"
  | "approved"
  | "denied"
  | "in_progress"
  | "completed"
  | "closed";

export type ServiceRequestEquipmentType = "truck" | "trailer" | "apu";

export interface ServiceRequest {
  id: string;

  // Tenant / Driver Context
  tenantId: string;
  driverId: string;

  // Equipment
  equipmentType: ServiceRequestEquipmentType;
  unitNumber?: string;
  trailerNumber?: string;

  // Core Issue
  issueDescription: string;
  severity: ServiceRequestSeverity;

  // Operational Flags
  equipmentOperational: boolean;
  canWaitForSafeHaven: boolean;

  // Risk Indicators
  warningLightsPresent: boolean;
  fluidLeakPresent: boolean;
  tireIssuePresent: boolean;

  affectingSafety: boolean;
  affectingLoadSecurity: boolean;
  affectingDotCompliance: boolean;

  // Financial Context
  driverHasFunds: boolean;
  estimatedCost?: number;

  // Location / Time
  location?: string;
  createdAt: string;
  updatedAt?: string;

  // Workflow
  status: ServiceRequestStatus;
  adminNotes?: string;
}