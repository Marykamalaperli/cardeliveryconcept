// src/components/keystatic/LeadsAdminApp.tsx
import React, { useCallback, useEffect, useMemo, useState } from "react";
import type { LeadRecord, LeadStatus } from "../../lib/leads-types";

type Tab = "all" | LeadStatus;

const TABS: { key: Tab; label: string }[] = [
  { key: "all", label: "ALL" },
  { key: "new", label: "NEW" },
  { key: "contacted", label: "CONTACTED" },
  { key: "qualified", label: "QUALIFIED" },
  { key: "closed", label: "CLOSED" },
];

const STAT_COLORS: Record<LeadStatus, string> = {
  new: "#60a5fa",
  contacted: "#facc15",
  qualified: "#34d399",
  closed: "#9ca3af",
};

const SOURCE_LABEL: Record<LeadRecord["source"], string> = {
  contact_form: "Contact form",
  whatsapp_click: "WhatsApp click",
};

const STATUS_OPTIONS: LeadStatus[] = ["new", "contacted", "qualified", "closed"];

function toCsv(rows: LeadRecord[]): string {
  const header = ["id", "source", "name", "email", "phone", "message", "page", "status", "created_at"];
  const lines = rows.map((r) =>
    header
      .map((key) => {
        const value = String((r as any)[key] ?? "");
        return `"${value.replace(/"/g, '""')}"`;
      })
      .join(",")
  );
  return [header.join(","), ...lines].join("\n");
}

export function LeadsAdminApp() {
  const [leads, setLeads] = useState<LeadRecord[] | null>(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<Tab>("all");
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  const load = useCallback(() => {
    setLoading(true);
    fetch("/api/leads/list")
      .then((r) => {
        if (!r.ok) throw new Error("failed");
        return r.json();
      })
      .then((json) => {
        setLeads(json.leads);
        setError(false);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const counts = useMemo(() => {
    const base: Record<LeadStatus, number> = { new: 0, contacted: 0, qualified: 0, closed: 0 };
    for (const lead of leads ?? []) base[lead.status]++;
    return base;
  }, [leads]);

  const filtered = useMemo(() => {
    let rows = leads ?? [];
    if (tab !== "all") rows = rows.filter((l) => l.status === tab);
    const q = query.trim().toLowerCase();
    if (q) {
      rows = rows.filter((l) =>
        [l.name, l.email, l.phone, l.page].some((f) => f?.toLowerCase().includes(q))
      );
    }
    return rows;
  }, [leads, tab, query]);

  const handleStatusChange = async (id: number, status: LeadStatus) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("update failed");
      setLeads((prev) => prev?.map((l) => (l.id === id ? { ...l, status } : l)) ?? prev);
    } catch {
      // leave as-is; dropdown reverts to the stored value on next render
    } finally {
      setUpdatingId(null);
    }
  };

  const handleExport = () => {
    const blob = new Blob([toCsv(filtered)], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0a0a",
        color: "#e5e7eb",
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "32px 40px",
        boxSizing: "border-box",
      }}
    >
      <a
        href="/keystatic"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          color: "#9ca3af",
          fontSize: "0.8rem",
          textDecoration: "none",
          marginBottom: 16,
        }}
      >
        ← Back to Dashboard
      </a>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 600, margin: 0 }}>Leads</h1>
          <p style={{ color: "#9ca3af", margin: "4px 0 0", fontSize: "0.9rem" }}>
            {leads?.length ?? 0} total enquiries
          </p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={handleExport} style={secondaryBtn}>
            ↓ Export CSV
          </button>
          <button onClick={load} style={secondaryBtn}>
            {loading ? "…" : "↻ Refresh"}
          </button>
        </div>
      </div>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by name, email, phone or page..."
        style={{
          width: "100%",
          boxSizing: "border-box",
          padding: "12px 16px",
          borderRadius: 8,
          border: "1px solid #27272a",
          background: "#111112",
          color: "#e5e7eb",
          fontSize: "0.9rem",
          marginBottom: 20,
        }}
      />

      {error ? (
        <div style={{ color: "#f87171" }}>
          Couldn't load leads — check /api/leads/list and the Access policy on /admin/*.
        </div>
      ) : (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 20 }}>
            {STATUS_OPTIONS.map((status) => (
              <div key={status} style={{ border: "1px solid #27272a", borderRadius: 10, padding: 20 }}>
                <div style={{ color: STAT_COLORS[status], fontSize: "2rem", fontWeight: 700 }}>
                  {counts[status]}
                </div>
                <div style={{ color: "#9ca3af", fontSize: "0.75rem", fontWeight: 600 }}>
                  {status.toUpperCase()}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
            {TABS.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                style={{
                  padding: "6px 14px",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  borderRadius: 6,
                  border: tab === key ? "1px solid #e5e7eb" : "1px solid transparent",
                  background: "transparent",
                  color: tab === key ? "#e5e7eb" : "#9ca3af",
                  cursor: "pointer",
                }}
              >
                {label}
              </button>
            ))}
          </div>

          <div style={{ border: "1px solid #27272a", borderRadius: 10, overflow: "hidden" }}>
            {filtered.length === 0 ? (
              <div style={{ padding: 60, textAlign: "center", color: "#6b7280" }}>
                <div style={{ fontWeight: 600, marginBottom: 4 }}>NO LEADS FOUND</div>
                <div style={{ fontSize: "0.85rem" }}>Try adjusting your search or status filter.</div>
              </div>
            ) : (
              filtered.map((lead) => {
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
                        padding: "14px 20px",
                        color: "#e5e7eb",
                        fontSize: "0.9rem",
                        cursor: "pointer",
                        boxSizing: "border-box",
                      }}
                    >
                      <strong>{lead.name || SOURCE_LABEL[lead.source]}</strong>
                      {lead.email && <span style={{ color: "#9ca3af" }}> · {lead.email}</span>}
                      <div style={{ color: "#6b7280", fontSize: "0.75rem", marginTop: 2 }}>
                        {SOURCE_LABEL[lead.source]} · {lead.page || "—"} ·{" "}
                        {new Date(lead.created_at).toLocaleString()}
                      </div>
                    </button>

                    {isOpen && (
                      <div style={{ padding: "0 20px 16px", display: "grid", gap: 8 }}>
                        {lead.phone && <div style={{ fontSize: "0.85rem" }}>Phone: {lead.phone}</div>}
                        {lead.message && <div style={{ fontSize: "0.85rem" }}>Message: {lead.message}</div>}
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <label style={{ color: "#9ca3af", fontSize: "0.8rem" }}>Status:</label>
                          <select
                            value={lead.status}
                            disabled={updatingId === lead.id}
                            onChange={(e) => handleStatusChange(lead.id, e.target.value as LeadStatus)}
                            style={{
                              background: "#18181b",
                              color: "#e5e7eb",
                              border: "1px solid #3f3f46",
                              borderRadius: 6,
                              padding: "5px 10px",
                              fontSize: "0.82rem",
                            }}
                          >
                            {STATUS_OPTIONS.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                          {updatingId === lead.id && (
                            <span style={{ color: "#6b7280", fontSize: "0.75rem" }}>Saving…</span>
                          )}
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

const secondaryBtn: React.CSSProperties = {
  padding: "8px 14px",
  fontSize: "0.8rem",
  fontWeight: 600,
  color: "#e5e7eb",
  background: "#18181b",
  border: "1px solid #3f3f46",
  borderRadius: 6,
  cursor: "pointer",
};
