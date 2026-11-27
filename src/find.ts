import type { VQLUQ } from "@wxn0brp/vql-client/vql";
import { BaseBuilder, Builder } from "./base";

export class FindBuilder extends BaseBuilder {
	_selectValues?: string[];
	_limitValue?: number;
	_excludeValues?: string[];
	_optionsValue?: Record<string, any>;

	constructor(
		dbName: string,
		public _collection: string,
	) {
		super(dbName);
	}

	select(...fields: string[]) {
		this._selectValues = (this._selectValues || []).concat(fields);
		return this;
	}

	exclude(...fields: string[]) {
		this._excludeValues = (this._excludeValues || []).concat(fields);
		return this;
	}

	limit(n: number) {
		this._limitValue = n;
		return this;
	}

	offset(n: number) {
		this._setOption("offset", n);
		return this;
	}

	sortBy(field: string, asc?: boolean): this;
	sortBy(
		fields: {
			field: string;
			asc?: boolean;
		}[],
	): this;
	sortBy(
		field:
			| string
			| {
					field: string;
					asc?: boolean;
			  }[],
		asc?: boolean,
	) {
		this._setOption("sortBy", field);
		if (typeof field === "string" && asc !== undefined)
			this._setOption("sortAsc", asc);
		return this;
	}

	sortAsc(asc = true) {
		this._setOption("sortAsc", asc);
		return this;
	}

	reverse(rev = true) {
		this._setOption("reverse", rev);
		return this;
	}

	min(field: any) {
		this._setOption("min", field);
		return this;
	}

	max(field: any) {
		this._setOption("max", field);
		return this;
	}

	avg(field: any) {
		this._setOption("avg", field);
		return this;
	}

	sum(field: any) {
		this._setOption("sum", field);
		return this;
	}

	distinct(field: any) {
		this._setOption("distinct", field);
		return this;
	}

	groupBy(field: any) {
		this._setOption("groupBy", field);
		return this;
	}

	count(field: any) {
		this._setOption("count", field);
		return this;
	}

	_setOption(key: string, value: any) {
		this._optionsValue = {
			...this._optionsValue,
			[key]: value,
		};
	}

	query(): VQLUQ {
		if (
			this._oneValue &&
			(this._limitValue !== undefined || this._optionsValue)
		)
			throw new Error(
				"VQL ORM: findOne does not support limit or options, remove .limit()/.offset()/.sortBy() and other find options.",
			);

		const data: any = {};
		if (this._selectValues?.length) data.select = this._selectValues;
		if (this._limitValue !== undefined) {
			data.limit = this._limitValue;
			data.options = {
				...this._optionsValue,
				limit: this._limitValue,
			};
		} else if (this._optionsValue) data.options = this._optionsValue;

		const searchOpts: any = {};
		if (this._excludeValues?.length) searchOpts.exclude = this._excludeValues;
		if (Object.keys(searchOpts).length) data.searchOpts = searchOpts;

		return this._buildQuery("find", data);
	}
}

export class CountBuilder extends Builder {
	constructor(
		dbName: string,
		public _collection: string,
	) {
		super(dbName);
	}

	query(): VQLUQ {
		return this._buildQuery("count", {});
	}
}
