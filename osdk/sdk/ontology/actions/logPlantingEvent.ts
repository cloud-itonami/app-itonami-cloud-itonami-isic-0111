import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logPlantingEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cropVariety: {
      displayName: 'CropVariety';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fieldId: {
      displayName: 'FieldId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorApprovalRequired: {
      displayName: 'GovernorApprovalRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    plantingDate: {
      displayName: 'PlantingDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    plantingId: {
      displayName: 'PlantingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    seedRateKgPerHa: {
      displayName: 'SeedRateKgPerHa';
      multiplicity: false;
      nullable: false;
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
   * Record a planting operation on a field with crop variety, seed rate, and operator details.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cropVariety: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fieldId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApprovalRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly plantingDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly plantingId: ActionParam.PrimitiveType<'string'>;

    readonly seedRateKgPerHa: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a planting operation on a field with crop variety, seed rate, and operator details.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logPlantingEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logPlantingEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a planting operation on a field with crop variety, seed rate, and operator details.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} cropVariety
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [fieldId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApprovalRequired]
 * @param {ActionParam.PrimitiveType<"string">} [operatorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} plantingDate
 * @param {ActionParam.PrimitiveType<"string">} plantingId
 * @param {ActionParam.PrimitiveType<"double">} seedRateKgPerHa
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logPlantingEvent extends ActionDefinition<logPlantingEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logPlantingEvent';
    description: 'Record a planting operation on a field with crop variety, seed rate, and operator details.';
    displayName: 'Log Planting Event';
    modifiedEntities: {
      PlantingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logPlantingEvent.ParamsDefinition;
    rid: 'ri.action.log-planting-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-planting-event';

    signatures: logPlantingEvent.Signatures;
  };
  apiName: 'logPlantingEvent';
  type: 'action';
  unsanitizedApiName: 'log-planting-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const logPlantingEvent: logPlantingEvent = {
  apiName: 'logPlantingEvent',
  type: 'action',
  unsanitizedApiName: 'log-planting-event',
  osdkMetadata: $osdkMetadata,
};
