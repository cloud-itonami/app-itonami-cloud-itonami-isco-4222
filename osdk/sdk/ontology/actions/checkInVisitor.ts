import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace checkInVisitor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    badgeIssued: {
      displayName: 'BadgeIssued';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    checkInTimestamp: {
      displayName: 'CheckInTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    visitorName: {
      displayName: 'VisitorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    visitPurpose: {
      displayName: 'VisitPurpose';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Records a new visitor check-in event at the kiosk, creating a visitor record with timestamp and purpose.
   */
  export interface Params {
    readonly badgeIssued: ActionParam.PrimitiveType<'boolean'>;

    readonly checkInTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly visitorName: ActionParam.PrimitiveType<'string'>;

    readonly visitPurpose?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new visitor check-in event at the kiosk, creating a visitor record with timestamp and purpose.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: checkInVisitor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<checkInVisitor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new visitor check-in event at the kiosk, creating a visitor record with timestamp and purpose.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} badgeIssued
 * @param {ActionParam.PrimitiveType<"timestamp">} checkInTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} visitorName
 * @param {ActionParam.PrimitiveType<"string">} [visitPurpose]
 */
export interface checkInVisitor extends ActionDefinition<checkInVisitor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'checkInVisitor';
    description: 'Records a new visitor check-in event at the kiosk, creating a visitor record with timestamp and purpose.';
    displayName: 'Check In Visitor';
    modifiedEntities: {
      VisitorRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: checkInVisitor.ParamsDefinition;
    rid: 'ri.action.check-in-visitor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'check-in-visitor';

    signatures: checkInVisitor.Signatures;
  };
  apiName: 'checkInVisitor';
  type: 'action';
  unsanitizedApiName: 'check-in-visitor';
  osdkMetadata: typeof $osdkMetadata;
}

export const checkInVisitor: checkInVisitor = {
  apiName: 'checkInVisitor',
  type: 'action',
  unsanitizedApiName: 'check-in-visitor',
  osdkMetadata: $osdkMetadata,
};
