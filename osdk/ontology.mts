import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-loop-x402-qr-growth under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMerchantPilot = defineObject({
  apiName: "MerchantPilot",
  displayName: "Merchant Pilot",
  pluralDisplayName: "Merchant Pilots",
  description: "A qualified merchant display location running a QR payment pilot on Base Sepolia or mainnet.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    merchantName: str(),
    qrCodeUrl: str(),
    network: str(),
    qualificationStatus: str(),
    printerAdapterReady: bool(),
    lastObservedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSettlementRecord = defineObject({
  apiName: "SettlementRecord",
  displayName: "Settlement Record",
  pluralDisplayName: "Settlement Records",
  description: "An on-chain Base USDC settlement event recorded by the Nexus after customer wallet approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    txHash: str(),
    amountUsdc: dbl(),
    settledAt: ts(),
    customerWalletHash: str(),
    merchantPilotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIssuanceCommand = defineObject({
  apiName: "IssuanceCommand",
  displayName: "Issuance Command",
  pluralDisplayName: "Issuance Commands",
  description: "A stable issuance command claimed by an authenticated terminal after settlement confirmation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    commandPayload: str(),
    claimedAt: ts(),
    terminalId: str(),
    settlementRecordId: str(),
    acknowledged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTerminalDevice = defineObject({
  apiName: "TerminalDevice",
  displayName: "Terminal Device",
  pluralDisplayName: "Terminal Devices",
  description: "A physical or logical terminal device authenticated to claim and acknowledge issuance commands.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deviceLabel: str(),
    authLevel: str(),
    lastHeartbeatAt: ts(),
    durableReceiptCapable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objObservationCycle = defineObject({
  apiName: "ObservationCycle",
  displayName: "Observation Cycle",
  pluralDisplayName: "Observation Cycles",
  description: "A bounded observation run that records endpoint status, body digest, timestamp, and uncertainty.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    endpointUrl: str(),
    httpStatus: int(),
    bodyDigest: str(),
    observedAt: ts(),
    uncertaintyScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrinterAdapter = defineObject({
  apiName: "PrinterAdapter",
  displayName: "Printer Adapter",
  pluralDisplayName: "Printer Adapters",
  description: "A physical printer adapter attached to a merchant pilot location, subject to separate acceptance gating.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adapterModel: str(),
    acceptanceGateStatus: str(),
    installedAt: ts(),
    merchantPilotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMerchantPilotHasSettlementRecords = defineLink({
  apiName: "merchantPilotHasSettlementRecords",
  one: {
    object: objMerchantPilot,
    metadata: {
      apiName: "settlementRecords",
      displayName: "settlementRecords",
      pluralDisplayName: "settlementRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSettlementRecord,
    metadata: {
      apiName: "merchantPilot",
      displayName: "merchantPilot",
      pluralDisplayName: "merchantPilot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSettlementRecordTriggersIssuanceCommand = defineLink({
  apiName: "settlementRecordTriggersIssuanceCommand",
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

export const linkTerminalDeviceClaimsIssuanceCommands = defineLink({
  apiName: "terminalDeviceClaimsIssuanceCommands",
  one: {
    object: objTerminalDevice,
    metadata: {
      apiName: "claimedIssuanceCommands",
      displayName: "claimedIssuanceCommands",
      pluralDisplayName: "claimedIssuanceCommands",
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

export const linkMerchantPilotHasPrinterAdapters = defineLink({
  apiName: "merchantPilotHasPrinterAdapters",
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

export const linkObservationCycleMonitorsMerchantPilot = defineLink({
  apiName: "observationCycleMonitorsMerchantPilot",
  one: {
    object: objObservationCycle,
    metadata: {
      apiName: "monitoredMerchantPilots",
      displayName: "monitoredMerchantPilots",
      pluralDisplayName: "monitoredMerchantPilots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMerchantPilot,
    metadata: {
      apiName: "observationCycle",
      displayName: "observationCycle",
      pluralDisplayName: "observationCycle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterMerchantPilot = defineCreateObjectAction({
  objectType: objMerchantPilot,
  apiName: "register-merchant-pilot",
  displayName: "Register Merchant Pilot",
  description: "Create a new merchant pilot record with initial qualification status and network assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    merchantName: reqStr(),
    qrCodeUrl: reqStr(),
    network: reqStr(),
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
  description: "Log an on-chain Base USDC settlement with transaction hash, amount, and customer wallet reference.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    txHash: reqStr(),
    amountUsdc: reqDbl(),
    settledAt: reqTs(),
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
  description: "Authenticate a terminal and bind it to claim a pending issuance command from a settlement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commandPayload: reqStr(),
    claimedAt: reqTs(),
    terminalId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcknowledgeDurableReceipt = defineCreateObjectAction({
  objectType: objIssuanceCommand,
  apiName: "acknowledge-durable-receipt",
  displayName: "Acknowledge Durable Receipt",
  description: "Mark an issuance command as acknowledged by the terminal's durable receipt mechanism.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commandPayload: reqStr(),
    claimedAt: reqTs(),
    terminalId: reqStr(),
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
  description: "Execute a bounded GET observation against an endpoint and record status, digest, and uncertainty.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    endpointUrl: reqStr(),
    httpStatus: reqInt(),
    bodyDigest: reqStr(),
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
  description: "Transition the printer adapter acceptance gate status based on physical inspection results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    adapterModel: reqStr(),
    acceptanceGateStatus: reqStr(),
    installedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
