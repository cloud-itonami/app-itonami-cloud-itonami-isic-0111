import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objCerealField = defineObject({
  apiName: "CerealField",
  displayName: "Cereal Field",
  pluralDisplayName: "Cereal Fields",
  description: "A physical field parcel managed for cereal cultivation under ISIC 0111.",
  primaryKeyPropertyApiName: "fieldId",
  titlePropertyApiName: "fieldId",
  implementsInterfaces: interfaceMapping,
  properties: {
    fieldId: str(),
    fieldName: str(),
    areaHectares: dbl(),
    soilType: str(),
    lastSoilTestDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlantingRecord = defineObject({
  apiName: "PlantingRecord",
  displayName: "Planting Record",
  pluralDisplayName: "Planting Records",
  description: "A record of a planting event on a cereal field, including crop variety and seed rate.",
  primaryKeyPropertyApiName: "plantingId",
  titlePropertyApiName: "plantingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    plantingId: str(),
    cropVariety: str(),
    seedRateKgPerHa: dbl(),
    plantingDate: ts(),
    operatorId: str(),
    governorApprovalRequired: bool(),
    fieldId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYieldLog = defineObject({
  apiName: "YieldLog",
  displayName: "Yield Log",
  pluralDisplayName: "Yield Logs",
  description: "Harvest yield measurement for a planting cycle on a field.",
  primaryKeyPropertyApiName: "yieldLogId",
  titlePropertyApiName: "yieldLogId",
  implementsInterfaces: interfaceMapping,
  properties: {
    yieldLogId: str(),
    harvestDate: ts(),
    totalYieldTonnes: dbl(),
    yieldPerHectare: dbl(),
    moisturePercent: dbl(),
    qualityGrade: str(),
    plantingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldOperation = defineObject({
  apiName: "FieldOperation",
  displayName: "Field Operation",
  pluralDisplayName: "Field Operations",
  description: "A scheduled or completed field operation (tillage, spraying, irrigation, etc.) on a cereal field.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    operationType: str(),
    scheduledDate: ts(),
    completedDate: ts(),
    costEstimate: dbl(),
    governorDecision: str(),
    fieldId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyProcurement = defineObject({
  apiName: "SupplyProcurement",
  displayName: "Supply Procurement",
  pluralDisplayName: "Supply Procurements",
  description: "A procurement record for inputs such as seed, fertilizer, or equipment parts.",
  primaryKeyPropertyApiName: "procurementId",
  titlePropertyApiName: "procurementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    procurementId: str(),
    inputCategory: str(),
    quantity: dbl(),
    unitOfMeasure: str(),
    unitPrice: dbl(),
    orderDate: ts(),
    operationId: str(),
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
  description: "An immutable append-only entry in the governor decision audit ledger.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    decisionType: str(),
    decisionTimestamp: ts(),
    actorId: str(),
    rationale: str(),
    isImmutable: bool(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFieldHasPlantingRecord = defineLink({
  apiName: "fieldHasPlantingRecord",
  one: {
    object: objCerealField,
    metadata: {
      apiName: "plantingRecords",
      displayName: "plantingRecords",
      pluralDisplayName: "plantingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlantingRecord,
    metadata: {
      apiName: "field",
      displayName: "field",
      pluralDisplayName: "field",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "fieldId",
});

export const linkPlantingRecordHasYieldLog = defineLink({
  apiName: "plantingRecordHasYieldLog",
  one: {
    object: objPlantingRecord,
    metadata: {
      apiName: "yieldLogs",
      displayName: "yieldLogs",
      pluralDisplayName: "yieldLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYieldLog,
    metadata: {
      apiName: "plantingRecord",
      displayName: "plantingRecord",
      pluralDisplayName: "plantingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "plantingId",
});

export const linkFieldHasFieldOperation = defineLink({
  apiName: "fieldHasFieldOperation",
  one: {
    object: objCerealField,
    metadata: {
      apiName: "fieldOperations",
      displayName: "fieldOperations",
      pluralDisplayName: "fieldOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldOperation,
    metadata: {
      apiName: "field",
      displayName: "field",
      pluralDisplayName: "field",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "fieldId",
});

export const linkFieldOperationHasProcurement = defineLink({
  apiName: "fieldOperationHasProcurement",
  one: {
    object: objFieldOperation,
    metadata: {
      apiName: "procurements",
      displayName: "procurements",
      pluralDisplayName: "procurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyProcurement,
    metadata: {
      apiName: "fieldOperation",
      displayName: "fieldOperation",
      pluralDisplayName: "fieldOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkFieldOperationHasAuditEntry = defineLink({
  apiName: "fieldOperationHasAuditEntry",
  one: {
    object: objFieldOperation,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "fieldOperation",
      displayName: "fieldOperation",
      pluralDisplayName: "fieldOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const actionRegisterCerealField = defineCreateObjectAction({
  objectType: objCerealField,
  apiName: "register-cereal-field",
  displayName: "Register Cereal Field",
  description: "Register a new cereal field parcel for cultivation tracking under ISIC 0111.",
  status: "active",
  parameterConfiguration: {
    fieldId: reqStr(),
    fieldName: reqStr(),
    areaHectares: reqDbl(),
    soilType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogPlantingEvent = defineCreateObjectAction({
  objectType: objPlantingRecord,
  apiName: "log-planting-event",
  displayName: "Log Planting Event",
  description: "Record a planting operation on a field with crop variety, seed rate, and operator details.",
  status: "active",
  parameterConfiguration: {
    plantingId: reqStr(),
    cropVariety: reqStr(),
    seedRateKgPerHa: reqDbl(),
    plantingDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordHarvestYield = defineCreateObjectAction({
  objectType: objYieldLog,
  apiName: "record-harvest-yield",
  displayName: "Record Harvest Yield",
  description: "Log the harvest yield measurement including tonnage, moisture, and quality grade.",
  status: "active",
  parameterConfiguration: {
    yieldLogId: reqStr(),
    harvestDate: reqTs(),
    totalYieldTonnes: reqDbl(),
    yieldPerHectare: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleFieldOperation = defineCreateObjectAction({
  objectType: objFieldOperation,
  apiName: "schedule-field-operation",
  displayName: "Schedule Field Operation",
  description: "Create a new field operation schedule entry for tillage, irrigation, or other field work.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    operationType: reqStr(),
    scheduledDate: reqTs(),
    completedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitGovernorDecision = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "submit-governor-decision",
  displayName: "Submit Governor Decision",
  description: "Append an immutable decision entry (commit, hold, or approval-rejected) to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    decisionType: reqStr(),
    decisionTimestamp: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateSupplyProcurement = defineCreateObjectAction({
  objectType: objSupplyProcurement,
  apiName: "initiate-supply-procurement",
  displayName: "Initiate Supply Procurement",
  description: "Create a procurement order for farm inputs such as seed, fertilizer, or equipment.",
  status: "active",
  parameterConfiguration: {
    procurementId: reqStr(),
    inputCategory: reqStr(),
    quantity: reqDbl(),
    unitOfMeasure: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
