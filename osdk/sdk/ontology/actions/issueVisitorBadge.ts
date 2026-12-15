import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueVisitorBadge {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    badgeCode: {
      displayName: 'BadgeCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    badgeValidHours: {
      displayName: 'BadgeValidHours';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    issuanceTimestamp: {
      displayName: 'IssuanceTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    retrieved: {
      displayName: 'Retrieved';
      multiplicity: false;
      nullable: true;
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
   * Triggers badge issuance for a checked-in visitor, requiring governor approval if the visit is safety-critical.
   */
  export interface Params {
    readonly badgeCode: ActionParam.PrimitiveType<'string'>;

    readonly badgeValidHours: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuanceTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly retrieved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers badge issuance for a checked-in visitor, requiring governor approval if the visit is safety-critical.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueVisitorBadge.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueVisitorBadge.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers badge issuance for a checked-in visitor, requiring governor approval if the visit is safety-critical.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} badgeCode
 * @param {ActionParam.PrimitiveType<"integer">} badgeValidHours
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} issuanceTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [retrieved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueVisitorBadge extends ActionDefinition<issueVisitorBadge.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueVisitorBadge';
    description: 'Triggers badge issuance for a checked-in visitor, requiring governor approval if the visit is safety-critical.';
    displayName: 'Issue Visitor Badge';
    modifiedEntities: {
      BadgeIssuance: {
        created: true;
        modified: false;
      };
    };
    parameters: issueVisitorBadge.ParamsDefinition;
    rid: 'ri.action.issue-visitor-badge';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-visitor-badge';

    signatures: issueVisitorBadge.Signatures;
  };
  apiName: 'issueVisitorBadge';
  type: 'action';
  unsanitizedApiName: 'issue-visitor-badge';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueVisitorBadge: issueVisitorBadge = {
  apiName: 'issueVisitorBadge',
  type: 'action',
  unsanitizedApiName: 'issue-visitor-badge',
  osdkMetadata: $osdkMetadata,
};
