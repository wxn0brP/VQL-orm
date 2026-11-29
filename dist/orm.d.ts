import { Arg } from "@wxn0brp/vql-client/vql";
import { CountBuilder, FindBuilder } from "./find.js";
import { AddBuilder, BulkAddBuilder, ToggleOneBuilder, UpdateBuilder, UpdateOneOrAddBuilder } from "./modify.js";
import { CollectionOpBuilder, GetCollectionsBuilder, RemoveBuilder } from "./other.js";
import { RelationBuilder } from "./relation.js";
export declare class VQL_ORM {
    _dbName: string;
    constructor(_dbName: string);
    setDbName(dbName: string): this;
    find(collection: string): FindBuilder;
    from(collection: string): FindBuilder;
    add(collection: string, data: Arg<any>): AddBuilder;
    bulkAdd(collection: string, datas: Arg<any>[]): BulkAddBuilder;
    count(collection: string): CountBuilder;
    update(collection: string): UpdateBuilder;
    remove(collection: string): RemoveBuilder;
    updateOneOrAdd(collection: string): UpdateOneOrAddBuilder;
    toggleOne(collection: string): ToggleOneBuilder;
    removeCollection(collection: string): CollectionOpBuilder;
    ensureCollection(collection: string): CollectionOpBuilder;
    issetCollection(collection: string): CollectionOpBuilder;
    getCollections(): GetCollectionsBuilder;
    relation(): RelationBuilder;
}
