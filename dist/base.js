import { deepMerge } from "./merge.js";
const REQUIRED_SEARCH = new Set([
    "remove",
    "removeOne",
    "update",
    "updateOne",
    "updateOneOrAdd",
    "toggleOne",
]);
const DEFAULT_SEARCH = new Set([
    "find",
    "findOne",
    "count",
]);
export class Builder {
    _dbName;
    _vars = {};
    _collection;
    _searchValue;
    constructor(_dbName) {
        this._dbName = _dbName;
    }
    _buildQuery(op, data) {
        const q = {
            db: this._dbName,
            d: {},
        };
        const thisAny = this;
        if (thisAny._oneValue)
            op = op + "One";
        if (this._collection !== undefined)
            data = {
                collection: this._collection,
                ...data,
            };
        if (this._searchValue !== undefined)
            data.search = this._searchValue;
        else if (REQUIRED_SEARCH.has(op))
            throw new Error(`VQL ORM: '${op}' requires an explicit search, use .where() first.`);
        else if (DEFAULT_SEARCH.has(op))
            data.search = {};
        q.d[op] = data;
        if (Object.keys(this._vars).length)
            q.var = this._vars;
        return q;
    }
    var(name, value) {
        this._vars[name] = value;
        return this;
    }
    vars(vars) {
        this._vars = deepMerge(this._vars, vars);
        return this;
    }
    where(search) {
        this._searchValue = deepMerge(this._searchValue || {}, search);
        return this;
    }
}
export class BaseBuilder extends Builder {
    _oneValue = false;
    one(on = true) {
        this._oneValue = on;
        return this;
    }
}
