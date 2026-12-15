import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMerchantPilot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    lastObservedAt: {
      displayName: 'LastObservedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    merchantName: {
      displayName: 'MerchantName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    network: {
      displayName: 'Network';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    printerAdapterReady: {
      displayName: 'PrinterAdapterReady';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    qrCodeUrl: {
      displayName: 'QrCodeUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    qualificationStatus: {
      displayName: 'QualificationStatus';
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
   * Create a new merchant pilot record with initial qualification status and network assignment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastObservedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly merchantName: ActionParam.PrimitiveType<'string'>;

    readonly network: ActionParam.PrimitiveType<'string'>;

    readonly printerAdapterReady?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly qrCodeUrl: ActionParam.PrimitiveType<'string'>;

    readonly qualificationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new merchant pilot record with initial qualification status and network assignment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMerchantPilot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMerchantPilot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new merchant pilot record with initial qualification status and network assignment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastObservedAt]
 * @param {ActionParam.PrimitiveType<"string">} merchantName
 * @param {ActionParam.PrimitiveType<"string">} network
 * @param {ActionParam.PrimitiveType<"boolean">} [printerAdapterReady]
 * @param {ActionParam.PrimitiveType<"string">} qrCodeUrl
 * @param {ActionParam.PrimitiveType<"string">} [qualificationStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMerchantPilot extends ActionDefinition<registerMerchantPilot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMerchantPilot';
    description: 'Create a new merchant pilot record with initial qualification status and network assignment.';
    displayName: 'Register Merchant Pilot';
    modifiedEntities: {
      MerchantPilot: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMerchantPilot.ParamsDefinition;
    rid: 'ri.action.register-merchant-pilot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-merchant-pilot';

    signatures: registerMerchantPilot.Signatures;
  };
  apiName: 'registerMerchantPilot';
  type: 'action';
  unsanitizedApiName: 'register-merchant-pilot';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMerchantPilot: registerMerchantPilot = {
  apiName: 'registerMerchantPilot',
  type: 'action',
  unsanitizedApiName: 'register-merchant-pilot',
  osdkMetadata: $osdkMetadata,
};
