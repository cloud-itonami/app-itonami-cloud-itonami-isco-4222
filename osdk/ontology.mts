import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-4222 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVisitorRecord = defineObject({
  apiName: "VisitorRecord",
  displayName: "Visitor Record",
  pluralDisplayName: "Visitor Records",
  description: "A person who has checked in at the reception kiosk, with associated visit metadata and badge issuance state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    visitorName: str(),
    checkInTimestamp: ts(),
    badgeIssued: bool(),
    visitPurpose: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCallSession = defineObject({
  apiName: "CallSession",
  displayName: "Call Session",
  pluralDisplayName: "Call Sessions",
  description: "An inbound or outbound call routed through the contact-centre system, tracked from ring to disposition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    callerNumber: str(),
    ringTimestamp: ts(),
    dispositionCode: str(),
    queueDurationSeconds: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReceptionGovernor = defineObject({
  apiName: "ReceptionGovernor",
  displayName: "Reception Governor",
  pluralDisplayName: "Reception Governors",
  description: "The governance actor that gates high-risk or safety-critical actions proposed by the kiosk robot, requiring human sign-off.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorLevel: str(),
    signOffRequired: bool(),
    lastPolicyUpdate: ts(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKioskRobot = defineObject({
  apiName: "KioskRobot",
  displayName: "Kiosk Robot",
  pluralDisplayName: "Kiosk Robots",
  description: "The physical reception kiosk robot that performs visitor check-in, badge issuance and call routing under governor supervision.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotSerial: str(),
    lastCalibration: ts(),
    operationalStatus: str(),
    batteryLevelPercent: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record of a governance-gated action, providing traceability for visitor data handling and call routing decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    proposedBy: str(),
    governorDecision: str(),
    ledgerTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBadgeIssuance = defineObject({
  apiName: "BadgeIssuance",
  displayName: "Badge Issuance",
  pluralDisplayName: "Badge Issuances",
  description: "A record of a physical badge issued to a visitor by the kiosk robot, linking the badge to the visitor and the issuing event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    badgeCode: str(),
    issuanceTimestamp: ts(),
    badgeValidHours: int(),
    retrieved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVisitorCheckedInByRobot = defineLink({
  apiName: "visitorCheckedInByRobot",
  one: {
    object: objKioskRobot,
    metadata: {
      apiName: "visitorRecords",
      displayName: "visitorRecords",
      pluralDisplayName: "visitorRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVisitorRecord,
    metadata: {
      apiName: "kioskRobot",
      displayName: "kioskRobot",
      pluralDisplayName: "kioskRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCallRoutedUnderGovernor = defineLink({
  apiName: "callRoutedUnderGovernor",
  one: {
    object: objCallSession,
    metadata: {
      apiName: "callSessions",
      displayName: "callSessions",
      pluralDisplayName: "callSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReceptionGovernor,
    metadata: {
      apiName: "receptionGovernor",
      displayName: "receptionGovernor",
      pluralDisplayName: "receptionGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBadgeIssuedForVisitor = defineLink({
  apiName: "badgeIssuedForVisitor",
  one: {
    object: objVisitorRecord,
    metadata: {
      apiName: "badgeIssuances",
      displayName: "badgeIssuances",
      pluralDisplayName: "badgeIssuances",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBadgeIssuance,
    metadata: {
      apiName: "visitorRecord",
      displayName: "visitorRecord",
      pluralDisplayName: "visitorRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionLogged = defineLink({
  apiName: "governorDecisionLogged",
  one: {
    object: objReceptionGovernor,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "receptionGovernor",
      displayName: "receptionGovernor",
      pluralDisplayName: "receptionGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotProposedAction = defineLink({
  apiName: "robotProposedAction",
  one: {
    object: objKioskRobot,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "kioskRobot",
      displayName: "kioskRobot",
      pluralDisplayName: "kioskRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCheckInVisitor = defineCreateObjectAction({
  objectType: objVisitorRecord,
  apiName: "check-in-visitor",
  displayName: "Check In Visitor",
  description: "Records a new visitor check-in event at the kiosk, creating a visitor record with timestamp and purpose.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    visitorName: reqStr(),
    checkInTimestamp: reqTs(),
    badgeIssued: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueVisitorBadge = defineCreateObjectAction({
  objectType: objBadgeIssuance,
  apiName: "issue-visitor-badge",
  displayName: "Issue Visitor Badge",
  description: "Triggers badge issuance for a checked-in visitor, requiring governor approval if the visit is safety-critical.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    badgeCode: reqStr(),
    issuanceTimestamp: reqTs(),
    badgeValidHours: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRouteInboundCall = defineCreateObjectAction({
  objectType: objCallSession,
  apiName: "route-inbound-call",
  displayName: "Route Inbound Call",
  description: "Routes an incoming call through the contact-centre queue, assigning a disposition and recording queue duration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    callerNumber: reqStr(),
    ringTimestamp: reqTs(),
    dispositionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorSignoff = defineCreateObjectAction({
  objectType: objReceptionGovernor,
  apiName: "approve-governor-signoff",
  displayName: "Approve Governor Sign-Off",
  description: "A human operator approves a pending high-risk or safety-critical action proposed by the kiosk robot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorLevel: reqStr(),
    signOffRequired: reqBool(),
    lastPolicyUpdate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "log-audit-entry",
  displayName: "Log Audit Entry",
  description: "Appends an immutable entry to the audit ledger recording a governance-gated action and its outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    proposedBy: reqStr(),
    governorDecision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
