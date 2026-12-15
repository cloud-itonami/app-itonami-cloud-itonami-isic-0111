import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCerealField {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    areaHectares: {
      displayName: 'AreaHectares';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fieldId: {
      displayName: 'FieldId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fieldName: {
      displayName: 'FieldName';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastSoilTestDate: {
      displayName: 'LastSoilTestDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    soilType: {
      displayName: 'SoilType';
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
  };

  /**
   * Register a new cereal field parcel for cultivation tracking under ISIC 0111.
   */
  export interface Params {
    readonly areaHectares: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fieldId: ActionParam.PrimitiveType<'string'>;

    readonly fieldName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSoilTestDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly soilType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new cereal field parcel for cultivation tracking under ISIC 0111.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCerealField.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCerealField.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new cereal field parcel for cultivation tracking under ISIC 0111.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} areaHectares
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fieldId
 * @param {ActionParam.PrimitiveType<"string">} fieldName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSoilTestDate]
 * @param {ActionParam.PrimitiveType<"string">} soilType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCerealField extends ActionDefinition<registerCerealField.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCerealField';
    description: 'Register a new cereal field parcel for cultivation tracking under ISIC 0111.';
    displayName: 'Register Cereal Field';
    modifiedEntities: {
      CerealField: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCerealField.ParamsDefinition;
    rid: 'ri.action.register-cereal-field';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-cereal-field';

    signatures: registerCerealField.Signatures;
  };
  apiName: 'registerCerealField';
  type: 'action';
  unsanitizedApiName: 'register-cereal-field';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCerealField: registerCerealField = {
  apiName: 'registerCerealField',
  type: 'action',
  unsanitizedApiName: 'register-cereal-field',
  osdkMetadata: $osdkMetadata,
};
