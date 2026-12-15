import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runObservationCycle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bodyDigest: {
      displayName: 'BodyDigest';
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
    endpointUrl: {
      displayName: 'EndpointUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    httpStatus: {
      displayName: 'HttpStatus';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    observedAt: {
      displayName: 'ObservedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    uncertaintyScore: {
      displayName: 'UncertaintyScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Execute a bounded GET observation against an endpoint and record status, digest, and uncertainty.
   */
  export interface Params {
    readonly bodyDigest: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endpointUrl: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly httpStatus: ActionParam.PrimitiveType<'integer'>;

    readonly observedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly uncertaintyScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute a bounded GET observation against an endpoint and record status, digest, and uncertainty.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runObservationCycle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runObservationCycle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute a bounded GET observation against an endpoint and record status, digest, and uncertainty.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bodyDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} endpointUrl
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} httpStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [observedAt]
 * @param {ActionParam.PrimitiveType<"double">} [uncertaintyScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runObservationCycle extends ActionDefinition<runObservationCycle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runObservationCycle';
    description: 'Execute a bounded GET observation against an endpoint and record status, digest, and uncertainty.';
    displayName: 'Run Observation Cycle';
    modifiedEntities: {
      ObservationCycle: {
        created: true;
        modified: false;
      };
    };
    parameters: runObservationCycle.ParamsDefinition;
    rid: 'ri.action.run-observation-cycle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-observation-cycle';

    signatures: runObservationCycle.Signatures;
  };
  apiName: 'runObservationCycle';
  type: 'action';
  unsanitizedApiName: 'run-observation-cycle';
  osdkMetadata: typeof $osdkMetadata;
}

export const runObservationCycle: runObservationCycle = {
  apiName: 'runObservationCycle',
  type: 'action',
  unsanitizedApiName: 'run-observation-cycle',
  osdkMetadata: $osdkMetadata,
};
