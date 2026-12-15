import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PlantingRecord } from './PlantingRecord.js';
import type { FieldOperation } from './FieldOperation.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CerealField {
  export type PropertyKeys =
    | 'areaHectares'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fieldId'
    | 'fieldName'
    | 'governanceStatus'
    | 'isActive'
    | 'lastSoilTestDate'
    | 'soilType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly fieldOperations: FieldOperation.ObjectSet;
    readonly plantingRecords: PlantingRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AreaHectares'
     */
    readonly areaHectares: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FieldId'
     */
    readonly fieldId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'FieldName'
     */
    readonly fieldName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastSoilTestDate'
     */
    readonly lastSoilTestDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SoilType'
     */
    readonly soilType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CerealField, CerealField.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CerealField.Props = keyof CerealField.Props,
  > = $Osdk.Instance<CerealField, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CerealField.Props = keyof CerealField.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CerealField extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CerealField';
  primaryKeyApiName: 'fieldId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CerealField.ObjectSet;
    props: CerealField.Props;
    linksType: CerealField.Links;
    strictProps: CerealField.StrictProps;
    requiredProps: 'fieldId';
    apiName: 'CerealField';
    description: 'A physical field parcel managed for cereal cultivation under ISIC 0111.';
    displayName: 'Cereal Field';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      fieldOperations: $ObjectMetadata.Link<FieldOperation, true>;
      plantingRecords: $ObjectMetadata.Link<PlantingRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'fieldId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AreaHectares'
       */
      areaHectares: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FieldId'
       */
      fieldId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FieldName'
       */
      fieldName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastSoilTestDate'
       */
      lastSoilTestDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SoilType'
       */
      soilType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CerealField';
    status: 'ACTIVE';
    titleProperty: 'fieldId';
    type: 'object';
    visibility: undefined;
  };
}

export const CerealField = {
  type: 'object',
  apiName: 'CerealField',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'fieldId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CerealField',
  },
} satisfies CerealField & { internalDoNotUseMetadata: { rid: string } } as CerealField;
