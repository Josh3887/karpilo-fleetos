export const carrierEstablishment = [
  {
    key: "regulatory",
    title: "Regulatory Identity",
    description: "Define the carrier’s legal business identity, operating intent, and regulatory posture inside the OS.",
    commands: [
      {
        key: "entity",
        label: "Entity",
        description: "Establish legal identity and naming structure.",
        actions: ["Company Name and DBA", "Contact", "Websites"]
      },
      {
        key: "tax_identity",
        label: "Tax Identity",
        description: "Capture EIN and formation state posture.",
        actions: ["EIN", "Formation State", "Tax Classification"]
      },
      {
        key: "intent",
        label: "Intent",
        description: "Define USDOT, MC, and operating authority direction.",
        actions: ["USDOT Intent", "MC Intent", "Operating Scope"]
      },
      {
        key: "designation",
        label: "Designation",
        description: "Carrier, broker, intermodal, or hybrid classification.",
        actions: ["Carrier", "Broker", "Intermodal", "Hybrid"]
      },
      {
        key: "readiness",
        label: "Readiness Status",
        description: "Track federal, state, and local readiness.",
        actions: ["Federal Status", "State Status", "Local Status", "Blocking Issues"]
      }
    ]
  }
,
  {
    key: "entity",
    title: "Entity & Division Index",
    description: "Map ownership, structure, divisions, facilities, and responsibility across the carrier.",
    commands: [
      { key: "entity_registry", label: "Entity Registry", description: "Define legal and operating entity structure.", actions: ["Parent Entity", "Operating Entity", "DBA Structure"] },
      { key: "divisions", label: "Divisions", description: "Organize specialized business lines and internal structure.", actions: ["Service Lines", "Specialized Divisions", "Internal Segments"] },
      { key: "facilities", label: "Facilities", description: "Map terminals, yards, branches, and locations.", actions: ["Terminal Locations", "Yards", "Branches"] },
      { key: "responsibility", label: "Responsibility", description: "Assign ownership and oversight across the organization.", actions: ["Oversight Roles", "Operational Ownership", "Reporting Structure"] }
    ]
  },
  {
    key: "equipment",
    title: "Equipment & Capacity Index",
    description: "Establish asset classes, readiness, utilization, and deployable capacity.",
    commands: [
      { key: "asset_classes", label: "Asset Classes", description: "Define units, trailers, and support equipment.", actions: ["Power Units", "Trailers", "Support Assets"] },
      { key: "assignment", label: "Assignment", description: "Map ownership, assignment, and utilization.", actions: ["Driver Assignment", "Lease Assignment", "Utilization Status"] },
      { key: "compliance", label: "Compliance", description: "Track inspections, validity, and readiness.", actions: ["Inspection Status", "Registration", "Compliance Holds"] },
      { key: "capacity", label: "Capacity", description: "Establish available and deployable capacity.", actions: ["Fleet Capacity", "Availability", "Operational Readiness"] }
    ]
  },
  {
    key: "operations",
    title: "Operations Index",
    description: "Define dispatch, freight scope, routing footprint, constraints, and execution posture.",
    commands: [
      { key: "dispatch", label: "Dispatch", description: "Define dispatch and execution model.", actions: ["Dispatch Structure", "Coverage Model", "Execution Flow"] },
      { key: "freight_scope", label: "Freight Scope", description: "Map freight types and specialization coverage.", actions: ["Freight Types", "Specializations", "Service Coverage"] },
      { key: "routing", label: "Routing", description: "Define terminal and routing footprint.", actions: ["Operating Regions", "Lane Strategy", "Terminal Footprint"] },
      { key: "constraints", label: "Constraints", description: "Track readiness blockers and operating limits.", actions: ["Policy Constraints", "Operational Limits", "Blocking Issues"] }
    ]
  }
];