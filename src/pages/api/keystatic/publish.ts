// src/pages/api/keystatic/publish.ts
import type { APIRoute } from 'astro';

export const POST: APIRoute = async () => {
  const { env } = await import('cloudflare:workers');
  const res = await fetch(
    `https://api.github.com/repos/cardeliveryvideos/website-astro/actions/workflows/deploy.yml/dispatches`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.GITHUB_ACTIONS_TOKEN}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
      },
      body: JSON.stringify({ ref: 'main' }),
    }
  );
  return new Response(null, { status: res.ok ? 200 : 502 });
};