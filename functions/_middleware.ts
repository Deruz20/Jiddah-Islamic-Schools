/**
 * Cloudflare Pages Edge Middleware — Real Server-Side Preview Protection
 *
 * Enforces HTTP Basic Auth BEFORE any HTML, CSS, or static asset is returned
 * whenever PREVIEW_BASIC_AUTH ("username:password") is set in Cloudflare Pages
 * Environment Variables, and injects X-Robots-Tag: noindex, nofollow, noarchive
 * on every response.
 *
 * For email-OTP access (recommended for school leadership), configure Cloudflare
 * Zero Trust Access on the preview domain as documented in docs/PREVIEW_ACCESS.md.
 */

interface PagesContext {
  request: Request;
  env: {
    PREVIEW_BASIC_AUTH?: string;
    PREVIEW_MODE?: string;
  };
  next: () => Promise<Response>;
}

function constantTimeEqual(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const ab = enc.encode(a);
  const bb = enc.encode(b);
  const len = Math.max(ab.length, bb.length);
  let diff = ab.length ^ bb.length;
  for (let i = 0; i < len; i++) {
    diff |= (ab[i] ?? 0) ^ (bb[i] ?? 0);
  }
  return diff === 0;
}

export async function onRequest(context: PagesContext): Promise<Response> {
  const expected = context.env.PREVIEW_BASIC_AUTH;

  if (expected && expected.includes(':')) {
    const authHeader = context.request.headers.get('Authorization') || '';
    let authorized = false;

    if (authHeader.startsWith('Basic ')) {
      try {
        const decoded = atob(authHeader.slice(6).trim());
        authorized = constantTimeEqual(decoded, expected);
      } catch {
        authorized = false;
      }
    }

    if (!authorized) {
      return new Response('Authentication required for private Jiddah Islamic Schools preview.', {
        status: 401,
        headers: {
          'WWW-Authenticate': 'Basic realm="Jiddah Islamic Schools Private Preview", charset="UTF-8"',
          'X-Robots-Tag': 'noindex, nofollow, noarchive',
          'Cache-Control': 'private, no-store',
        },
      });
    }
  }

  const response = await context.next();
  const headers = new Headers(response.headers);
  if (expected || context.env.PREVIEW_MODE === '1') {
    headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
    headers.set('Cache-Control', 'private, no-store');
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
