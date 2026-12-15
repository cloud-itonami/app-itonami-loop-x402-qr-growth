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
    acknowledged: {
      displayName: 'Acknowledged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    claimedAt: {
      displayName: 'ClaimedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    commandPayload: {
      displayName: 'CommandPayload';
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
    settlementRecordId: {
      displayName: 'SettlementRecordId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    terminalId: {
      displayName: 'TerminalId';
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
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Mark an issuance command as acknowledged by the terminal's durable receipt mechanism.
   */
  export interface Params {
    readonly acknowledged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly claimedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly commandPayload: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly settlementRecordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly terminalId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark an issuance command as acknowledged by the terminal's durable receipt mechanism.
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
 * Mark an issuance command as acknowledged by the terminal's durable receipt mechanism.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [acknowledged]
 * @param {ActionParam.PrimitiveType<"timestamp">} claimedAt
 * @param {ActionParam.PrimitiveType<"string">} commandPayload
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [settlementRecordId]
 * @param {ActionParam.PrimitiveType<"string">} terminalId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface acknowledgeDurableReceipt extends ActionDefinition<acknowledgeDurableReceipt.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'acknowledgeDurableReceipt';
    description: "Mark an issuance command as acknowledged by the terminal's durable receipt mechanism.";
    displayName: 'Acknowledge Durable Receipt';
    modifiedEntities: {
      IssuanceCommand: {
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
