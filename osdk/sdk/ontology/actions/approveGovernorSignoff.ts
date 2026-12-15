import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveGovernorSignoff {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    active: {
      displayName: 'Active';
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
    governorLevel: {
      displayName: 'GovernorLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastPolicyUpdate: {
      displayName: 'LastPolicyUpdate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    signOffRequired: {
      displayName: 'SignOffRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * A human operator approves a pending high-risk or safety-critical action proposed by the kiosk robot.
   */
  export interface Params {
    readonly active?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorLevel: ActionParam.PrimitiveType<'string'>;

    readonly lastPolicyUpdate: ActionParam.PrimitiveType<'timestamp'>;

    readonly signOffRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * A human operator approves a pending high-risk or safety-critical action proposed by the kiosk robot.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveGovernorSignoff.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveGovernorSignoff.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * A human operator approves a pending high-risk or safety-critical action proposed by the kiosk robot.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [active]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} lastPolicyUpdate
 * @param {ActionParam.PrimitiveType<"boolean">} signOffRequired
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveGovernorSignoff extends ActionDefinition<approveGovernorSignoff.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveGovernorSignoff';
    description: 'A human operator approves a pending high-risk or safety-critical action proposed by the kiosk robot.';
    displayName: 'Approve Governor Sign-Off';
    modifiedEntities: {
      ReceptionGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: approveGovernorSignoff.ParamsDefinition;
    rid: 'ri.action.approve-governor-signoff';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-governor-signoff';

    signatures: approveGovernorSignoff.Signatures;
  };
  apiName: 'approveGovernorSignoff';
  type: 'action';
  unsanitizedApiName: 'approve-governor-signoff';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveGovernorSignoff: approveGovernorSignoff = {
  apiName: 'approveGovernorSignoff',
  type: 'action',
  unsanitizedApiName: 'approve-governor-signoff',
  osdkMetadata: $osdkMetadata,
};
