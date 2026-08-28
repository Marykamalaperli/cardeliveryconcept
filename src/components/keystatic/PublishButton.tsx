// src/components/keystatic/PublishButton.tsx
import React, { useEffect, useRef, useState } from "react";

type Phase = "idle" | "dispatching" | "running" | "success" | "failure" | "timeout";

interface PublishState {
  phase: Phase;
  runUrl?: string;
}

const STATUS_TEXT: Record<Phase, string> = {
  idle: "",
  dispatching: "Starting…",
  running: "Deploying…",
  success: "✅ Deployed",
  failure: "❌ Deploy failed",
  timeout: "⏳ Still running — check GitHub Actions",
};

const POLL_INTERVAL_MS = 5000;
const TIMEOUT_MS = 8 * 60 * 1000; // stop watching after 8 minutes; deploy may still finish

/** Reads the branch Keystatic is currently editing from the URL, e.g. /keystatic/branch/development */
function getCurrentBranch(): string {
  const match = window.location.pathname.match(/\/keystatic\/branch\/([^/]+)/);
  return match ? match[1] : "main";
}

export function PublishButton() {
  const [state, setState] = useState<PublishState>({ phase: "idle" });
  const pollRef = useRef<number | null>(null);

  const stopPolling = () => {
    if (pollRef.current) {
      clearInterval(pollRef.current);
      pollRef.current = null;
    }
  };

  useEffect(() => stopPolling, []);

  const handlePublishClick = async () => {
    if (state.phase === "dispatching" || state.phase === "running") return;
    setState({ phase: "dispatching" });

    const branch = getCurrentBranch();

    let branchResp: string;
    let nonce: string;
    try {
      const res = await fetch("/api/keystatic/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ branch }),
      });
      if (!res.ok) throw new Error("dispatch failed");
      const data = await res.json();
      branchResp = data.branch;
      nonce = data.nonce;
    } catch {
      setState({ phase: "failure" });
      return;
    }

    setState({ phase: "running" });
    const startedAt = Date.now();

    pollRef.current = window.setInterval(async () => {
      if (Date.now() - startedAt > TIMEOUT_MS) {
        stopPolling();
        setState({ phase: "timeout" });
        return;
      }
      try {
        const res = await fetch(
          `/api/keystatic/publish-status?branch=${branchResp}&nonce=${nonce}`
        );
        const data = await res.json();
        if (data.status === "completed") {
          stopPolling();
          setState({
            phase: data.conclusion === "success" ? "success" : "failure",
            runUrl: data.html_url,
          });
        }
        // "queued" / "in_progress" / "not_found" — keep polling silently
      } catch {
        // transient network hiccup — keep polling, don't fail the whole flow on one bad request
      }
    }, POLL_INTERVAL_MS);
  };

  const isBusy = state.phase === "dispatching" || state.phase === "running";

  return (
    <>
      {state.phase !== "idle" && (
        <span
          style={{
            fontSize: "0.75rem",
            color: state.phase === "failure" ? "#f87171" : "#e5e7eb",
          }}
        >
          {state.runUrl ? (
            <a href={state.runUrl} target="_blank" rel="noreferrer" style={{ color: "inherit" }}>
              {STATUS_TEXT[state.phase]}
            </a>
          ) : (
            STATUS_TEXT[state.phase]
          )}
        </span>
      )}

      <button
        type="button"
        onClick={handlePublishClick}
        disabled={isBusy}
        style={{
          padding: "6px 14px",
          fontSize: "0.8rem",
          fontWeight: 600,
          color: "#ffffff",
          backgroundColor: isBusy ? "#1e40af" : "#2563eb",
          border: "none",
          borderRadius: "6px",
          cursor: isBusy ? "wait" : "pointer",
          boxShadow: "0 2px 4px rgba(0, 0, 0, 0.2)",
          opacity: isBusy ? 0.7 : 1,
        }}
      >
        {isBusy ? "Publishing..." : "Publish changes"}
      </button>
    </>
  );
}
