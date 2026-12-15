import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SettlementRecord } from './SettlementRecord.js';
import type { PrinterAdapter } from './PrinterAdapter.js';
import type { ObservationCycle } from './ObservationCycle.js';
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

export namespace MerchantPilot {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastObservedAt'
    | 'merchantName'
    | 'network'
    | 'printerAdapterReady'
    | 'qrCodeUrl'
    | 'qualificationStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly observationCycle: $SingleLinkAccessor<ObservationCycle>;
    readonly printerAdapters: PrinterAdapter.ObjectSet;
    readonly settlementRecords: SettlementRecord.ObjectSet;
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
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastObservedAt'
     */
    readonly lastObservedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MerchantName'
     */
    readonly merchantName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Network'
     */
    readonly network: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PrinterAdapterReady'
     */
    readonly printerAdapterReady: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QrCodeUrl'
     */
    readonly qrCodeUrl: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QualificationStatus'
     */
    readonly qualificationStatus: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MerchantPilot, MerchantPilot.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MerchantPilot.Props = keyof MerchantPilot.Props,
  > = $Osdk.Instance<MerchantPilot, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MerchantPilot.Props = keyof MerchantPilot.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MerchantPilot extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MerchantPilot';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MerchantPilot.ObjectSet;
    props: MerchantPilot.Props;
    linksType: MerchantPilot.Links;
    strictProps: MerchantPilot.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MerchantPilot';
    description: 'A qualified merchant display location running a QR payment pilot on Base Sepolia or mainnet.';
    displayName: 'Merchant Pilot';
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
      observationCycle: $ObjectMetadata.Link<ObservationCycle, false>;
      printerAdapters: $ObjectMetadata.Link<PrinterAdapter, true>;
      settlementRecords: $ObjectMetadata.Link<SettlementRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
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
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastObservedAt'
       */
      lastObservedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MerchantName'
       */
      merchantName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Network'
       */
      network: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PrinterAdapterReady'
       */
      printerAdapterReady: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QrCodeUrl'
       */
      qrCodeUrl: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QualificationStatus'
       */
      qualificationStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MerchantPilot';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MerchantPilot = {
  type: 'object',
  apiName: 'MerchantPilot',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MerchantPilot',
  },
} satisfies MerchantPilot & { internalDoNotUseMetadata: { rid: string } } as MerchantPilot;
