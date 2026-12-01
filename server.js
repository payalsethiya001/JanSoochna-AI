import express from "express";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
const PORT = process.env.PORT||3000;

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Website files
app.use(express.static(dirname));

// Complaint analysis API
app.post("/api/analyze", async (req, res) => {
  try {
    const { complaint } = req.body;

    if (!complaint || !complaint.trim()) {
      return res.status(400).json({
        error: "Please enter a complaint."
      });
    }

    const prompt = `
You are JanSoochna AI, a public grievance
root-cause analysis assistant.

Analyze this citizen complaint:

${complaint}

Provide:
1. Complaint category
2. Main problem
3. Possible root causes
4. Severity (Low, Medium, High)
5. Suggested solution
6. Preventive action to avoid repeat complaints

Use simple English. Do not invent facts.
Clearly label uncertain causes as possibilities.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
    });

    res.json({
      success: true,
      analysis: response.text
    });

  } catch (error) {
    console.error("AI Error Details:", error);

    res.status(500).json({
      error: "AI analysis failed. Please try again."
    });
  }
});

app.listen(PORT, () => {
  console.log( ` JanSoochna AI running at http://localhost:${PORT} `);
});
