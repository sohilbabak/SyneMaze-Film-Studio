import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { Client } from "pg";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.log("DATABASE_URL is absent. SQL migration is ready at packages/db/migrations/0001_initial.sql; local fixture mode needs no migration.");
  process.exit(0);
}
const client = new Client({ connectionString: databaseUrl });
await client.connect();
const sql = await readFile(fileURLToPath(new URL("../migrations/0001_initial.sql", import.meta.url)), "utf8");
await client.query(sql);
await client.end();
console.log("Applied migration 0001_initial.sql");
