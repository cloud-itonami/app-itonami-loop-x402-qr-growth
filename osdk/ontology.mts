import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMerchantPilot = defineObject({
  apiName: "MerchantPilot",
  displayName: "Merchant Pilot",
  pluralDisplayName: "Merchant Pilots",
  description: "A qualified merchant enrolled in the x402 QR payment pilot program, representing a physical or digital storefront accepting Base USDC payments via QR code.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    merchantName: str(),
    pilotStatus: str(),
    registrationTimestamp: ts(),
    mainnetQualified: bool(),
    printerAdapterReady: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objObservationCycle = defineObject({
  apiName: "ObservationCycle",
  displayName: "Observation Cycle",
  pluralDisplayName: "Observation Cycles",
  description: "A bounded observation run against the x402.nexus QR capabilities endpoint, recording status, body digest, timestamp, and uncertainty.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    endpointUrl: str(),
    responseStatus: int(),
    bodyDigest: str(),
    observationTimestamp: ts(),
    uncertaintyScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIssuanceCommand = defineObject({
  apiName: "IssuanceCommand",
  displayName: "Issuance Command",
  pluralDisplayName: "Issuance Commands",
  description: "A stablecoin issuance command claimed by an authenticated terminal after settlement confirmation, binding the command to a validation digest.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimTimestamp: ts(),
    settlementAmount: dbl(),
    statusLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSettlementRecord = defineObject({
  apiName: "SettlementRecord",
  displayName: "Settlement Record",
  pluralDisplayName: "Settlement Records",
  description: "An on-chain or off-chain settlement event recorded by the Nexus when a customer approves Base USDC payment via QR.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    transactionHash: str(),
    settlementTimestamp: ts(),
    usdcAmount: dbl(),
    network: str(),
    confirmed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTerminalDevice = defineObject({
  apiName: "TerminalDevice",
  displayName: "Terminal Device",
  pluralDisplayName: "Terminal Devices",
  description: "An authenticated physical terminal device that claims issuance commands and acknowledges durable receipts for QR payment fulfillment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deviceSerial: str(),
    authenticationLevel: str(),
    lastHeartbeat: ts(),
    online: bool(),
    receiptAcknowledged: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrinterAdapter = defineObject({
  apiName: "PrinterAdapter",
  displayName: "Printer Adapter",
  pluralDisplayName: "Printer Adapters",
  description: "A hardware adapter gate that controls physical receipt printing capability, serving as a separate acceptance gate for merchant qualification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adapterModel: str(),
    gateStatus: str(),
    calibrationTimestamp: ts(),
    printCapable: bool(),
    firmwareVersion: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMerchantObservationCycles = defineLink({
  apiName: "merchantObservationCycles",
  one: {
    object: objMerchantPilot,
    metadata: {
      apiName: "observationCycles",
      displayName: "observationCycles",
      pluralDisplayName: "observationCycles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationCycle,
    metadata: {
      apiName: "merchantPilot",
      displayName: "merchantPilot",
      pluralDisplayName: "merchantPilot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSettlementIssuanceCommands = defineLink({
  apiName: "settlementIssuanceCommands",
  one: {
    object: objSettlementRecord,
    metadata: {
      apiName: "issuanceCommands",
      displayName: "issuanceCommands",
      pluralDisplayName: "issuanceCommands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIssuanceCommand,
    metadata: {
      apiName: "settlementRecord",
      displayName: "settlementRecord",
      pluralDisplayName: "settlementRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTerminalIssuanceClaims = defineLink({
  apiName: "terminalIssuanceClaims",
  one: {
    object: objTerminalDevice,
    metadata: {
      apiName: "claimedCommands",
      displayName: "claimedCommands",
      pluralDisplayName: "claimedCommands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIssuanceCommand,
    metadata: {
      apiName: "terminalDevice",
      displayName: "terminalDevice",
      pluralDisplayName: "terminalDevice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMerchantPrinterAdapters = defineLink({
  apiName: "merchantPrinterAdapters",
  one: {
    object: objMerchantPilot,
    metadata: {
      apiName: "printerAdapters",
      displayName: "printerAdapters",
      pluralDisplayName: "printerAdapters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrinterAdapter,
    metadata: {
      apiName: "merchantPilot",
      displayName: "merchantPilot",
      pluralDisplayName: "merchantPilot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTerminalSettlementRecords = defineLink({
  apiName: "terminalSettlementRecords",
  one: {
    object: objTerminalDevice,
    metadata: {
      apiName: "settledRecords",
      displayName: "settledRecords",
      pluralDisplayName: "settledRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSettlementRecord,
    metadata: {
      apiName: "terminalDevice",
      displayName: "terminalDevice",
      pluralDisplayName: "terminalDevice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "x402QrGrowthToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "x402QrGrowthGovernedRecords",
      displayName: "x402QrGrowthGovernedRecords",
      pluralDisplayName: "x402QrGrowthGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMerchantPilot,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "x402QrGrowthToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "x402QrGrowthDomainItems",
      displayName: "x402QrGrowthDomainItems",
      pluralDisplayName: "x402QrGrowthDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMerchantPilot,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterMerchantPilot = defineCreateObjectAction({
  objectType: objMerchantPilot,
  apiName: "register-merchant-pilot",
  displayName: "Register Merchant Pilot",
  description: "Registers a new merchant into the x402 QR payment pilot program, setting initial qualification status and recording registration timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    merchantName: reqStr(),
    pilotStatus: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunObservationCycle = defineCreateObjectAction({
  objectType: objObservationCycle,
  apiName: "run-observation-cycle",
  displayName: "Run Observation Cycle",
  description: "Performs one bounded GET against the x402.nexus QR capabilities endpoint and records status, body digest, timestamp, and uncertainty.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    endpointUrl: reqStr(),
    responseStatus: reqInt(),
    bodyDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClaimIssuanceCommand = defineCreateObjectAction({
  objectType: objIssuanceCommand,
  apiName: "claim-issuance-command",
  displayName: "Claim Issuance Command",
  description: "Allows an authenticated terminal device to claim a stablecoin issuance command after settlement confirmation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimTimestamp: reqTs(),
    settlementAmount: reqDbl(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSettlementEvent = defineCreateObjectAction({
  objectType: objSettlementRecord,
  apiName: "record-settlement-event",
  displayName: "Record Settlement Event",
  description: "Records a Base USDC settlement event when a customer approves payment via QR code on the Nexus.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    transactionHash: reqStr(),
    settlementTimestamp: reqTs(),
    usdcAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdatePrinterAdapterGate = defineCreateObjectAction({
  objectType: objPrinterAdapter,
  apiName: "update-printer-adapter-gate",
  displayName: "Update Printer Adapter Gate",
  description: "Updates the gate status of a printer adapter, serving as a separate acceptance gate for merchant mainnet qualification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    adapterModel: reqStr(),
    gateStatus: reqStr(),
    calibrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcknowledgeDurableReceipt = defineCreateObjectAction({
  objectType: objTerminalDevice,
  apiName: "acknowledge-durable-receipt",
  displayName: "Acknowledge Durable Receipt",
  description: "Marks a terminal device as having acknowledged its durable receipt for a claimed issuance command.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deviceSerial: reqStr(),
    authenticationLevel: reqStr(),
    lastHeartbeat: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
