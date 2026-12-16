import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updatePrinterAdapterGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adapterModel: {
      displayName: 'AdapterModel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    calibrationTimestamp: {
      displayName: 'CalibrationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    firmwareVersion: {
      displayName: 'FirmwareVersion';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    gateStatus: {
      displayName: 'GateStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    printCapable: {
      displayName: 'PrintCapable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Updates the gate status of a printer adapter, serving as a separate acceptance gate for merchant mainnet qualification.
   */
  export interface Params {
    readonly adapterModel: ActionParam.PrimitiveType<'string'>;

    readonly calibrationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly firmwareVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly gateStatus: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly printCapable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the gate status of a printer adapter, serving as a separate acceptance gate for merchant mainnet qualification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updatePrinterAdapterGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updatePrinterAdapterGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the gate status of a printer adapter, serving as a separate acceptance gate for merchant mainnet qualification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} adapterModel
 * @param {ActionParam.PrimitiveType<"timestamp">} calibrationTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [firmwareVersion]
 * @param {ActionParam.PrimitiveType<"string">} gateStatus
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"boolean">} [printCapable]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updatePrinterAdapterGate extends ActionDefinition<updatePrinterAdapterGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updatePrinterAdapterGate';
    description: 'Updates the gate status of a printer adapter, serving as a separate acceptance gate for merchant mainnet qualification.';
    displayName: 'Update Printer Adapter Gate';
    modifiedEntities: {
      PrinterAdapter: {
        created: true;
        modified: false;
      };
    };
    parameters: updatePrinterAdapterGate.ParamsDefinition;
    rid: 'ri.action.update-printer-adapter-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-printer-adapter-gate';

    signatures: updatePrinterAdapterGate.Signatures;
  };
  apiName: 'updatePrinterAdapterGate';
  type: 'action';
  unsanitizedApiName: 'update-printer-adapter-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const updatePrinterAdapterGate: updatePrinterAdapterGate = {
  apiName: 'updatePrinterAdapterGate',
  type: 'action',
  unsanitizedApiName: 'update-printer-adapter-gate',
  osdkMetadata: $osdkMetadata,
};
