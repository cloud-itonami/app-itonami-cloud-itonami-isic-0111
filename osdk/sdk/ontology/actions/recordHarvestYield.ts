import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordHarvestYield {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    harvestDate: {
      displayName: 'HarvestDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    moisturePercent: {
      displayName: 'MoisturePercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    plantingId: {
      displayName: 'PlantingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    qualityGrade: {
      displayName: 'QualityGrade';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalYieldTonnes: {
      displayName: 'TotalYieldTonnes';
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
    yieldLogId: {
      displayName: 'YieldLogId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    yieldPerHectare: {
      displayName: 'YieldPerHectare';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Log the harvest yield measurement including tonnage, moisture, and quality grade.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly harvestDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly moisturePercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly plantingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly qualityGrade?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalYieldTonnes: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yieldLogId: ActionParam.PrimitiveType<'string'>;

    readonly yieldPerHectare: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log the harvest yield measurement including tonnage, moisture, and quality grade.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordHarvestYield.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordHarvestYield.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log the harvest yield measurement including tonnage, moisture, and quality grade.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} harvestDate
 * @param {ActionParam.PrimitiveType<"double">} [moisturePercent]
 * @param {ActionParam.PrimitiveType<"string">} [plantingId]
 * @param {ActionParam.PrimitiveType<"string">} [qualityGrade]
 * @param {ActionParam.PrimitiveType<"double">} totalYieldTonnes
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} yieldLogId
 * @param {ActionParam.PrimitiveType<"double">} yieldPerHectare
 */
export interface recordHarvestYield extends ActionDefinition<recordHarvestYield.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordHarvestYield';
    description: 'Log the harvest yield measurement including tonnage, moisture, and quality grade.';
    displayName: 'Record Harvest Yield';
    modifiedEntities: {
      YieldLog: {
        created: true;
        modified: false;
      };
    };
    parameters: recordHarvestYield.ParamsDefinition;
    rid: 'ri.action.record-harvest-yield';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-harvest-yield';

    signatures: recordHarvestYield.Signatures;
  };
  apiName: 'recordHarvestYield';
  type: 'action';
  unsanitizedApiName: 'record-harvest-yield';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordHarvestYield: recordHarvestYield = {
  apiName: 'recordHarvestYield',
  type: 'action',
  unsanitizedApiName: 'record-harvest-yield',
  osdkMetadata: $osdkMetadata,
};
