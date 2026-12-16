import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordSettlementEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    confirmed: {
      displayName: 'Confirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    network: {
      displayName: 'Network';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    settlementTimestamp: {
      displayName: 'SettlementTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    transactionHash: {
      displayName: 'TransactionHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    usdcAmount: {
      displayName: 'UsdcAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records a Base USDC settlement event when a customer approves payment via QR code on the Nexus.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly confirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly network?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly settlementTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly transactionHash: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly usdcAmount: ActionParam.PrimitiveType<'double'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a Base USDC settlement event when a customer approves payment via QR code on the Nexus.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordSettlementEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordSettlementEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a Base USDC settlement event when a customer approves payment via QR code on the Nexus.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"boolean">} [confirmed]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [network]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} settlementTimestamp
 * @param {ActionParam.PrimitiveType<"string">} transactionHash
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"double">} usdcAmount
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordSettlementEvent extends ActionDefinition<recordSettlementEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordSettlementEvent';
    description: 'Records a Base USDC settlement event when a customer approves payment via QR code on the Nexus.';
    displayName: 'Record Settlement Event';
    modifiedEntities: {
      SettlementRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordSettlementEvent.ParamsDefinition;
    rid: 'ri.action.record-settlement-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-settlement-event';

    signatures: recordSettlementEvent.Signatures;
  };
  apiName: 'recordSettlementEvent';
  type: 'action';
  unsanitizedApiName: 'record-settlement-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordSettlementEvent: recordSettlementEvent = {
  apiName: 'recordSettlementEvent',
  type: 'action',
  unsanitizedApiName: 'record-settlement-event',
  osdkMetadata: $osdkMetadata,
};
