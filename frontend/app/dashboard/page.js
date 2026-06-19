import ProfileCard from "../../components/ProfileCard";
import InsightPanel from "../../components/InsightPanel";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

async function getProfile() {
  const res = await fetch(`${API_BASE}/profile`, { cache: "no-store" });
  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.error || "Could not load profile. Is the backend running?");
  }
  return res.json();
}

export default async function DashboardPage() {
  let profile = null;
  let projects = [];
  let error = "";

  try {
    const data = await getProfile();
    profile = data.profile;
    projects = data.projects || [];
  } catch (err) {
    error = err.message;
  }

  if (error) {
    return (
      <div className="pt-20 flex flex-col items-center justify-center space-y-4 animate-fade-in">
        <div className="border border-terminal-red/40 bg-terminal-red/5 rounded-lg p-6 max-w-md w-full space-y-3">
          <div className="flex items-center gap-2 text-xs text-terminal-red/80">
            <span className="h-2 w-2 rounded-full bg-terminal-red animate-pulse" />
            <span>connection_error</span>
          </div>
          <p className="text-terminal-red text-sm font-mono leading-relaxed">{error}</p>
          <a
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs text-terminal-muted hover:text-terminal-cyan transition-colors"
          >
            <span>↻</span> retry connection
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12 animate-fade-in">
      {/* Header */}
      <header className="space-y-4">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-terminal-muted font-mono">
          <span className="h-1.5 w-1.5 rounded-full bg-terminal-green animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.6)]" />
          <span>memory.profile</span>
          <span className="text-terminal-green/60">·</span>
          <span className="text-terminal-green/80">live</span>
        </div>

        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div className="space-y-1">
            <h1 className="text-3xl md:text-4xl font-semibold text-terminal-text tracking-tight">
              Your <span className="text-terminal-green">dev profile</span>
              <span className="text-terminal-green animate-pulse ml-1">_</span>
            </h1>
            <p className="text-sm text-terminal-dim font-mono">
              {projects.length} {projects.length === 1 ? "project" : "projects"} indexed
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/dashboard"
              className="text-xs font-mono border border-terminal-border/60 text-terminal-muted
                         px-3 py-2 rounded-md hover:border-terminal-cyan/60 hover:text-terminal-cyan
                         hover:bg-terminal-cyan/5 transition-all"
            >
              ↻ refresh
            </a>
            <a
              href="/"
              className="text-xs font-mono border border-terminal-green/40 bg-terminal-green/5
                         text-terminal-green px-3 py-2 rounded-md
                         hover:bg-terminal-green/10 hover:border-terminal-green
                         hover:shadow-[0_0_20px_rgba(74,222,128,0.15)] transition-all"
            >
              + add project
            </a>
          </div>
        </div>
      </header>

      {/* Empty state */}
      {projects.length === 0 && (
        <div className="relative border border-dashed border-terminal-border rounded-xl p-16 text-center space-y-4 animate-fade-in overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(74,222,128,0.04),transparent_60%)] pointer-events-none" />
          <div className="relative space-y-4">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-terminal-border text-terminal-dim font-mono text-lg">
              ∅
            </div>
            <div className="space-y-1">
              <p className="text-terminal-text text-sm font-medium">No projects analyzed yet</p>
              <p className="text-terminal-dim text-xs font-mono">
                Drop a repo to start building your profile
              </p>
            </div>
            <a
              href="/"
              className="inline-flex items-center gap-1.5 text-terminal-cyan text-xs font-mono
                         border border-terminal-cyan/30 px-4 py-2 rounded-md
                         hover:bg-terminal-cyan/10 transition-all"
            >
              → add your first project
            </a>
          </div>
        </div>
      )}

      {projects.length > 0 && <ProfileCard profile={profile} projects={projects} />}

      {/* Section divider */}
      <div className="flex items-center gap-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-terminal-border to-terminal-border" />
        <span className="text-[11px] uppercase tracking-[0.2em] text-terminal-muted font-mono">
          // ai_insights
        </span>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent via-terminal-border to-terminal-border" />
      </div>

      <InsightPanel />
    </div>
  );
}
