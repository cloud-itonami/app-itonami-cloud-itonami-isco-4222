export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4222" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-422-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.receptioncontactpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4222" as const;
export const ONTOLOGY_DISPLAY_NAME = "Reception & Contact Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent reception and contact-centre practice where a kiosk robot performs visitor check-in, badge issuance and call routing under a governor-gated actor." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/reception-contact-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VisitorRecord": "entityId",
  "CallSession": "entityId",
  "ReceptionGovernor": "entityId",
  "KioskRobot": "entityId",
  "AuditLedgerEntry": "entityId",
  "BadgeIssuance": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "check-in-visitor": {
    "objectType": "VisitorRecord",
    "primaryKey": "entityId"
  },
  "issue-visitor-badge": {
    "objectType": "BadgeIssuance",
    "primaryKey": "entityId"
  },
  "route-inbound-call": {
    "objectType": "CallSession",
    "primaryKey": "entityId"
  },
  "approve-governor-signoff": {
    "objectType": "ReceptionGovernor",
    "primaryKey": "entityId"
  },
  "log-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
