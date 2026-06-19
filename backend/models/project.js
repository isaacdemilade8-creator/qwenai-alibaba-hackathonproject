const mongoose = require("mongoose");

// A single project submitted by the developer.
// Each project is analyzed by Qwen and linked to the profile.
const projectSchema = new mongoose.Schema(
  {
    // Basic project info from the form
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    techStack: {
      type: [String], // e.g. ["React", "Node.js", "PostgreSQL"]
      default: [],
    },

    // Structured data extracted by Qwen after analysis
    analysis: {
      skills: { type: [String], default: [] },
      projectType: { type: String, default: "" },       // e.g. "SaaS", "CLI Tool"
      complexity: { type: String, default: "" },         // "beginner" | "intermediate" | "advanced"
      strengths: { type: [String], default: [] },
      weaknesses: { type: [String], default: [] },
    },

    // Track whether Qwen has analyzed this project yet
    analyzed: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);
