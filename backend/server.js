require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash"
});


/**
 * Email Generation API
 */
app.post("/generate-email", async (req, res) => {
  const { subject, recipient, date, otherInfo } = req.body;

  if (!subject || !recipient || !date) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const prompt = `Write a professional email with:
  - Subject: ${subject}
  - Recipient: ${recipient}
  - Date: ${date}
  - Other info: ${otherInfo || "No additional details provided."}`;

  try {
    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }]
    });

    console.log("Generated Email:", result);

    const emailText = result.response?.candidates?.[0]?.content?.parts?.[0]?.text || "Failed to generate email.";

    res.json({ email: emailText });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * Book Search API using Gemini AI
 */
app.post("/search-books", async (req, res) => {
  const { bookType, location, otherInfo } = req.body;

  if (!bookType) {
    return res.status(400).json({ error: "Book Type is required" });
  }

  const prompt = `Suggest a structured list of books based on:
  - Book Type: ${bookType}
  - Location: ${location || "Any"}
  - Other Info: ${otherInfo || "None"}

  Provide the response in strict JSON format as an array where each book has:
  - title
  - author
  - genre
  - location`;

  try {
    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }]
    });

    console.log("Generated Books Response:", JSON.stringify(result, null, 2)); // Debugging

    let responseText = result.response?.candidates?.[0]?.content?.parts?.[0]?.text || "[]";

    // ✅ Remove Markdown backticks and extract valid JSON
    responseText = responseText.replace(/```json|```/g, "").trim();

  
    let books;
    try {
      books = JSON.parse(responseText);
      if (!Array.isArray(books)) {
        throw new Error("AI response is not a valid JSON array.");
      }
    } catch (err) {
      console.error("Failed to parse book response:", err);
      return res.status(500).json({ error: "AI response format is incorrect" });
    }

    res.json({ books });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Internal Server Error. " + error.message });
  }
});
/**
* 🎬 Movie Recommendation API using Gemini AI
*/
app.post("/recommend-movies", async (req, res) => {
  const { genres, countries, actor, otherInfo } = req.body;
  console.log("Received Request Body:", req.body); // Debugging

  const genreList = Array.isArray(genres) ? genres.join(", ") : genres;
  const countryList = Array.isArray(countries) ? countries.join(", ") : countries;

  if (!genreList) {
    return res.status(400).json({ error: "At least one genre is required" });
  }

  const prompt = `Recommend a list of movies based on:
  - Genres: ${genreList || "Any"}
  - Countries: ${countryList || "Any"}
  - Actor: ${actor || "Any"}
  - Other Info: ${otherInfo || "None"}

  Provide the response in strict JSON format as an array where each movie has:
  - title
  - genre
  - country
  - actors`;

  try {
    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }]
    });

    console.log("Generated Movies Response:", JSON.stringify(result, null, 2)); // Debugging

    let responseText = result.response?.candidates?.[0]?.content?.parts?.[0]?.text || "[]";

    // ✅ Remove Markdown backticks and extract valid JSON
    responseText = responseText.replace(/```json|```/g, "").trim();

    let movies;
    try {
      movies = JSON.parse(responseText);
      if (!Array.isArray(movies)) {
        throw new Error("AI response is not a valid JSON array.");
      }
    } catch (err) {
      console.error("Failed to parse movie response:", err);
      return res.status(500).json({ error: "AI response format is incorrect" });
    }

    res.json({ movies });
  } catch (error) {
    console.error("Error generating movies:", error);
    res.status(500).json({ error: "Internal Server Error. " + error.message });
  }
});

/**
 * 📝 Article Generation API using Gemini AI
 */
app.post("/generate-article", async (req, res) => {
  const { topic, tone, length } = req.body;

  if (!topic || !tone || !length) {
    return res.status(400).json({ error: "Missing required fields: topic, tone, or length." });
  }

  const prompt = `Generate a well-structured article with:
  - Topic: ${topic}
  - Tone: ${tone}
  - Length: ${length}
  
  Ensure it has a title, introduction, body, and conclusion.`;

  try {
    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }]
    });

    const articleText = result.response?.candidates?.[0]?.content?.parts?.[0]?.text || "Failed to generate article.";

    res.json({ article: articleText });
  } catch (error) {
    console.error("Error generating article:", error);
    res.status(500).json({ error: "Internal Server Error. " + error.message });
  }
});

/**
 * 🌍 Translate Text API using Gemini AI
 */
app.post("/translate-text", async (req, res) => {
  const { text, fromLang, toLang } = req.body;

  if (!text || !fromLang || !toLang) {
    return res.status(400).json({ error: "Missing required fields: text, fromLang, or toLang." });
  }

  const prompt = `Translate the following text from ${fromLang} to ${toLang}:\n\n"${text}"`;

  try {
    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }]
    });

    const translatedText = result.response?.candidates?.[0]?.content?.parts?.[0]?.text || "Failed to translate text.";

    res.json({ translated: translatedText });
  } catch (error) {
    console.error("Error translating text:", error);
    res.status(500).json({ error: "Internal Server Error. " + error.message });
  }
});

/**
 * ✈️ Travel Plan API using Gemini AI
 */
app.post("/generate-travel-plan", async (req, res) => {
  const { destination, days, interests } = req.body;

  if (!destination || !days || !interests) {
    return res.status(400).json({ error: "Missing required fields: destination, days, or interests." });
  }

  const interestList = Array.isArray(interests) ? interests.join(", ") : interests;

  const prompt = `Create a day-wise travel itinerary for ${destination} for ${days} days based on the following interests: ${interestList}.
  Include activities, landmarks, and dining suggestions.`;

  try {
    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }]
    });

    const planText = result.response?.candidates?.[0]?.content?.parts?.[0]?.text || "Failed to generate travel plan.";

    res.json({ plan: planText });
  } catch (error) {
    console.error("Error generating travel plan:", error);
    res.status(500).json({ error: "Internal Server Error. " + error.message });
  }
});

// Ai Chatbot API
app.post("/ask-ai", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Messages array is required" });
    }

    const chatHistory = messages.map((msg) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }],
    }));

    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const result = await model.generateContent({
      contents: chatHistory,
    });

    const text =
      result?.response?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Sorry, I couldn't generate a response.";

    res.json({ answer: text });
  } catch (error) {
    console.error("❌ Error in /ask-ai:", error); // Log full error
    res.status(500).json({ error: error.message || "Something went wrong" });
  }
});


/**
 * Test Route
 */
app.get("/test", async (req, res) => {
  res.send("Server is running ✅");
});

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`✅ Server running on port ${port}`);
});
