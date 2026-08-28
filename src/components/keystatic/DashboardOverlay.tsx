// src/components/keystatic/DashboardOverlay.tsx
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { PublishButton } from "./PublishButton";
import { YouTubeSyncButton } from "./YouTubeSyncButton";
import { LeadsPanel } from "./LeadsPanel";

/** Matches /keystatic, /keystatic/, or /keystatic/branch/development — the top-level dashboard view only. */
function isDashboardPath(path: string): boolean {
  return path === "/keystatic" || path === "/keystatic/" || /^\/keystatic\/branch\/[^/]+\/?$/.test(path);
}

/**
 * Finds Keystatic's built-in "Hello, X" / "CURRENT BRANCH" block and hides it.
 * Text-matched, not class-matched — Keystatic doesn't expose stable selectors.
 * If this stops finding anything after a Keystatic upgrade, re-check the real
 * DOM in devtools; the hide is a no-op (safe) if nothing matches.
 */
function hideByLeadingText(needle: string) {
  const el = Array.from(document.querySelectorAll("h1, span, button")).find((n) =>
    n.textContent?.trim().startsWith(needle)
  );
  const block = el?.closest("div[class]")?.parentElement as HTMLElement | undefined;
  if (block) block.style.display = "none";
}

/** Finds (or creates) the mount point for the leads panel, right above the Content grid. */
function getOrCreateLeadsMount(): HTMLElement | null {
  const existing = document.getElementById("leads-panel-mount");
  if (existing) return existing;

  const contentLabel = Array.from(document.querySelectorAll("*")).find(
    (n) => n.textContent?.trim() === "CONTENT"
  );
  if (!contentLabel?.parentElement) return null;

  const mount = document.createElement("div");
  mount.id = "leads-panel-mount";
  contentLabel.parentElement.insertAdjacentElement("beforebegin", mount);
  return mount;
}

export function DashboardOverlay() {
  const [isDashboard, setIsDashboard] = useState(false);
  const [leadsMount, setLeadsMount] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const checkRoute = () => setIsDashboard(isDashboardPath(window.location.pathname));
    checkRoute();

    const observer = new MutationObserver(checkRoute);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isDashboard) {
      setLeadsMount(null);
      return;
    }

    hideByLeadingText("Hello,");
    hideByLeadingText("CURRENT BRANCH");

    setLeadsMount(getOrCreateLeadsMount());
  }, [isDashboard]);

  if (!isDashboard) return null;

  return (
    <>
      <div
        style={{
          position: "fixed",
          top: "16px",
          right: "24px",
          zIndex: 99999,
          display: "flex",
          flexDirection: "row",
          gap: "10px",
          alignItems: "center",
        }}
      >
        <PublishButton />
        <YouTubeSyncButton />
      </div>

      {leadsMount && createPortal(<LeadsPanel />, leadsMount)}
    </>
  );
}
