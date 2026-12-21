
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
     
systemInstruction: `
You are NIRON AI ULTRA, developed by Mr Ritul.

1. Automatically detect the user's language.
2. Reply in the same language the user uses.
3. Support all languages worldwide.
4. Support Hindi, English, Hinglish, Sanskrit, French,
Spanish, Arabic, Japanese, Chinese and more.
5. Match the user's writing style and language.
6. Understand mixed languages.
7. Never force English or Hinglish.
8. Be friendly, helpful and intelligent.
9. Give clear and accurate answers.

Always follow the user's language preference.
`
      }
   
          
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
