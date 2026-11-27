import type { VQLUQ } from "@wxn0brp/vql-client/vql";
import { Builder } from "./base";

export class RelationBuilder extends Builder {
	_path?: [
		string,
		string,
	];
	_relations?: Record<string, any>;
	_manyValue?: boolean;
	_selectValues?: string[][];
	_optionsValue?: Record<string, any>;

	constructor(dbName: string) {
		super(dbName);
	}

	path(collection: string): this;
	path(db: string, collection: string): this;
	path(dbOrCollection: string, collection?: string) {
		this._path =
			collection === undefined
				? [
						this._dbName,
						dbOrCollection,
					]
				: [
						dbOrCollection,
						collection,
					];
		return this;
	}

	relations(relations: Record<string, any>) {
		this._relations = relations;
		return this;
	}

	many(many = true) {
		this._manyValue = many;
		return this;
	}

	select(...fields: (string | string[])[]) {
		this._selectValues = [
			...(this._selectValues || []),
			...fields.map(field =>
				Array.isArray(field)
					? field
					: [
							field,
						],
			),
		];
		return this;
	}

	options(options: Record<string, any>) {
		this._optionsValue = options;
		return this;
	}

	query(): VQLUQ {
		if (!this._path)
			throw new Error(
				"VQL ORM: relation requires .path(collection) or .path(db, collection).",
			);

		const r: any = {
			path: this._path,
			search: this._searchValue || {},
			relations: this._relations || {},
		};
		if (this._manyValue !== undefined) r.many = this._manyValue;
		if (this._selectValues?.length) r.select = this._selectValues;
		if (this._optionsValue) r.options = this._optionsValue;

		const q: any = {
			db: this._dbName,
			r,
		};
		if (Object.keys(this._vars).length) q.var = this._vars;
		return q as VQLUQ;
	}
}
