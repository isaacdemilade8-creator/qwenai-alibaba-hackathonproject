"use client";
import { useState } from "react";
import { fetchInsights } from "../lib/api";

export default function InsightPanel() {
  const [status, setStatus] = useState("idle"); // idle | loading | done | error
  const [advice, setAdvice] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleGetInsights = async () => {
    setStatus("loading");
    setAdvice("");
    setErrorMsg("");

    try {
      const data = await fetchInsights();
      setAdvice(data.advice);
      setStatus("done");
    } catch (err) {
      setErrorMsg(err.message);
      setStatus("error");
    }
  };

  return (
    <div className="bg-terminal-surface border border-terminal-border rounded p-5 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-terminal-purple font-medium text-sm">ai.insights()</h3>
          <p className="text-terminal-dim text-xs mt-0.5">
            Personalized learning recommendations based on your memory profile
          </p>
        </div>
        <span className="text-terminal-purple text-lg">◈</span>
      </div>

      {/* Trigger button */}
      <button
        onClick={handleGetInsights}
        disabled={status === "loading"}
        className="w-full border border-terminal-purple/50 text-terminal-purple rounded py-2.5 text-sm
                   hover:bg-terminal-purple/10 transition-all duration-200
                   disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {status === "loading" ? (
          <>
            <span className="animate-pulse-dot">●</span>
            <span>Thinking...</span>
          </>
        ) : (
          "→ What should I learn next?"
        )}
      </button>

      {/* AI response */}
      {status === "done" && advice && (
        <div className="animate-slide-up space-y-3">
          <div className="flex items-center gap-2 text-xs text-terminal-muted">
            <span className="text-terminal-green">●</span>
            <span>response received</span>
          </div>
          {/* Render advice — split on numbered items for readability */}
          <div className="border border-terminal-purple/20 bg-terminal-purple/5 rounded p-4">
            <pre className="text-sm text-terminal-text whitespace-pre-wrap leading-relaxed font-mono">
              {advice}
            </pre>
          </div>
          <button
            onClick={handleGetInsights}
            className="text-xs text-terminal-muted hover:text-terminal-purple transition-colors"
          >
            ↺ regenerate
          </button>
        </div>
      )}

      {/* Error */}
      {status === "error" && (
        <div className="animate-fade-in border border-terminal-red/30 bg-terminal-red/5
                        rounded px-4 py-3 text-sm text-terminal-red">
          ✗ {errorMsg}
        </div>
      )}
    </div>
  );
}
