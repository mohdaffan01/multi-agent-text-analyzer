import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import analyzeRouter from "./routes/analyze.js";

console.log("Starting Multi-Agent Text Analyzer Backend...");

const app = express();
const PORT = process.env.PORT || 3000;

// MIDDLEWARE
app.use(cors({
    origin: "*", // Allow all origins for development
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
}));
app.use(express.json({ limit: "5mb" }));

// Health check endpoint
app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
});

//routes 
app.use("/api/analyze", analyzeRouter);



app.listen(PORT, () => {
  const modelInfo = process.env.GEMINI_MODEL || 'gemini-2.0-flash';

  console.log(`====================================================`);
  console.log(` Multi-Agent Text Analyzer Backend is running!`);
  console.log(` URL: http://localhost:${PORT}`);
  console.log(` Health: http://localhost:${PORT}/api/health`);
  console.log(` AI Provider: Google Gemini AI`);
  console.log(` Active Model: ${modelInfo}`);
  console.log(`====================================================`);
});