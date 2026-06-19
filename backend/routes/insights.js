const express = require("express");
const router = express.Router();
const UserProfile = require("../models/userProfile");
const Project = require("../models/project");
const { generateInsights } = require("../services/qwen");

// GET /api/insights
// Sends the full developer memory to Qwen and returns personalized advice.
router.get("/", async (req, res) => {
  try {
    const profile = await UserProfile.findOne({ profileId: "default" });

    // Can't generate insights without any data
    if (!profile || profile.skills.length === 0) {
      return res.status(400).json({
        error: "Add at least one project before requesting insights.",
      });
    }

    const projects = await Project.find({ analyzed: true }).sort({ createdAt: -1 });

    let advice;
    try {
      advice = await generateInsights(profile, projects);
    } catch (qwenError) {
      console.error("Qwen insights error:", qwenError.message);
      return res.status(502).json({
        error: "AI insights failed. Check your QWEN_API_KEY.",
      });
    }

    res.json({ advice });
  } catch (error) {
    console.error("GET /insights error:", error.message);
    res.status(500).json({ error: "Server error. Please try again." });
  }
});

module.exports = router;
