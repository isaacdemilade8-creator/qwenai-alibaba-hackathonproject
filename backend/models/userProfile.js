const mongoose = require("mongoose");

// The developer's evolving memory profile.
// One document per "user" (no auth — we use a fixed profileId for the MVP).
const userProfileSchema = new mongoose.Schema(
  {
    // Fixed identifier for the single demo user
    profileId: {
      type: String,
      default: "default",
      unique: true,
    },

    // Aggregated skills extracted from all projects (e.g. ["React", "Docker"])
    skills: {
      type: [String],
      default: [],
    },

    // Things the developer does well across projects
    strengths: {
      type: [String],
      default: [],
    },

    // Areas where the developer lacks experience
    weaknesses: {
      type: [String],
      default: [],
    },

    // Project types seen so far (e.g. ["SaaS", "CLI Tool"])
    projectTypes: {
      type: [String],
      default: [],
    },

    // Overall complexity level based on submitted projects
    // Values: "beginner" | "intermediate" | "advanced"
    complexityLevel: {
      type: String,
      default: "beginner",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("UserProfile", userProfileSchema);
