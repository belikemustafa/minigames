// Cloudflare Pages Functions Security Middleware for /api/*
// Enforces GET-only access, Fetch Metadata same-origin isolation, and security response headers.

function errorJson(message, status, extraHeaders = {}) {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Cross-Origin-Resource-Policy': 'same-origin',
      'Vary': 'Sec-Fetch-Site, Origin',
      ...extraHeaders,
    },
  });
}

export async function onRequest(context) {
  const { request, next } = context;

  if (request.method !== 'GET') {
    return errorJson('Method not allowed', 405, { Allow: 'GET' });
  }

  // Block cross-site hotlinking of server-side TMDB / external API proxies
  const fetchSite = request.headers.get('Sec-Fetch-Site');
  if (fetchSite && fetchSite !== 'same-origin' && fetchSite !== 'none') {
    return errorJson('Forbidden', 403);
  }

  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) {
    return errorJson('Forbidden', 403);
  }

  const res = await next();
  const headers = new Headers(res.headers);
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Cross-Origin-Resource-Policy', 'same-origin');
  if (res.status >= 400) {
    headers.set('Cache-Control', 'no-store');
  }
  const existingVary = (headers.get('Vary') || '')
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean);
  const varyLower = new Set(existingVary.map((v) => v.toLowerCase()));
  for (const token of ['Sec-Fetch-Site', 'Origin']) {
    if (!varyLower.has(token.toLowerCase())) {
      existingVary.push(token);
      varyLower.add(token.toLowerCase());
    }
  }
  headers.set('Vary', existingVary.join(', '));

  return new Response(res.body, {
    status: res.status,
    statusText: res.statusText,
    headers,
  });
}
