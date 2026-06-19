const axios = require("axios");

const QWEN_API_URL =
  process.env.QWEN_API_URL ||
  "https://dashscope-intl.aliyuncs.com/compatible-mode/v1/chat/completions";

// Low-level call to the Qwen API.
// Returns the raw text content from the first choice.
const callQwen = async (systemPrompt, userPrompt) => {
  try {
    const response = await axios.post(
      QWEN_API_URL,
      {
        model: process.env.QWEN_MODEL || "qwen-plus",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        temperature: 0.3, // Lower temperature = more consistent structured output
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.QWEN_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    const providerMessage =
      error.response?.data?.message ||
      error.response?.data?.error?.message ||
      error.response?.data?.error ||
      error.message;
    throw new Error(`Qwen request failed: ${providerMessage}`);
  }
};

// Analyze a project and return structured JSON memory.
// Returns: { skills, project_type, complexity, strengths, weaknesses }
const extractProjectMemory = async (project) => {
  const systemPrompt = `You are an expert developer analyst. 
Your job is to analyze a software project and extract structured information about it.
You MUST respond with ONLY a valid JSON object — no explanation, no markdown, no code fences.`;

  const userPrompt = `Analyze this developer project and return a JSON object with exactly these fields:
{
  "skills": ["list of specific technical skills demonstrated"],
  "project_type": "one of: SaaS, CLI Tool, API, Mobile App, Data Pipeline, DevOps, Game, Library, Portfolio, Other",
  "complexity": "one of: beginner, intermediate, advanced",
  "strengths": ["list of developer strengths shown by this project"],
  "weaknesses": ["list of gaps or missing skills based on the project description"]
}

Project name: ${project.name}
Description: ${project.description}
Tech stack: ${project.techStack.join(", ")}`;

  const raw = await callQwen(systemPrompt, userPrompt);

  // Strip markdown fences if Qwen wraps in them despite instructions
  const cleaned = raw.replace(/```json|```/g, "").trim();
  return JSON.parse(cleaned);
};

// Generate personalized learning advice based on the developer's full memory profile.
// Returns a plain text string with recommendations.
const generateInsights = async (profile, projects) => {
  const systemPrompt = `You are a senior engineering mentor with deep knowledge of software careers.
Give honest, specific, personalized advice. Be direct and practical — no filler.`;

  const projectSummary = projects
    .map((p) => `- ${p.name}: ${p.description} (${p.techStack.join(", ")})`)
    .join("\n");

  const userPrompt = `Based on this developer's profile, tell them what they should learn next and why.

Their skills: ${profile.skills.join(", ")}
Their strengths: ${profile.strengths.join(", ")}
Their weaknesses: ${profile.weaknesses.join(", ")}
Project types built: ${profile.projectTypes.join(", ")}
Complexity level: ${profile.complexityLevel}

Projects submitted:
${projectSummary}

Give 3 specific, prioritized recommendations. For each one, explain:
1. What to learn
2. Why it matters for their specific situation
3. A concrete first step to get started

Keep it under 300 words. Be encouraging but honest.`;

  return await callQwen(systemPrompt, userPrompt);
};

module.exports = { extractProjectMemory, generateInsights };
