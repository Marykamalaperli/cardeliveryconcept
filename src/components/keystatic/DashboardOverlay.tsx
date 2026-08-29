// src/components/keystatic/DashboardOverlay.tsx
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { PublishButton } from "./PublishButton";
import { YouTubeSyncButton } from "./YouTubeSyncButton";
import { LeadsPanel } from "./LeadsPanel";

/** Matches /keystatic, /keystatic/, or /keystatic/branch/development — the top-level dashboard view only. */
function isDashboardPath(path: string): boolean {
  return path === "/keystatic" || path === "/keystatic/" || /^\/keystatic\/branch\/[^/]+\/?$/.test(path);
}

/**
 * Case-insensitive substring match. Keystatic renders labels in normal case
 * and uppercases them purely via CSS text-transform — textContent never
 * reflects that, so exact-case matching silently fails against real markup.
 */
function findByText(selector: string, needle: string): HTMLElement | undefined {
  const target = needle.toLowerCase();
  return Array.from(document.querySelectorAll<HTMLElement>(selector)).find((n) =>
    n.textContent?.trim().toLowerCase().includes(target)
  );
}

function hideBlockContaining(needle: string) {
  const el = findByText("h1, h2, h3, p, span, button, label", needle);
  if (!el) return;

  // Climb to the nearest classed wrapper, but never hide a container that
  // also contains the Content section — that's the sign we've climbed too
  // far and would take the real dashboard grid down with it. Fall back to
  // a tight wrap around just this element instead.
  let candidate = el.closest("div[class]") as HTMLElement | null;
  if (candidate?.textContent?.toLowerCase().includes("content")) {
    candidate = el.parentElement;
  }

  if (candidate && candidate.style.display !== "none") {
    candidate.style.display = "none";
  }
}

/**
 * The avatar sits one level further out than the heading's own wrapper (a
 * sibling in the same row, not inside it), so hideBlockContaining never
 * reaches it. Scoped narrowly to just the img/svg itself — never hides the
 * row — so it can't repeat the over-hiding bug from before.
 */
function hideAvatarNear(headingNeedle: string) {
  const heading = findByText("h1, h2, h3", headingNeedle);
  const row = heading?.parentElement?.parentElement;
  if (!row || row.textContent?.toLowerCase().includes("content")) return;

  const avatar = row.querySelector("img, svg") as HTMLElement | null;
  if (avatar && avatar.style.display !== "none") {
    avatar.style.display = "none";
  }
}

function getOrCreateLeadsMount(): HTMLElement | null {
  const existing = document.getElementById("leads-panel-mount");
  if (existing) return existing;

  // Exact match, not substring — "content" as a substring also matches
  // "Skip to content" accessibility links, which sit earlier in the DOM
  // than Keystatic's actual Content section label and were winning the match.
  const contentLabel = Array.from(
    document.querySelectorAll<HTMLElement>("h1, h2, h3, span, div")
  ).find((n) => n.textContent?.trim().toLowerCase() === "content");
  if (!contentLabel?.parentElement) return null;

  const mount = document.createElement("div");
  mount.id = "leads-panel-mount";
  contentLabel.parentElement.insertAdjacentElement("beforebegin", mount);
  return mount;
}

export function DashboardOverlay() {
  const [isDashboard, setIsDashboard] = useState(false);
  const [leadsMount, setLeadsMount] = useState<HTMLElement | null>(null);
  const settledRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const checkRoute = () => {
      const onDashboard = isDashboardPath(window.location.pathname);
      setIsDashboard(onDashboard);

      if (!onDashboard) {
        settledRef.current = false;
        return;
      }

      // Keystatic renders its dashboard content asynchronously (branch info,
      // entry counts), so this keeps retrying on every mutation until the
      // target text actually exists — not just once when the route changes.
      if (!settledRef.current) {
        hideBlockContaining("hello,");
        hideBlockContaining("current branch");
        hideAvatarNear("hello,");
        const mount = getOrCreateLeadsMount();
        if (mount) {
          setLeadsMount(mount);
          settledRef.current = true;
        }
      }
    };

    checkRoute();
    const observer = new MutationObserver(checkRoute);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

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
