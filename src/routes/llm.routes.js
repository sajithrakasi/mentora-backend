import express from "express";
import rateLimit from "express-rate-limit";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10
});

router.post("/summarize", limiter, async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.length < 50) {
      return res.status(400).json({ error: "Text too short" });
    }

    const response = await axios.post(
      "https://router.huggingface.co/hf-inference/models/facebook/bart-large-cnn",
      { inputs: text },
      {
        headers: {
          Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`
        }
      }
    );

    res.json({
      summary: response.data[0].summary_text,
      model: "facebook/bart-large-cnn"
    });

  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: "AI failed" });
  }
});

export default router;