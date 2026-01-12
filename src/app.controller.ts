import express, { Express } from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";

import authRouter from "./Modules/Auth/auth.controller";
import connectDB from "./DB/Models/connection";

dotenv.config({ path: `src/config/.env.${process.env.MODE || "dev"}` });

export const bootstrap = async () => {
  const app: Express = express();

  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      status: 429,
      message: "Too many requests from this IP, please try again after 15 minutes",
    },
  });

  // 🔹 Global Middlewares
  app.use(express.json());
  app.use(cors());
  app.use(helmet());
  app.use(limiter);

  // 🔹 DB Connection
  await connectDB();

  // 🔹 Routes
  app.use("/api/v1/auth", authRouter);

  app.get("/", (_req, res) => {
    res.send("Hello World!");
  });

  // 🔹 404 Handler (لازم يكون آخر حاجة)
  app.use("*", (_req, res) => {
    res.status(404).json({
      status: 404,
      message: "Route not found",
    });
  });

  const port: number = Number(process.env.PORT) || 3000;

  app.listen(port, () => {
    console.log(`🚀 Server running at http://localhost:${port}`);
  });
};
bootstrap();