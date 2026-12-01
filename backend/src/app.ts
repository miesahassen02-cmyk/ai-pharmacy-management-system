import express, { type Express } from "express";
import cors from "cors";
import helmet from "helmet";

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
