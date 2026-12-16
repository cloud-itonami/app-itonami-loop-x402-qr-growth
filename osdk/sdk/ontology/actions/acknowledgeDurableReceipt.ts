import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace acknowledgeDurableReceipt {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authenticationLevel: {
      displayName: 'AuthenticationLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    deviceSerial: {
      displayName: 'DeviceSerial';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    lastHeartbeat: {
      displayName: 'LastHeartbeat';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    online: {
      displayName: 'Online';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    receiptAcknowledged: {
      displayName: 'ReceiptAcknowledged';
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
   * Marks a terminal device as having acknowledged its durable receipt for a claimed issuance command.
   */
  export interface Params {
    readonly authenticationLevel: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deviceSerial: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastHeartbeat: ActionParam.PrimitiveType<'timestamp'>;

    readonly online?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly receiptAcknowledged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a terminal device as having acknowledged its durable receipt for a claimed issuance command.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: acknowledgeDurableReceipt.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<acknowledgeDurableReceipt.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a terminal device as having acknowledged its durable receipt for a claimed issuance command.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} authenticationLevel
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deviceSerial
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastHeartbeat
 * @param {ActionParam.PrimitiveType<"boolean">} [online]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"boolean">} [receiptAcknowledged]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface acknowledgeDurableReceipt extends ActionDefinition<acknowledgeDurableReceipt.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'acknowledgeDurableReceipt';
    description: 'Marks a terminal device as having acknowledged its durable receipt for a claimed issuance command.';
    displayName: 'Acknowledge Durable Receipt';
    modifiedEntities: {
      TerminalDevice: {
        created: true;
        modified: false;
      };
    };
    parameters: acknowledgeDurableReceipt.ParamsDefinition;
    rid: 'ri.action.acknowledge-durable-receipt';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'acknowledge-durable-receipt';

    signatures: acknowledgeDurableReceipt.Signatures;
  };
  apiName: 'acknowledgeDurableReceipt';
  type: 'action';
  unsanitizedApiName: 'acknowledge-durable-receipt';
  osdkMetadata: typeof $osdkMetadata;
}

export const acknowledgeDurableReceipt: acknowledgeDurableReceipt = {
  apiName: 'acknowledgeDurableReceipt',
  type: 'action',
  unsanitizedApiName: 'acknowledge-durable-receipt',
  osdkMetadata: $osdkMetadata,
};
