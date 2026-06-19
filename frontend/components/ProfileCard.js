"use client";

// Tag pill used for skills, strengths, and weaknesses
function Tag({ label, color = "cyan" }) {
  const colorMap = {
    cyan:   "border-terminal-cyan/30   text-terminal-cyan   bg-terminal-cyan/5",
    green:  "border-terminal-green/30  text-terminal-green  bg-terminal-green/5",
    amber:  "border-terminal-amber/30  text-terminal-amber  bg-terminal-amber/5",
    purple: "border-terminal-purple/30 text-terminal-purple bg-terminal-purple/5",
    red:    "border-terminal-red/30    text-terminal-red    bg-terminal-red/5",
  };
  return (
    <span className={`inline-block border rounded px-2 py-0.5 text-xs ${colorMap[color]}`}>
      {label}
    </span>
  );
}

// Section header with a terminal-style prefix
function SectionLabel({ label, prefix = "//" }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span className="text-terminal-muted text-xs">{prefix}</span>
      <span className="text-xs text-terminal-dim uppercase tracking-widest">{label}</span>
    </div>
  );
}

// Empty state for sections with no data yet
function Empty({ message }) {
  return (
    <p className="text-terminal-muted text-xs italic">{message}</p>
  );
}

export default function ProfileCard({ profile, projects }) {
  const complexityColor = {
    beginner:     "green",
    intermediate: "amber",
    advanced:     "purple",
  }[profile?.complexityLevel] || "cyan";

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-terminal-green font-semibold text-lg">developer.profile</h2>
          <p className="text-terminal-dim text-xs mt-0.5">
            {projects?.length || 0} project{projects?.length !== 1 ? "s" : ""} analyzed
          </p>
        </div>
        {profile?.complexityLevel && (
          <Tag label={`level: ${profile.complexityLevel}`} color={complexityColor} />
        )}
      </div>

      {/* Skills */}
      <section className="bg-terminal-surface border border-terminal-border rounded p-4">
        <SectionLabel label="skills" prefix="01" />
        {profile?.skills?.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {profile.skills.map((s) => <Tag key={s} label={s} color="cyan" />)}
          </div>
        ) : (
          <Empty message="No skills detected yet. Add a project to get started." />
        )}
      </section>

      {/* Strengths */}
      <section className="bg-terminal-surface border border-terminal-border rounded p-4">
        <SectionLabel label="strengths" prefix="02" />
        {profile?.strengths?.length > 0 ? (
          <ul className="space-y-1.5">
            {profile.strengths.map((s) => (
              <li key={s} className="flex items-start gap-2 text-sm text-terminal-text">
                <span className="text-terminal-green mt-0.5 shrink-0">+</span>
                {s}
              </li>
            ))}
          </ul>
        ) : (
          <Empty message="Strengths will appear after your first project is analyzed." />
        )}
      </section>

      {/* Weaknesses / gaps */}
      <section className="bg-terminal-surface border border-terminal-border rounded p-4">
        <SectionLabel label="gaps / weaknesses" prefix="03" />
        {profile?.weaknesses?.length > 0 ? (
          <ul className="space-y-1.5">
            {profile.weaknesses.map((w) => (
              <li key={w} className="flex items-start gap-2 text-sm text-terminal-text">
                <span className="text-terminal-amber mt-0.5 shrink-0">!</span>
                {w}
              </li>
            ))}
          </ul>
        ) : (
          <Empty message="No gaps identified yet." />
        )}
      </section>

      {/* Projects list */}
      <section className="bg-terminal-surface border border-terminal-border rounded p-4">
        <SectionLabel label="projects" prefix="04" />
        {projects?.length > 0 ? (
          <ul className="space-y-3">
            {projects.map((p) => (
              <li key={p._id} className="border border-terminal-border rounded p-3 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-terminal-text">{p.name}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    {p.analysis?.projectType && (
                      <Tag label={p.analysis.projectType} color="purple" />
                    )}
                    {p.analysis?.complexity && (
                      <Tag
                        label={p.analysis.complexity}
                        color={complexityColor}
                      />
                    )}
                  </div>
                </div>
                <p className="text-xs text-terminal-dim leading-relaxed">{p.description}</p>
                {p.techStack?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {p.techStack.map((t) => (
                      <Tag key={t} label={t} color="cyan" />
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <Empty message="No projects added yet." />
        )}
      </section>
    </div>
  );
}
