# Developer Memory Agent

An AI-powered system that builds a structured, evolving profile of a developer
based on their projects, skills, and goals — then uses that memory to provide
personalized career guidance.

---

## Stack

| Layer    | Tech                        |
|----------|-----------------------------|
| Frontend | Next.js 14, Tailwind CSS    |
| Backend  | Node.js, Express            |
| Database | MongoDB (Mongoose)          |
| AI       | Qwen API (qwen-plus)        |

---

## Quick start

### 1. Backend

```bash
cd backend
npm install

# Copy and fill in your credentials
cp .env.example .env
# Edit .env — set MONGO_URI and QWEN_API_KEY

npm run dev        # starts on http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev        # starts on http://localhost:3000
```

---

## Environment variables (backend/.env)

```
MONGO_URI=mongodb://localhost:27017/dev-memory-agent
QWEN_API_KEY=your_key_from_dashscope.aliyuncs.com
PORT=5000
```

Get a Qwen API key at: https://dashscope.aliyuncs.com

---

## API routes

| Method | Route            | Description                          |
|--------|------------------|--------------------------------------|
| POST   | /api/projects    | Submit a project → triggers AI       |
| GET    | /api/projects    | List all projects                    |
| GET    | /api/profile     | Get memory profile + projects        |
| GET    | /api/insights    | Get "what to learn next" advice      |
| GET    | /api/health      | Health check                         |

### POST /api/projects — example body

```json
{
  "name": "Personal Finance Tracker",
  "description": "A full-stack app to track income and expenses with charts and CSV export.",
  "techStack": "React, Node.js, MongoDB, Chart.js"
}
```

### Qwen response shape (stored in project.analysis)

```json
{
  "skills": ["React", "Node.js", "MongoDB", "data visualization"],
  "project_type": "SaaS",
  "complexity": "intermediate",
  "strengths": ["full-stack development", "data visualization"],
  "weaknesses": ["deployment experience", "authentication"]
}
```

---

## Demo flow (3–5 minutes)

1. Open http://localhost:3000
2. Submit a project with name, description, and tech stack
3. Wait ~5s for Qwen to analyze it
4. Navigate to /dashboard — see skills, strengths, gaps
5. Click "What should I learn next?" — AI gives personalized advice
6. Submit a second project — watch the profile evolve

---

## Project structure

```
developer-memory-agent/
├── backend/
│   ├── models/
│   │   ├── userProfile.js    # Profile schema (skills, strengths, weaknesses)
│   │   └── project.js        # Project schema (with analysis field)
│   ├── routes/
│   │   ├── projects.js       # POST + GET /api/projects
│   │   ├── profile.js        # GET /api/profile
│   │   └── insights.js       # GET /api/insights
│   ├── services/
│   │   └── qwen.js           # Qwen API calls (extract + insights)
│   ├── db.js                 # MongoDB connection
│   ├── server.js             # Express entry point
│   └── .env.example
│
└── frontend/
    ├── app/
    │   ├── layout.js         # Root layout + nav
    │   ├── page.js           # Home — project input
    │   └── dashboard/
    │       └── page.js       # Dashboard — profile + insights
    ├── components/
    │   ├── ProjectForm.js    # Form with loading state
    │   ├── ProfileCard.js    # Skills, strengths, gaps, project list
    │   └── InsightPanel.js   # AI insight trigger + display
    └── lib/
        └── api.js            # All fetch calls to backend
```
