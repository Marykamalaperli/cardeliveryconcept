// src/pages/api/keystatic/[...params].ts //
import type { APIRoute } from 'astro';
import { makeGenericAPIRouteHandler } from '@keystatic/core/api/generic';
import keystaticConfig from '../../../../keystatic.config';

async function getSecrets() {
  try {
    const { env } = await import('cloudflare:workers');
    return {
      clientSecret: env.KEYSTATIC_GITHUB_CLIENT_SECRET as string | undefined,
      secret: env.KEYSTATIC_SECRET as string | undefined,
    };
  } catch {
    // Not running under workerd (e.g. some local tooling) — fall through, handler will report what's missing.
    return { clientSecret: undefined, secret: undefined };
  }
}

export const ALL: APIRoute = async ({ request }) => {
  const { clientSecret, secret } = await getSecrets();
  const handler = makeGenericAPIRouteHandler({
    config: keystaticConfig,
    clientId: import.meta.env.PUBLIC_KEYSTATIC_GITHUB_CLIENT_ID,
    clientSecret,
    secret,
  });
  const result = await handler(request);
  return new Response(result.body, {
    status: result.status,
    headers: result.headers as HeadersInit,
  });
};