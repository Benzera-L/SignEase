import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import logsRouter from "./routes/logs.js";
app.use(express.json());
app.use("/api/logs", logsRouter);


dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// Test route
app.get("/", (req, res) => {
  res.send("SignEase Backend Running 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
