// src/pages/api/leads/[id].ts
// Admin-only — same Cloudflare Access policy as /api/leads/summary.
import type { APIRoute } from "astro";
import type { Env, LeadStatus } from "../../../lib/leads-types";

const VALID_STATUSES: LeadStatus[] = ["new", "contacted", "qualified", "closed"];

export const PATCH: APIRoute = async ({ params, request, locals }) => {
  const env = (locals as { runtime: { env: Env } }).runtime.env;
  const id = Number(params.id);

  if (!Number.isInteger(id)) {
    return new Response(JSON.stringify({ ok: false, error: "invalid id" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const body = await request.json().catch(() => null);
  const status = body?.status as LeadStatus | undefined;

  if (!status || !VALID_STATUSES.includes(status)) {
    return new Response(JSON.stringify({ ok: false, error: "invalid status" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  await env.LEADS_DB.prepare(`UPDATE leads SET status = ? WHERE id = ?`).bind(status, id).run();

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
};
