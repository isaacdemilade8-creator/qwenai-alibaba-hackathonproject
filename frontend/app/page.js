import ProjectForm from "../components/ProjectForm";

export default function HomePage() {
  return (
    <div className="space-y-10 animate-fade-in">
      {/* Hero */}
      <header className="space-y-3 pt-2">
        <div className="flex items-center gap-2 text-xs text-terminal-muted">
          <span className="text-terminal-green animate-blink">▌</span>
          <span>dev-memory-agent v1.0.0</span>
        </div>
        <h1 className="text-2xl font-semibold text-terminal-text leading-tight">
          Add a project.{" "}
          <span className="text-terminal-cyan">Watch the AI learn.</span>
        </h1>
        <p className="text-terminal-dim text-sm max-w-lg leading-relaxed">
          Each project you submit is analyzed by AI to extract your skills,
          strengths, and gaps — building a memory profile that evolves with you.
        </p>
      </header>

      {/* How it works — 3-step visual */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { step: "01", label: "Submit project", desc: "Name, description, tech stack" },
          { step: "02", label: "AI analyzes it",  desc: "Extracts skills and patterns" },
          { step: "03", label: "Profile updates", desc: "Memory grows with each project" },
        ].map(({ step, label, desc }) => (
          <div
            key={step}
            className="bg-terminal-surface border border-terminal-border rounded p-3 space-y-1"
          >
            <span className="text-xs text-terminal-muted">{step}</span>
            <p className="text-sm font-medium text-terminal-text">{label}</p>
            <p className="text-xs text-terminal-dim">{desc}</p>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-terminal-border" />
        <span className="text-xs text-terminal-muted">// project_input</span>
        <div className="h-px flex-1 bg-terminal-border" />
      </div>

      {/* Form */}
      <div className="bg-terminal-surface border border-terminal-border rounded p-6">
        <ProjectForm />
      </div>
    </div>
  );
}
