const express = require("express");
const router = express.Router();
const UserProfile = require("../models/userProfile");
const Project = require("../models/project");

// GET /api/profile
// Returns the developer's memory profile plus all their projects.
router.get("/", async (req, res) => {
  try {
    // Get or initialize the profile
    let profile = await UserProfile.findOne({ profileId: "default" });
    if (!profile) {
      profile = await UserProfile.create({ profileId: "default" });
    }

    // Fetch all projects for the project list on the dashboard
    const projects = await Project.find().sort({ createdAt: -1 });

    res.json({ profile, projects });
  } catch (error) {
    console.error("GET /profile error:", error.message);
    res.status(500).json({ error: "Could not fetch profile." });
  }
});

module.exports = router;
