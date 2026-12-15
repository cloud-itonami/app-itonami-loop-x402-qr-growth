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
    acceptanceGateStatus: {
      displayName: 'AcceptanceGateStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    adapterModel: {
      displayName: 'AdapterModel';
      multiplicity: false;
      nullable: false;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    installedAt: {
      displayName: 'InstalledAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    merchantPilotId: {
      displayName: 'MerchantPilotId';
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
   * Transition the printer adapter acceptance gate status based on physical inspection results.
   */
  export interface Params {
    readonly acceptanceGateStatus: ActionParam.PrimitiveType<'string'>;

    readonly adapterModel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly installedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly merchantPilotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transition the printer adapter acceptance gate status based on physical inspection results.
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
 * Transition the printer adapter acceptance gate status based on physical inspection results.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} acceptanceGateStatus
 * @param {ActionParam.PrimitiveType<"string">} adapterModel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} installedAt
 * @param {ActionParam.PrimitiveType<"string">} [merchantPilotId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updatePrinterAdapterGate extends ActionDefinition<updatePrinterAdapterGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updatePrinterAdapterGate';
    description: 'Transition the printer adapter acceptance gate status based on physical inspection results.';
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
