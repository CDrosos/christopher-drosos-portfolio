/// <reference types="@cloudflare/workers-types" />

const PING_PATHS = new Set(['/ping', '/ping/']);
const SITE_ORIGIN = 'https://christopher-drosos-portfolio.exoskeletor.workers.dev';

export default {
  async fetch(request, env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/robots.txt') {
      return textResponse(robotsBody(), 'text/plain; charset=utf-8');
    }

    if (url.pathname === '/sitemap.xml') {
      return textResponse(sitemapBody(), 'application/xml; charset=utf-8');
    }

    if (PING_PATHS.has(url.pathname)) {
      return proxyKeepalive(request, env, url);
    }

    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;

function textResponse(body: string, contentType: string): Response {
  return new Response(body, {
    status: 200,
    headers: {
      'cache-control': 'public, max-age=86400',
      'content-type': contentType,
      'x-content-type-options': 'nosniff',
    },
  });
}

function robotsBody(): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`;
}

function sitemapBody(): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_ORIGIN}/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
}

async function proxyKeepalive(request: Request, env: Env, url: URL): Promise<Response> {
  const upstream = new URL(env.KEEPALIVE_URL);
  upstream.search = url.search;

  console.log(JSON.stringify({
    message: 'keepalive proxy',
    method: request.method,
    pathname: url.pathname,
  }));

  const headers = new Headers(request.headers);
  headers.delete('host');

  const init: RequestInit = {
    method: request.method,
    headers,
    redirect: 'follow',
  };

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    init.body = request.body;
  }

  try {
    return await fetch(new Request(upstream, init));
  } catch (error) {
    console.error(JSON.stringify({
      message: 'keepalive proxy failed',
      error: error instanceof Error ? error.message : String(error),
    }));

    return new Response('Keep-alive proxy failed', {
      status: 502,
      headers: {
        'cache-control': 'no-store',
        'content-type': 'text/plain; charset=utf-8',
      },
    });
  }
}
