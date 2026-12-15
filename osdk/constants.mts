export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0111" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-011-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cerealgrowingoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0111" as const;
export const ONTOLOGY_DISPLAY_NAME = "Cereal Growing Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev. 4 0111 cereal-growing field management, covering planting, yield logging, field-operation scheduling, supply procurement, and governor-gated decision auditing." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cereal-growing-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CerealField": "fieldId",
  "PlantingRecord": "plantingId",
  "YieldLog": "yieldLogId",
  "FieldOperation": "operationId",
  "SupplyProcurement": "procurementId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "register-cereal-field": {
    "objectType": "CerealField",
    "primaryKey": "fieldId"
  },
  "log-planting-event": {
    "objectType": "PlantingRecord",
    "primaryKey": "plantingId"
  },
  "record-harvest-yield": {
    "objectType": "YieldLog",
    "primaryKey": "yieldLogId"
  },
  "schedule-field-operation": {
    "objectType": "FieldOperation",
    "primaryKey": "operationId"
  },
  "submit-governor-decision": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "initiate-supply-procurement": {
    "objectType": "SupplyProcurement",
    "primaryKey": "procurementId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
