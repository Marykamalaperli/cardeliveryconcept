// src/components/keystatic/YouTubeSyncButton.tsx
import React from "react";

interface YouTubeSyncButtonProps {
  onClick?: () => void;
  disabled?: boolean;
}

/**
 * Placeholder for now. Once the YouTube sync job exists, pass a real
 * onClick and flip disabled to false — the styling already accounts
 * for both states.
 */
export function YouTubeSyncButton({ onClick, disabled = true }: YouTubeSyncButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: "6px 14px",
        fontSize: "0.8rem",
        fontWeight: 600,
        color: disabled ? "#9ca3af" : "#ffffff",
        backgroundColor: disabled ? "#374151" : "#2563eb",
        border: "1px solid #4b5563",
        borderRadius: "6px",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.6 : 1,
      }}
    >
      YouTube Sync
    </button>
  );
}
