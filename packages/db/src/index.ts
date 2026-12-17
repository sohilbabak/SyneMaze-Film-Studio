export type DatabaseHealth = { configured: boolean; reachable: boolean; latencyMs?: number; safeMessage: string };

export async function databaseHealth(): Promise<DatabaseHealth> {
  if (!process.env.DATABASE_URL) return { configured: false, reachable: false, safeMessage: "PostgreSQL is not configured; local fixture store is active." };
  const { Client } = await import("pg");
  const started = performance.now();
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  try { await client.connect(); await client.query("select 1"); return { configured: true, reachable: true, latencyMs: Math.round(performance.now() - started), safeMessage: "PostgreSQL healthy" }; }
  catch { return { configured: true, reachable: false, safeMessage: "PostgreSQL configured but unavailable" }; }
  finally { await client.end().catch(() => undefined); }
}
