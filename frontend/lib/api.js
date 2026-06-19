const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

// Submit a new project for analysis
export const submitProject = async (projectData) => {
  const res = await fetch(`${API_BASE}/projects`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(projectData),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to submit project");
  }
  return res.json();
};

// Fetch the developer's full memory profile + project list
export const fetchProfile = async () => {
  const res = await fetch(`${API_BASE}/profile`);
  if (!res.ok) throw new Error("Failed to fetch profile");
  return res.json();
};

// Ask AI what the developer should learn next
export const fetchInsights = async () => {
  const res = await fetch(`${API_BASE}/insights`);
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to fetch insights");
  }
  return res.json();
};
