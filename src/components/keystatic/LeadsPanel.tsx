// src/components/keystatic/LeadsPanel.tsx
import React, { useEffect, useState } from "react";
import type { LeadsSummaryResponse, LeadStatus } from "../../lib/leads-types";

const STAT_CARDS: { label: string; status: LeadStatus; color: string }[] = [
  { label: "NEW", status: "new", color: "#60a5fa" },
  { label: "CONTACTED", status: "contacted", color: "#facc15" },
  { label: "QUALIFIED", status: "qualified", color: "#34d399" },
  { label: "CLOSED", status: "closed", color: "#9ca3af" },
];

export function LeadsPanel() {
  const [data, setData] = useState<LeadsSummaryResponse | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/leads/summary")
      .then((r) => {
        if (!r.ok) throw new Error("failed");
        return r.json();
      })
      .then((json) => !cancelled && setData(json))
      .catch(() => !cancelled && setError(true));
    return () => {
      cancelled = true;
    };
  }, []);

  const countFor = (status: LeadStatus) =>
    data?.counts.find((c) => c.status === status)?.count ?? 0;

  return (
    <div style={{ padding: "24px 0" }}>
      <h1 style={{ color: "#fff", fontSize: "1.75rem", marginBottom: 4, fontWeight: 600 }}>
        Dashboard
      </h1>
      <p style={{ color: "#9ca3af", marginBottom: 24, fontSize: "0.9rem" }}>
        An overview of your leads, job applications, and site content.
      </p>

      {error ? (
        <div style={{ color: "#f87171", fontSize: "0.85rem" }}>
          Couldn't load leads right now — check the /api/leads/summary route and Access policy.
        </div>
      ) : (
        <>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <span style={{ color: "#9ca3af", fontSize: "0.75rem", fontWeight: 600 }}>LEADS</span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 12,
              marginBottom: 24,
            }}
          >
            {STAT_CARDS.map(({ label, status, color }) => (
              <div
                key={status}
                style={{ border: "1px solid #27272a", borderRadius: 10, padding: 20 }}
              >
                <div style={{ color, fontSize: "2rem", fontWeight: 700 }}>{countFor(status)}</div>
                <div style={{ color: "#9ca3af", fontSize: "0.75rem", fontWeight: 600 }}>
                  {label}
                </div>
              </div>
            ))}
          </div>

          <div style={{ border: "1px solid #27272a", borderRadius: 10, overflow: "hidden" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "14px 20px",
                borderBottom: "1px solid #27272a",
              }}
            >
              <span style={{ color: "#9ca3af", fontSize: "0.75rem", fontWeight: 600 }}>
                RECENT ENQUIRIES
              </span>
              <span style={{ color: "#6b7280", fontSize: "0.75rem" }}>
                {data?.recent.length ?? 0} shown
              </span>
            </div>

            {!data?.recent.length ? (
              <div style={{ padding: 40, textAlign: "center", color: "#6b7280" }}>
                No enquiries yet.
              </div>
            ) : (
              data.recent.map((lead) => (
                <div
                  key={lead.id}
                  style={{
                    padding: "12px 20px",
                    borderBottom: "1px solid #1f1f23",
                    color: "#e5e7eb",
                    fontSize: "0.85rem",
                  }}
                >
                  <strong>
                    {lead.name || (lead.source === "whatsapp_click" ? "WhatsApp click" : "Unknown")}
                  </strong>
                  {lead.email && <span style={{ color: "#9ca3af" }}> · {lead.email}</span>}
                  <div style={{ color: "#6b7280", fontSize: "0.75rem" }}>
                    {lead.page || "—"} · {new Date(lead.created_at).toLocaleString()}
                  </div>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}
