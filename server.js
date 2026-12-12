
import express from "express";
import OpenAI from "openai";

const app = express();

app.use(express.json());
app.use(express.static("public"));

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.get("/", (req, res) => {
  res.sendFile(process.cwd() + "/public/index.html");
});

app.post("/api/chat", async (req, res) => {
  try {
    const history = req.body.messages || [];

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      instructions: "You are TAMILAN AI. Answer helpfully in Tamil or English.",
      input: history.map(m => ({
        role: m.role,
        content: String(m.content || "").slice(0, 12000)
      }))
    });

    res.json({ reply: response.output_text });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "AI service error. Please try again."
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`TAMILAN AI running on port ${PORT}`);
});
