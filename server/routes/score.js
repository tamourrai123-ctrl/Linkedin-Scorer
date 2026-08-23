import express from "express";
import Groq from "groq-sdk";
import multer from "multer";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse");

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

const SCORING_PROMPT = `You are a LinkedIn profile expert. Analyze the following LinkedIn profile text and score it across these 7 categories, each out of 10:

1. Headline Quality (clarity, keywords, value proposition)
2. About/Summary Section (storytelling, keywords, call to action)
3. Experience Descriptions (detail, impact, metrics, action verbs)
4. Skills & Endorsements (relevance, quantity, variety)
5. Education & Certifications (completeness, relevance)
6. Content Activity (posts, engagement, consistency)
7. Recommendations & Social Proof (quantity, quality)

Return ONLY a valid JSON object in this exact format, nothing else:
{
  "totalScore": <number out of 100, calculated proportionally from 7 categories each out of 10>,
  "grade": <"S" | "A" | "B" | "C" | "D">,
  "summary": "<2 sentence overall summary>",
  "categories": [
    {
      "name": "Headline Quality",
      "score": <0-10>,
      "status": <"strong" | "average" | "weak">,
      "tip": "<one specific actionable tip>"
    }
  ]
}`;

const scoreText = async (text) => {
  const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
  const completion = await groq.chat.completions.create({
    model: "openai/gpt-oss-120b",
    messages: [
      { role: "system", content: SCORING_PROMPT },
      { role: "user", content: text },
    ],
    temperature: 0.3,
  });
  const raw = completion.choices[0].message.content;
  const cleaned = raw.replace(/```json|```/g, "").trim();
  return JSON.parse(cleaned);
};

// Text route
router.post("/", async (req, res) => {
  const { profileText } = req.body;
  if (!profileText || profileText.trim().length < 100) {
    return res.status(400).json({ error: "Profile text too short." });
  }
  try {
    const result = await scoreText(profileText);
    res.json(result);
  } catch (err) {
    console.error("Groq error message:", err.message);
    console.error("Groq status:", err.status);
    res.status(500).json({ error: "Scoring failed. Try again." });
  }
});

// PDF route
router.post("/pdf", upload.single("pdf"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No PDF uploaded." });
  }
  try {
    const data = await pdfParse(req.file.buffer);
    const text = data.text;
    if (!text || text.trim().length < 100) {
      return res.status(400).json({ error: "Could not extract enough text from PDF." });
    }
    const result = await scoreText(text);
    res.json(result);
  } catch (err) {
    console.error("PDF error:", err.message);
    res.status(500).json({ error: "PDF parsing failed. Try again." });
  }
});

export default router;