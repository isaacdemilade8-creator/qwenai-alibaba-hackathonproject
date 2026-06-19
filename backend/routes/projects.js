const express = require("express");
const router = express.Router();
const Project = require("../models/project");
const UserProfile = require("../models/userProfile");
const { extractProjectMemory } = require("../services/qwen");

// Helper: merge new data into the profile without duplicating entries
const mergeIntoProfile = (profile, analysis) => {
  // Add skills that aren't already in the profile
  analysis.skills.forEach((skill) => {
    if (!profile.skills.includes(skill)) profile.skills.push(skill);
  });

  // Add strengths without duplicates
  analysis.strengths.forEach((s) => {
    if (!profile.strengths.includes(s)) profile.strengths.push(s);
  });

  // Add weaknesses without duplicates
  analysis.weaknesses.forEach((w) => {
    if (!profile.weaknesses.includes(w)) profile.weaknesses.push(w);
  });

  // Add project type without duplicates
  if (analysis.projectType && !profile.projectTypes.includes(analysis.projectType)) {
    profile.projectTypes.push(analysis.projectType);
  }

  // Upgrade complexity level (never downgrade)
  const levels = ["beginner", "intermediate", "advanced"];
  const currentIdx = levels.indexOf(profile.complexityLevel);
  const newIdx = levels.indexOf(analysis.complexity);
  if (newIdx > currentIdx) profile.complexityLevel = analysis.complexity;

  return profile;
};

// POST /api/projects
// Body: { name, description, techStack: ["React", "Node.js"] }
// Saves the project, sends it to Qwen, updates the memory profile.
router.post("/", async (req, res) => {
  try {
    const { name, description, techStack } = req.body;

    // Basic validation
    if (!name || !description) {
      return res.status(400).json({ error: "Name and description are required." });
    }

    // Normalize techStack — accept both string ("React, Node.js") and array
    const techArray =
      typeof techStack === "string"
        ? techStack.split(",").map((t) => t.trim()).filter(Boolean)
        : techStack || [];

    // 1. Save the project first (unanalyzed)
    const project = await Project.create({
      name,
      description,
      techStack: techArray,
    });

    // 2. Send to Qwen for analysis
    let analysis;
    try {
      analysis = await extractProjectMemory(project);
    } catch (qwenError) {
      console.error("Qwen API error:", qwenError.message);
      return res.status(502).json({
        error: "AI analysis failed. Check your QWEN_API_KEY.",
        project, // Return the saved project even if analysis failed
      });
    }

    // 3. Store analysis on the project
    project.analysis = {
      skills: analysis.skills || [],
      projectType: analysis.project_type || "",
      complexity: analysis.complexity || "beginner",
      strengths: analysis.strengths || [],
      weaknesses: analysis.weaknesses || [],
    };
    project.analyzed = true;
    await project.save();

    // 4. Get or create the profile and merge in the new data
    let profile = await UserProfile.findOne({ profileId: "default" });
    if (!profile) {
      profile = new UserProfile({ profileId: "default" });
    }

    mergeIntoProfile(profile, {
      skills: project.analysis.skills,
      projectType: project.analysis.projectType,
      complexity: project.analysis.complexity,
      strengths: project.analysis.strengths,
      weaknesses: project.analysis.weaknesses,
    });

    await profile.save();

    res.status(201).json({
      message: "Project added and analyzed successfully.",
      project,
      profile,
    });
  } catch (error) {
    console.error("POST /projects error:", error.message);
    res.status(500).json({ error: "Server error. Please try again." });
  }
});

// GET /api/projects
// Returns all submitted projects, newest first.
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: "Could not fetch projects." });
  }
});

module.exports = router;
