// src/lib/leads-types.ts
// Shared between the API routes (server) and the dashboard panel (client)
// so the two never drift apart on field names.

export type LeadStatus = "new" | "contacted" | "qualified" | "closed";
export type LeadSource = "contact_form" | "whatsapp_click";

export interface LeadRecord {
  id: number;
  source: LeadSource;
  name: string;
  email: string;
  phone: string;
  message: string;
  page: string;
  status: LeadStatus;
  created_at: number;
}

export interface LeadStatusCount {
  status: LeadStatus;
  count: number;
}

export interface LeadsSummaryResponse {
  counts: LeadStatusCount[];
  recent: LeadRecord[];
}

export interface Env {
  LEADS_DB: D1Database;
}
