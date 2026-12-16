export const REPO_FULL_NAME = "cloud-itonami/app-itonami-loop-x402-qr-growth" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-loop-x402-qr-growth-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.x402qrgrowth" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLoopX402QrGrowth" as const;
export const ONTOLOGY_DISPLAY_NAME = "x402 QR Payment Growth Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for qualifying merchants, observing QR payment endpoints, issuing stablecoin settlement commands, and managing terminal device issuance through the x402.nexus payment loop." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "x402QrGrowthToRepositoryAnchor",
    "fromObject": "MerchantPilot",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "x402QrGrowthToCanonicalParent",
    "fromObject": "MerchantPilot",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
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
  "ObservationCycle": "entityId",
  "IssuanceCommand": "entityId",
  "SettlementRecord": "entityId",
  "TerminalDevice": "entityId",
  "PrinterAdapter": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-merchant-pilot": {
    "objectType": "MerchantPilot",
    "primaryKey": "entityId"
  },
  "run-observation-cycle": {
    "objectType": "ObservationCycle",
    "primaryKey": "entityId"
  },
  "claim-issuance-command": {
    "objectType": "IssuanceCommand",
    "primaryKey": "entityId"
  },
  "record-settlement-event": {
    "objectType": "SettlementRecord",
    "primaryKey": "entityId"
  },
  "update-printer-adapter-gate": {
    "objectType": "PrinterAdapter",
    "primaryKey": "entityId"
  },
  "acknowledge-durable-receipt": {
    "objectType": "TerminalDevice",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
