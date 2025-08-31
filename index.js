import "dotenv/config";
import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";
import path from "path";
import { fileURLToPath } from "url";

// tambahan setup
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

// middleware
app.use(cors());
app.use(express.json());
// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, "public")));

// setup Gemini
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const GEMINI_MODEL = "gemini-2.5-flash";

// route penting
app.post("/api/chat", async (req, res) => {
  const userMessage = req.body.messages;

  if (!userMessage) {
    return res.status(400).json({ error: "'messages' field is required" });
  }

  try {
    const result = await model.generateContent(userMessage);
    const response = await result.response;
    const text = result.response.text();

    res.json({ replay: text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ replay: "something went wrong." });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
