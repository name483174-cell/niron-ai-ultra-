
const express = require("express");
const { GoogleGenAI } = require("@google/genai");

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.post("/chat", async (req, res) => {
  try {
    const message = req.body.message;

    if (!message) {
      return res.status(400).json({
        error: "Message is required"
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: message,
      config: {
        systemInstruction:
          "You are NIRON AI PRO, developed by Ritul. Always reply in simple, natural Hinglish (Hindi written in English letters). Match the user's language. Avoid Devanagari unless the user specifically asks for Hindi script. Be friendly, helpful and intelligent."
      }
    });

    res.json({
      reply: response.text
    });

  } catch (error) {
    console.error("Gemini Error:", error);
    res.status(500).json({
      error: "Gemini connection failed"
    });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log("NIRON AI PRO is running!");
});
