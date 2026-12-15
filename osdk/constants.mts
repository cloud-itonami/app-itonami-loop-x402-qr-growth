export const REPO_FULL_NAME = "cloud-itonami/app-itonami-loop-x402-qr-growth" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-loop-x402-qr-growth-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.x402qrgrowth" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLoopX402QrGrowth" as const;
export const ONTOLOGY_DISPLAY_NAME = "x402 QR Payment Growth Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking merchant QR payment pilots, Base USDC settlement records, terminal issuance commands, and observation cycles within the x402.nexus growth loop." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/x402-qr-growth-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MerchantPilot": "entityId",
  "SettlementRecord": "entityId",
  "IssuanceCommand": "entityId",
  "TerminalDevice": "entityId",
  "ObservationCycle": "entityId",
  "PrinterAdapter": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-merchant-pilot": {
    "objectType": "MerchantPilot",
    "primaryKey": "entityId"
  },
  "record-settlement-event": {
    "objectType": "SettlementRecord",
    "primaryKey": "entityId"
  },
  "claim-issuance-command": {
    "objectType": "IssuanceCommand",
    "primaryKey": "entityId"
  },
  "acknowledge-durable-receipt": {
    "objectType": "IssuanceCommand",
    "primaryKey": "entityId"
  },
  "run-observation-cycle": {
    "objectType": "ObservationCycle",
    "primaryKey": "entityId"
  },
  "update-printer-adapter-gate": {
    "objectType": "PrinterAdapter",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
