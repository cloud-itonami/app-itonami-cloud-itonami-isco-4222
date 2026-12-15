import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace routeInboundCall {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    callerNumber: {
      displayName: 'CallerNumber';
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
    dispositionCode: {
      displayName: 'DispositionCode';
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
    queueDurationSeconds: {
      displayName: 'QueueDurationSeconds';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    ringTimestamp: {
      displayName: 'RingTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Routes an incoming call through the contact-centre queue, assigning a disposition and recording queue duration.
   */
  export interface Params {
    readonly callerNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispositionCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly queueDurationSeconds?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ringTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Routes an incoming call through the contact-centre queue, assigning a disposition and recording queue duration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: routeInboundCall.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<routeInboundCall.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Routes an incoming call through the contact-centre queue, assigning a disposition and recording queue duration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} callerNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dispositionCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [queueDurationSeconds]
 * @param {ActionParam.PrimitiveType<"timestamp">} ringTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface routeInboundCall extends ActionDefinition<routeInboundCall.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'routeInboundCall';
    description: 'Routes an incoming call through the contact-centre queue, assigning a disposition and recording queue duration.';
    displayName: 'Route Inbound Call';
    modifiedEntities: {
      CallSession: {
        created: true;
        modified: false;
      };
    };
    parameters: routeInboundCall.ParamsDefinition;
    rid: 'ri.action.route-inbound-call';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'route-inbound-call';

    signatures: routeInboundCall.Signatures;
  };
  apiName: 'routeInboundCall';
  type: 'action';
  unsanitizedApiName: 'route-inbound-call';
  osdkMetadata: typeof $osdkMetadata;
}

export const routeInboundCall: routeInboundCall = {
  apiName: 'routeInboundCall',
  type: 'action',
  unsanitizedApiName: 'route-inbound-call',
  osdkMetadata: $osdkMetadata,
};
