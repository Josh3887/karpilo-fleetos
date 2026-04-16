export const commandPreviewMap = {
  regulatory: {
    label: "Regulatory Identity",
    description: "Define the carrier’s legal business identity, operating intent, and regulatory posture inside the OS.",
    commands: {
      entity: {
        label: "Entity Setup",
        description: "Establish legal identity, branding presence, and public business information."
      },
      tax: {
        label: "Tax Identity",
        description: "Capture EIN, formation state, and tax classification for compliance."
      },
      authority: {
        label: "Authority Intent",
        description: "Define USDOT, MC authority direction, and operational intent."
      },
      designation: {
        label: "Designation",
        description: "Classify the carrier as carrier, broker, intermodal, or hybrid."
      },
      readiness: {
        label: "Readiness Status",
        description: "Track federal, state, and local readiness before activation."
      }
    }
  }
};
