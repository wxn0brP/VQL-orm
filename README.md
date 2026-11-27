# @wxn0brp/vql-orm

A lightweight and intuitive query builder for VQL (Valthera Query Language). This ORM-like library provides a fluent, chainable interface to construct VQL queries programmatically.

## Installation

```bash
npm install @wxn0brp/vql-orm @wxn0brp/vql-client
```

**Note:** `@wxn0brp/vql-client` is a `peerDependency` and must be installed alongside this package.

## Usage

The main entry point is the `VO` (VQL ORM) factory function, which creates a new query builder instance.

Here's a basic example of how to build a `find` query:

```typescript
import { VO } from "@wxn0brp/vql-orm";

// Build a query
const userQuery = 
  VO("myShop")
  .from("users")
  .select("name", "email", "age")
  .where({
    status: "active",
    $gt: { age: 18 }
  })
  .limit(10)
  .query(); // This generates the final VQL query object

console.log(JSON.stringify(userQuery, null, 2));
```

This will produce the following VQL query object:

```json
{
  "db": "myShop",
  "d": {
    "find": {
      "collection": "users",
      "search": {
        "status": "active",
        "$gt": {
          "age": 18
        }
      },
      "select": [
        "name",
        "email",
        "age"
      ],
      "limit": 10
    }
  }
}
```

### More operations

```typescript
// Count matching records
const countQuery = VO("myShop").count("users").where({ status: "active" }).query();

// Add many records at once
const bulkQuery = VO("myShop")
  .bulkAdd("users", [{ name: "John" }, { name: "Jane" }])
  .query();
```

`find` also supports `min`, `max`, `avg`, `sum`, `distinct`, `groupBy` and `count` aggregations through the chainable builder.

### Safety

Operations that can change data (`remove`, `removeOne`, `update`, `updateOne`, `updateOneOrAdd`, `toggleOne`) require an explicit `.where()`. Calling `.query()` without it throws an error instead of targeting all records.

`findOne` (`.one()`) does not support pagination or sorting options such as `limit`, `offset` or `sortBy`; using them throws.

`relation().path()` accepts the collection name and uses the ORM database name, or an explicit database and collection: `.path("users")` or `.path("main", "users")`. Relation `select` accepts strings and nested paths, for example `.select("name", ["company", "name"])`.

## License

This project is licensed under the MIT License. See the [LICENSE](./LICENSE) file for details.
