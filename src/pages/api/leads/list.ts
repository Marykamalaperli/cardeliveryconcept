// src/pages/api/leads/list.ts
// Admin-only — same Cloudflare Access policy as the other /api/leads/* admin routes.
import type { APIRoute } from "astro";
import type { LeadRecord } from "../../../lib/leads-types";

export const GET: APIRoute = async ({ locals }) => {
  const { env } = await import("cloudflare:workers");

  const rows = await env.LEADS_DB.prepare(
    `SELECT id, source, name, email, phone, message, page, status, created_at
     FROM leads ORDER BY created_at DESC LIMIT 500`
  ).all();

  return new Response(JSON.stringify({ leads: (rows.results ?? []) as LeadRecord[] }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
};
