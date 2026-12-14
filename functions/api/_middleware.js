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
      'Vary': 'Sec-Fetch-Site',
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

  const res = await next();
  const headers = new Headers(res.headers);
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Cross-Origin-Resource-Policy', 'same-origin');
  headers.set('Vary', 'Sec-Fetch-Site');

  return new Response(res.body, {
    status: res.status,
    statusText: res.statusText,
    headers,
  });
}
