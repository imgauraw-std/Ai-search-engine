import express from "express";
import mongoose from "mongoose";
import SearchHistory from "../models/SearchHistory.js";

const router = express.Router();

// GET /api/history - Fetch logged-in user's history
router.get("/", async (req, res) => {
  try {
    const history = await SearchHistory.find({
      userId: req.user.userId,
    })
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();

    return res.status(200).json({ history });
  } catch (error) {
    console.error("Fetch History Error:", error.message);

    return res.status(500).json({
      message: "Failed to fetch search history.",
    });
  }
});

// POST /api/history - Save a history entry
router.post("/", async (req, res) => {
  try {
    const {
      query,
      mode = "web",
      answer = "",
      sources = [],
      relatedQuestions = [],
    } = req.body;

    if (!query || typeof query !== "string" || !query.trim()) {
      return res.status(400).json({
        message: "A valid search query is required.",
      });
    }

    const allowedModes = [
      "web",
      "kb",
      "hybrid",
      "study",
      "compare",
      "documents",
    ];

    if (!allowedModes.includes(mode)) {
      return res.status(400).json({
        message: "Invalid history mode.",
      });
    }

    if (
      typeof answer !== "string" ||
      !Array.isArray(sources) ||
      !Array.isArray(relatedQuestions)
    ) {
      return res.status(400).json({
        message: "Invalid history data.",
      });
    }

    const historyItem = await SearchHistory.create({
      userId: req.user.userId,
      query: query.trim(),
      mode,
      answer,
      sources,
      relatedQuestions,
    });

    return res.status(201).json({
      message: "History saved successfully.",
      history: historyItem,
    });
  } catch (error) {
    console.error("Save History Error:", error.message);

    return res.status(500).json({
      message: "Failed to save search history.",
    });
  }
});

// DELETE /api/history/:id - Delete one history entry
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid history ID.",
      });
    }

    const deletedItem = await SearchHistory.findOneAndDelete({
      _id: id,
      userId: req.user.userId,
    });

    if (!deletedItem) {
      return res.status(404).json({
        message: "History item not found.",
      });
    }

    return res.status(200).json({
      message: "History deleted successfully.",
    });
  } catch (error) {
    console.error("Delete History Error:", error.message);

    return res.status(500).json({
      message: "Failed to delete history.",
    });
  }
});

// DELETE /api/history - Clear logged-in user's entire history
router.delete("/", async (req, res) => {
  try {
    await SearchHistory.deleteMany({
      userId: req.user.userId,
    });

    return res.status(200).json({
      message: "Search history cleared successfully.",
    });
  } catch (error) {
    console.error("Clear History Error:", error.message);

    return res.status(500).json({
      message: "Failed to clear search history.",
    });
  }
});

export default router;
