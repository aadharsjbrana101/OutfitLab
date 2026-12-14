import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import clothingRoutes from "./src/routes/clothingRoutes.js";
import authRoutes from "./src/routes/authRoutes.js";
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { initDb } from "./src/config/initDb.js";

const app = express();
const PORT = process.env.PORT || 8000;

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());
app.use(logger);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to OutfitLab Backend API",
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "OutfitLab server is healthy",
  });
});

app.get("/api/about", (req, res) => {
  res.json({
    project: "OutfitLab",
    version: "1.1.0",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/clothing", clothingRoutes);

app.use(notFound);
app.use(errorHandler);

async function startServer() {
  try {
    await initDb();
    app.listen(PORT, () => {
      console.log(`OutfitLab server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server could not start:", error.message);
    process.exit(1);
  }
}

startServer();
