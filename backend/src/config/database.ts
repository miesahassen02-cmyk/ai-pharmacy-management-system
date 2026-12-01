import "dotenv/config";
import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "../db/schema/index";

const connectionString = process.env.DATABASE_URL;

// Long-running Express server uses node-postgres Pool with Neon's pooled DATABASE_URL.
// Higher connectionTimeoutMillis accounts for Neon scale-to-zero cold starts.
export const pool = new Pool({
  connectionString,
  max: 20,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 15_000,
});

pool.on("error", (err) => {
  console.error("Unexpected PostgreSQL pool error:", err);
});

export const db = drizzle(pool, { schema });

export type Database = typeof db;

export async function testDatabaseConnection(): Promise<{
  database: string;
  serverTime: string;
}> {
  const result = await pool.query<{ database: string; server_time: Date }>(
    "SELECT current_database() AS database, NOW() AS server_time",
  );
  const row = result.rows[0];
  if (!row) {
    throw new Error("Database connectivity check returned no rows");
  }
  return {
    database: row.database,
    serverTime: row.server_time.toISOString(),
  };
}
