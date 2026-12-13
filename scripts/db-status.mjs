import { readdir } from "node:fs/promises";
import { getDb } from "../db/database.mjs";

try {
  const db = getDb();
  await db.pool.query("SELECT 1");
  const [{ rows: migrationTable }, { rows: schema }, { rows: content }, { rows: admin }] = await Promise.all([
    db.pool.query("SELECT to_regclass('public.app_migrations') AS table_name"),
    db.pool.query("SELECT to_regclass('public.site_content') AS content_table, to_regclass('public.admin_credentials') AS admin_table"),
    db.pool.query("SELECT jsonb_array_length(content_json->'projects') AS projects, jsonb_array_length(content_json->'notes') AS notes, jsonb_array_length(COALESCE(content_json->'podcasts', '[]'::jsonb)) AS podcasts FROM site_content WHERE id = 1").catch(() => ({ rows: [] })),
    db.pool.query("SELECT COUNT(*)::int AS count FROM admin_credentials").catch(() => ({ rows: [] }))
  ]);
  const fileNames = (await readdir(new URL("../db/migrations", import.meta.url))).filter((name) => name.endsWith(".sql")).sort();
  const applied = migrationTable[0]?.table_name
    ? (await db.pool.query("SELECT name, applied_at FROM app_migrations ORDER BY name")).rows
    : [];
  const appliedNames = new Set(applied.map((migration) => migration.name));
  console.log(JSON.stringify({
    connected: true,
    schemaReady: Boolean(schema[0]?.content_table && schema[0]?.admin_table),
    migrations: { applied, pending: fileNames.filter((name) => !appliedNames.has(name)) },
    content: content[0] || null,
    adminAccounts: admin[0]?.count ?? null
  }, null, 2));
} catch (error) {
  console.error("PostgreSQL kontrolü başarısız:", error.code || error.name || "Error");
  process.exitCode = 1;
} finally {
  await getDb().pool.end();
}
