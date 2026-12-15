import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CerealField } from './CerealField.js';
import type { YieldLog } from './YieldLog.js';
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

export namespace PlantingRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'cropVariety'
    | 'egressPermitted'
    | 'executionMode'
    | 'fieldId'
    | 'governanceStatus'
    | 'governorApprovalRequired'
    | 'operatorId'
    | 'plantingDate'
    | 'plantingId'
    | 'seedRateKgPerHa'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly field: $SingleLinkAccessor<CerealField>;
    readonly yieldLogs: YieldLog.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CropVariety'
     */
    readonly cropVariety: $PropType['string'] | undefined;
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
    readonly fieldId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorApprovalRequired'
     */
    readonly governorApprovalRequired: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorId'
     */
    readonly operatorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlantingDate'
     */
    readonly plantingDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlantingId'
     */
    readonly plantingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SeedRateKgPerHa'
     */
    readonly seedRateKgPerHa: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PlantingRecord, PlantingRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PlantingRecord.Props = keyof PlantingRecord.Props,
  > = $Osdk.Instance<PlantingRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PlantingRecord.Props = keyof PlantingRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PlantingRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PlantingRecord';
  primaryKeyApiName: 'plantingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PlantingRecord.ObjectSet;
    props: PlantingRecord.Props;
    linksType: PlantingRecord.Links;
    strictProps: PlantingRecord.StrictProps;
    requiredProps: 'plantingId';
    apiName: 'PlantingRecord';
    description: 'A record of a planting event on a cereal field, including crop variety and seed rate.';
    displayName: 'Planting Record';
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
      field: $ObjectMetadata.Link<CerealField, false>;
      yieldLogs: $ObjectMetadata.Link<YieldLog, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'plantingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CropVariety'
       */
      cropVariety: $PropertyDef<'string', 'nullable', 'single'>;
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
      fieldId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorApprovalRequired'
       */
      governorApprovalRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorId'
       */
      operatorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlantingDate'
       */
      plantingDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlantingId'
       */
      plantingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeedRateKgPerHa'
       */
      seedRateKgPerHa: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.PlantingRecord';
    status: 'ACTIVE';
    titleProperty: 'plantingId';
    type: 'object';
    visibility: undefined;
  };
}

export const PlantingRecord = {
  type: 'object',
  apiName: 'PlantingRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'plantingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PlantingRecord',
  },
} satisfies PlantingRecord & { internalDoNotUseMetadata: { rid: string } } as PlantingRecord;
