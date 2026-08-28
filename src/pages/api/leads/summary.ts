// src/pages/api/leads/summary.ts
// Admin-only — put this route (and /keystatic/*) behind Cloudflare Access.
// No in-app auth check here on purpose: Access blocks unauthenticated
// requests at the edge before they ever reach this Worker.
import type { APIRoute } from "astro";
import type { Env, LeadsSummaryResponse } from "../../../lib/leads-types";

export const GET: APIRoute = async ({ locals }) => {
  // const env = (locals as { runtime: { env: Env } }).runtime.env;
  const { env } = await import('cloudflare:workers');

  const counts = await env.LEADS_DB.prepare(
    `SELECT status, COUNT(*) as count FROM leads GROUP BY status`
  ).all();

  const recent = await env.LEADS_DB.prepare(
    `SELECT id, source, name, email, phone, message, page, status, created_at
     FROM leads ORDER BY created_at DESC LIMIT 10`
  ).all();

  const payload: LeadsSummaryResponse = {
    counts: (counts.results ?? []) as LeadsSummaryResponse["counts"],
    recent: (recent.results ?? []) as LeadsSummaryResponse["recent"],
  };

  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
};
