// src/components/keystatic/DashboardOverlay.tsx
import React, { useEffect, useState } from "react";
import { PublishButton } from "./PublishButton";
import { YouTubeSyncButton } from "./YouTubeSyncButton";

/** Matches /keystatic, /keystatic/, or /keystatic/branch/development — the top-level dashboard view only. */
function isDashboardPath(path: string): boolean {
  return path === "/keystatic" || path === "/keystatic/" || /^\/keystatic\/branch\/[^/]+\/?$/.test(path);
}

/**
 * Deliberately does NOT touch Keystatic's own dashboard markup anymore.
 * Earlier versions hid/portaled into Keystatic's internal DOM by text-matching
 * labels like "Hello," and "Content" — that broke three separate times as
 * Keystatic's async rendering and casing shifted under it. Leads now live on
 * their own page (/admin/leads) instead, which owns its layout completely
 * and can't be destabilized by Keystatic's internals changing.
 */
/**
 * Optional — hides Keystatic's native "Hello, X" heading, its avatar, and the
 * "Current branch" section. Based on the actual captured DOM (not guessed):
 * the avatar is a <div role="img" data-size="large"> sitting as the immediate
 * previous sibling of the heading's wrapper div, and "Current branch" is its
 * own <section> with an <h2>. Deliberately avoids keying off any css-xxxx
 * Emotion classname — those are hashed and shift on every Keystatic build.
 */
function hideGreetingAndBranch() {
  const heading = Array.from(document.querySelectorAll("p, h1, h2")).find((h) =>
    h.textContent?.trim().toLowerCase().startsWith("hello,")
  );
  if (heading) {
    const wrapper = heading.closest("div") as HTMLElement | null;
    if (wrapper) {
      wrapper.style.display = "none";
      const avatar = wrapper.previousElementSibling as HTMLElement | null;
      if (avatar?.getAttribute("role") === "img") {
        avatar.style.display = "none";
      }
    }
  }

  const branchSection = Array.from(document.querySelectorAll("section")).find(
    (s) => s.querySelector("h2")?.textContent?.trim().toLowerCase() === "current branch"
  ) as HTMLElement | undefined;
  if (branchSection) branchSection.style.display = "none";
}

export function DashboardOverlay() {
  const [isDashboard, setIsDashboard] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const checkRoute = () => {
      const onDashboard = isDashboardPath(window.location.pathname);
      setIsDashboard(onDashboard);
      if (onDashboard) hideGreetingAndBranch();
    };
    checkRoute();

    const observer = new MutationObserver(checkRoute);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  if (!isDashboard) return null;

  return (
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
      <a
        href="/admin/leads"
        style={{
          fontSize: "0.8rem",
          fontWeight: 600,
          color: "#e5e7eb",
          textDecoration: "none",
          padding: "6px 12px",
          border: "1px solid #3f3f46",
          borderRadius: "6px",
        }}
      >
        View Leads →
      </a>
      <PublishButton />
      <YouTubeSyncButton />
    </div>
  );
}
