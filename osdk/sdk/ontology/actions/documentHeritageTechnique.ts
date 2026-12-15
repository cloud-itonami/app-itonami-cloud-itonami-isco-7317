import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace documentHeritageTechnique {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    documentedAt: {
      displayName: 'DocumentedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    heritageOrigin: {
      displayName: 'HeritageOrigin';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isEndangered: {
      displayName: 'IsEndangered';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    techniqueName: {
      displayName: 'TechniqueName';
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
   * Record a new traditional craft technique into the heritage preservation ledger.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly heritageOrigin: ActionParam.PrimitiveType<'string'>;

    readonly isEndangered: ActionParam.PrimitiveType<'boolean'>;

    readonly techniqueName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new traditional craft technique into the heritage preservation ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: documentHeritageTechnique.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<documentHeritageTechnique.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new traditional craft technique into the heritage preservation ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [documentedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} heritageOrigin
 * @param {ActionParam.PrimitiveType<"boolean">} isEndangered
 * @param {ActionParam.PrimitiveType<"string">} techniqueName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface documentHeritageTechnique extends ActionDefinition<documentHeritageTechnique.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'documentHeritageTechnique';
    description: 'Record a new traditional craft technique into the heritage preservation ledger.';
    displayName: 'Document Heritage Technique';
    modifiedEntities: {
      CraftHeritageRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: documentHeritageTechnique.ParamsDefinition;
    rid: 'ri.action.document-heritage-technique';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'document-heritage-technique';

    signatures: documentHeritageTechnique.Signatures;
  };
  apiName: 'documentHeritageTechnique';
  type: 'action';
  unsanitizedApiName: 'document-heritage-technique';
  osdkMetadata: typeof $osdkMetadata;
}

export const documentHeritageTechnique: documentHeritageTechnique = {
  apiName: 'documentHeritageTechnique',
  type: 'action',
  unsanitizedApiName: 'document-heritage-technique',
  osdkMetadata: $osdkMetadata,
};
