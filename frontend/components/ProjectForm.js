"use client";
import { useState } from "react";
import { submitProject } from "../lib/api";

export default function ProjectForm({ onSuccess }) {
  const [form, setForm] = useState({ name: "", description: "", techStack: "" });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const result = await submitProject({
        name: form.name,
        description: form.description,
        techStack: form.techStack, // The backend handles "React, Node.js" → ["React", "Node.js"]
      });
      setStatus("success");
      setForm({ name: "", description: "", techStack: "" });
      if (onSuccess) onSuccess(result);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message);
    }
  };

  const isLoading = status === "loading";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Project Name */}
      <div className="space-y-1">
        <label className="text-xs text-terminal-dim uppercase tracking-widest">
          project_name
        </label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="e.g. Personal Finance Tracker"
          required
          disabled={isLoading}
          className="w-full bg-terminal-surface border border-terminal-border rounded px-4 py-2.5
                     text-sm text-terminal-text focus:border-terminal-cyan transition-colors
                     disabled:opacity-50"
        />
      </div>

      {/* Description */}
      <div className="space-y-1">
        <label className="text-xs text-terminal-dim uppercase tracking-widest">
          description
        </label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="What does this project do? What problems did you solve? What did you build?"
          required
          rows={4}
          disabled={isLoading}
          className="w-full bg-terminal-surface border border-terminal-border rounded px-4 py-2.5
                     text-sm text-terminal-text focus:border-terminal-cyan transition-colors
                     resize-none disabled:opacity-50"
        />
      </div>

      {/* Tech Stack */}
      <div className="space-y-1">
        <label className="text-xs text-terminal-dim uppercase tracking-widest">
          tech_stack
        </label>
        <input
          name="techStack"
          value={form.techStack}
          onChange={handleChange}
          placeholder="React, Node.js, MongoDB, Tailwind CSS"
          disabled={isLoading}
          className="w-full bg-terminal-surface border border-terminal-border rounded px-4 py-2.5
                     text-sm text-terminal-text focus:border-terminal-cyan transition-colors
                     disabled:opacity-50"
        />
        <p className="text-xs text-terminal-muted">Comma-separated list of technologies</p>
      </div>

      {/* Submit button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-terminal-surface border border-terminal-cyan text-terminal-cyan
                   py-2.5 rounded text-sm font-medium tracking-wide
                   hover:bg-terminal-cyan hover:text-terminal-bg transition-all duration-200
                   disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <span className="animate-pulse-dot">●</span>
            <span>Analyzing with AI...</span>
          </>
        ) : (
          "→ Analyze project"
        )}
      </button>

      {/* Status messages */}
      {status === "success" && (
        <div className="animate-fade-in border border-terminal-green/30 bg-terminal-green/5
                        rounded px-4 py-3 text-sm text-terminal-green">
          ✓ Project analyzed and added to your memory profile.{" "}
          <a href="/dashboard" className="underline underline-offset-2 hover:opacity-80">
            View dashboard →
          </a>
        </div>
      )}
      {status === "error" && (
        <div className="animate-fade-in border border-terminal-red/30 bg-terminal-red/5
                        rounded px-4 py-3 text-sm text-terminal-red">
          ✗ {errorMsg}
        </div>
      )}
    </form>
  );
}
