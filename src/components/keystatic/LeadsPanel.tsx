// src/components/keystatic/LeadsPanel.tsx
import React, { useCallback, useEffect, useState } from "react";
import type { LeadRecord, LeadsSummaryResponse, LeadStatus } from "../../lib/leads-types";

const STAT_CARDS: { label: string; status: LeadStatus; color: string }[] = [
  { label: "NEW", status: "new", color: "#60a5fa" },
  { label: "CONTACTED", status: "contacted", color: "#facc15" },
  { label: "QUALIFIED", status: "qualified", color: "#34d399" },
  { label: "CLOSED", status: "closed", color: "#9ca3af" },
];

const STATUS_OPTIONS: LeadStatus[] = ["new", "contacted", "qualified", "closed"];

const SOURCE_LABEL: Record<LeadRecord["source"], string> = {
  contact_form: "Contact form",
  whatsapp_click: "WhatsApp click",
};

export function LeadsPanel() {
  const [data, setData] = useState<LeadsSummaryResponse | null>(null);
  const [error, setError] = useState(false);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  const load = useCallback(() => {
    fetch("/api/leads/summary")
      .then((r) => {
        if (!r.ok) throw new Error("failed");
        return r.json();
      })
      .then((json) => setData(json))
      .catch(() => setError(true));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const countFor = (status: LeadStatus) =>
    data?.counts.find((c) => c.status === status)?.count ?? 0;

  const handleStatusChange = async (id: number, status: LeadStatus) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("update failed");
      load(); // refetch so counts and the list both reflect the new status
    } catch {
      // leave the row as-is; the dropdown will just show the unchanged value on next render
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div style={{ padding: "16px 0 24px" }}>
      {error ? (
        <div style={{ color: "#f87171", fontSize: "0.85rem" }}>
          Couldn't load leads right now — check the /api/leads/summary route and Access policy.
        </div>
      ) : (
        <>
          <div style={{ marginBottom: 8 }}>
            <span style={{ color: "#9ca3af", fontSize: "0.75rem", fontWeight: 600 }}>LEADS</span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 12,
              marginBottom: 20,
            }}
          >
            {STAT_CARDS.map(({ label, status, color }) => (
              <div
                key={status}
                style={{ border: "1px solid #27272a", borderRadius: 10, padding: 16 }}
              >
                <div style={{ color, fontSize: "1.75rem", fontWeight: 700 }}>{countFor(status)}</div>
                <div style={{ color: "#9ca3af", fontSize: "0.7rem", fontWeight: 600 }}>{label}</div>
              </div>
            ))}
          </div>

          <div style={{ border: "1px solid #27272a", borderRadius: 10, overflow: "hidden" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "12px 18px",
                borderBottom: "1px solid #27272a",
              }}
            >
              <span style={{ color: "#9ca3af", fontSize: "0.7rem", fontWeight: 600 }}>
                RECENT ENQUIRIES
              </span>
              <span style={{ color: "#6b7280", fontSize: "0.7rem" }}>
                {data?.recent.length ?? 0} shown
              </span>
            </div>

            {!data?.recent.length ? (
              <div style={{ padding: 32, textAlign: "center", color: "#6b7280", fontSize: "0.85rem" }}>
                No enquiries yet.
              </div>
            ) : (
              data.recent.map((lead) => {
                const isOpen = expandedId === lead.id;
                return (
                  <div key={lead.id} style={{ borderBottom: "1px solid #1f1f23" }}>
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : lead.id)}
                      style={{
                        all: "unset",
                        display: "block",
                        width: "100%",
                        padding: "10px 18px",
                        color: "#e5e7eb",
                        fontSize: "0.85rem",
                        cursor: "pointer",
                        boxSizing: "border-box",
                      }}
                    >
                      <strong>{lead.name || SOURCE_LABEL[lead.source]}</strong>
                      {lead.email && <span style={{ color: "#9ca3af" }}> · {lead.email}</span>}
                      <div style={{ color: "#6b7280", fontSize: "0.72rem" }}>
                        {SOURCE_LABEL[lead.source]} · {lead.page || "—"} ·{" "}
                        {new Date(lead.created_at).toLocaleString()}
                      </div>
                    </button>

                    {isOpen && (
                      <div
                        style={{
                          padding: "0 18px 14px",
                          color: "#d1d5db",
                          fontSize: "0.8rem",
                          display: "grid",
                          gap: 6,
                        }}
                      >
                        {lead.phone && <div>Phone: {lead.phone}</div>}
                        {lead.message && <div>Message: {lead.message}</div>}

                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
                          <label style={{ color: "#9ca3af", fontSize: "0.72rem" }}>Status:</label>
                          <select
                            value={lead.status}
                            disabled={updatingId === lead.id}
                            onChange={(e) => handleStatusChange(lead.id, e.target.value as LeadStatus)}
                            style={{
                              background: "#18181b",
                              color: "#e5e7eb",
                              border: "1px solid #3f3f46",
                              borderRadius: 6,
                              padding: "4px 8px",
                              fontSize: "0.78rem",
                            }}
                          >
                            {STATUS_OPTIONS.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </>
      )}
    </div>
  );
}
