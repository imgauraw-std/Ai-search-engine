import mongoose from "mongoose";

const searchHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    query: {
      type: String,
      required: true,
      trim: true,
    },

    mode: {
      type: String,
      enum: ["web", "kb", "hybrid", "study", "compare", "documents"],
      default: "web",
    },

    answer: {
      type: String,
      default: "",
    },

    sources: {
      type: Array,
      default: [],
    },

    relatedQuestions: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

// Efficiently retrieve a user's latest history
searchHistorySchema.index({ userId: 1, createdAt: -1 });

const SearchHistory = mongoose.model("SearchHistory", searchHistorySchema);

export default SearchHistory;
