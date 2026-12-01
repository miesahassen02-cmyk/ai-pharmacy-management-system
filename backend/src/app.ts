import express, { type Express } from "express";
import cors from "cors";
import helmet from "helmet";
import { sql } from "drizzle-orm";
import { db, testDatabaseConnection } from "@/config/database";
import {
  categories,
  inventoryBatches,
  medicines,
  users,
} from "@/db/schema/index";

export const app: Express = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.FRONTEND_URL ?? "http://localhost:3000",
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    service: "pharmacy-management-backend",
    timestamp: new Date().toISOString(),
  });
});

app.get("/health/db", async (_req, res) => {
  try {
    const dbInfo = await testDatabaseConnection();
    const [counts] = await db
      .select({
        users: sql<number>`(SELECT count(*)::int FROM ${users})`,
        categories: sql<number>`(SELECT count(*)::int FROM ${categories})`,
        medicines: sql<number>`(SELECT count(*)::int FROM ${medicines})`,
        inventoryBatches: sql<number>`(SELECT count(*)::int FROM ${inventoryBatches})`,
      })
      .from(sql`(SELECT 1) AS _probe`);

    res.status(200).json({
      status: "ok",
      provider: "neon-postgres",
      database: dbInfo.database,
      serverTime: dbInfo.serverTime,
      counts: counts ?? {
        users: 0,
        categories: 0,
        medicines: 0,
        inventoryBatches: 0,
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Database connection failed";
    res.status(503).json({
      status: "error",
      provider: "neon-postgres",
      error: message,
    });
  }
});
