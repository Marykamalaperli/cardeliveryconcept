// src/pages/api/keystatic/publish-status.ts
import type { APIRoute } from 'astro';

export const GET: APIRoute = async ({ url }) => {
  const { env } = await import('cloudflare:workers');
  const branch = url.searchParams.get('branch') ?? 'main';
  const nonce = url.searchParams.get('nonce');

  if (!nonce) {
    return new Response(JSON.stringify({ error: 'missing nonce' }), { status: 400 });
  }

  const res = await fetch(
    `https://api.github.com/repos/cardeliveryvideos/website-astro/actions/workflows/deploy.yml/runs?branch=${encodeURIComponent(branch)}&event=workflow_dispatch&per_page=10`,
    {
      headers: {
        Authorization: `Bearer ${env.GITHUB_ACTIONS_TOKEN}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'cardeliveryvideos-keystatic-publish',
      },
    }
  );

  if (!res.ok) {
    return new Response(JSON.stringify({ status: 'error' }), { status: 502 });
  }

  const data: any = await res.json();
  const run = (data.workflow_runs || []).find((r: any) => r.name?.includes(nonce));

  if (!run) {
    // Run not visible in the API yet — GitHub takes a few seconds to register it after dispatch.
    return new Response(JSON.stringify({ status: 'not_found' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return new Response(
    JSON.stringify({
      status: run.status,         // "queued" | "in_progress" | "completed"
      conclusion: run.conclusion, // "success" | "failure" | "cancelled" | null (null until completed)
      html_url: run.html_url,
    }),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  );
};