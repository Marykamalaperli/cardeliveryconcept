// src/pages/api/keystatic/publish.ts
import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request }) => {
  const { env } = await import('cloudflare:workers');
  let branch = 'main';
  try {
    const body = await request.json();
    if (body?.branch) branch = body.branch;
  } catch {}

  const nonce = crypto.randomUUID();

  const res = await fetch(
    `https://api.github.com/repos/cardeliveryvideos/website-astro/actions/workflows/deploy.yml/dispatches`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.GITHUB_ACTIONS_TOKEN}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'cardeliveryvideos-keystatic-publish',
      },
      body: JSON.stringify({ ref: branch, inputs: { nonce } }),
    }
  );

  if (!res.ok) {
    return new Response(null, { status: 502 });
  }

  return new Response(JSON.stringify({ branch, nonce }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};