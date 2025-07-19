// cohere.controller.js
const { CohereClient, CohereError, CohereTimeoutError } = require("cohere-ai");
const dotenv = require("dotenv");
dotenv.config();

const cohere = new CohereClient({
  token: process.env.COHERE_API_KEY, // use your env variable
});

exports.generateDescription = async (req, res) => {
  try {
    const { title, category } = req.body;

    if (!title && !category) {
      return res.status(400).json({
        success: false,
        message: "Title or category is required.",
      });
    }

    const prompt = `Write a blog post description about "${title}" in the "${category}" category. Make it engaging and informative.`;

    const response = await cohere.generate({
      model: "command",
      prompt,
      max_tokens: 150,
      temperature: 0.7,
    });

    const content = response.generations[0].text;

    return res.status(200).json({ success: true, data: content });
  } catch (err) {
    if (err instanceof CohereTimeoutError) {
      console.error("Timeout error:", err);
      return res
        .status(504)
        .json({ success: false, message: "AI request timed out." });
    } else if (err instanceof CohereError) {
      console.error("Cohere error:", err);
      return res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || "Cohere API error.",
        error: err.body || null,
      });
    } else {
      console.error("Unknown error:", err);
      return res
        .status(500)
        .json({ success: false, message: "AI generation failed." });
    }
  }
};
