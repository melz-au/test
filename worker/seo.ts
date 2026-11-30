// Search-engine support for the Worker: per-page <title>/meta tags, /sitemap.xml and the
// Sitemap line in /robots.txt. Page data comes from dist/seo-pages.json (written by the build).

import { NOT_FOUND_TITLE, type SeoData, type SeoPage } from '../src/lib/seo'

type SeoEnv = { ASSETS: Fetcher; SITE_URL?: string }

const EMPTY: SeoData = { pages: [], redirects: {} }
let cached: Promise<{ byPath: Map<string, SeoPage>; data: SeoData }> | undefined

function loadSeo(request: Request, env: SeoEnv) {
  cached ??= env.ASSETS.fetch(new Request(new URL('/seo-pages.json', request.url)))
    .then((r) => (r.ok ? (r.json() as Promise<SeoData>) : EMPTY))
    .catch(() => EMPTY)
    .then((data) => ({ data, byPath: new Map(data.pages.map((p) => [p.path, p])) }))
  return cached
}

function siteOrigin(request: Request, env: SeoEnv) {
  return (env.SITE_URL || new URL(request.url).origin).replace(/\/+$/, '')
}

const escapeXml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]!)

// Paths that may be real pages, as opposed to unknown posts / case studies.
const DETAIL_PATH = /^\/(blog|work-posts)\/[^/]+$/

/** Serves the SPA's index.html with the page's own title, description and canonical link. */
export async function pageResponse(request: Request, env: SeoEnv): Promise<Response> {
  const res = await env.ASSETS.fetch(request)
  if (!res.ok || !(res.headers.get('Content-Type') ?? '').includes('text/html')) return res

  const url = new URL(request.url)
  const path = url.pathname.replace(/\/+$/, '') || '/'
  const { byPath, data } = await loadSeo(request, env)

  const redirect = data.redirects[path]
  if (redirect) return Response.redirect(new URL(redirect + url.search, url).toString(), 301)

  const page = byPath.get(path)
  const origin = siteOrigin(request, env)
  // An unknown post or case study: the app shows "Page not found", so say so to crawlers too.
  const missing = !page && DETAIL_PATH.test(path)
  if (!page && !missing) return res

  const headers = new Headers(res.headers)
  headers.delete('Content-Length')
  const init = { status: missing ? 404 : res.status, headers }

  if (!page) {
    return new HTMLRewriter()
      .on('title', { element: (el) => void el.setInnerContent(NOT_FOUND_TITLE) })
      .on('head', { element: (el) => void el.append('<meta name="robots" content="noindex" />', { html: true }) })
      .transform(new Response(res.body, init))
  }

  const pageUrl = origin + (page.path === '/' ? '/' : page.path)
  const extra = [
    `<link rel="canonical" href="${escapeXml(pageUrl)}" />`,
    `<meta property="og:url" content="${escapeXml(pageUrl)}" />`,
    `<meta property="og:site_name" content="Flytype" />`,
    `<meta name="twitter:card" content="${page.image ? 'summary_large_image' : 'summary'}" />`,
    page.image ? `<meta property="og:image" content="${escapeXml(new URL(page.image, origin + '/').toString())}" />` : '',
  ].join('')

  return new HTMLRewriter()
    .on('title', { element: (el) => void el.setInnerContent(page.title) })
    .on('meta[name="description"]', { element: (el) => void el.setAttribute('content', page.description) })
    .on('meta[property="og:title"]', { element: (el) => void el.setAttribute('content', page.title) })
    .on('meta[property="og:description"]', { element: (el) => void el.setAttribute('content', page.description) })
    .on('meta[property="og:type"]', { element: (el) => void el.setAttribute('content', page.type) })
    .on('head', { element: (el) => void el.append(extra, { html: true }) })
    .transform(new Response(res.body, init))
}

export async function sitemapXml(request: Request, env: SeoEnv): Promise<Response> {
  const origin = siteOrigin(request, env)
  const { data } = await loadSeo(request, env)
  const urls = data.pages
    .map((p) => {
      const loc = `<loc>${escapeXml(origin + (p.path === '/' ? '/' : p.path))}</loc>`
      return `  <url>${loc}${p.lastmod ? `<lastmod>${escapeXml(p.lastmod)}</lastmod>` : ''}</url>`
    })
    .join('\n')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  return new Response(request.method === 'HEAD' ? null : xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  })
}

/** public/robots.txt plus a Sitemap line, which must be a full URL. */
export async function robotsTxt(request: Request, env: SeoEnv): Promise<Response> {
  const res = await env.ASSETS.fetch(request)
  const base = res.ok ? (await res.text()).trimEnd() + '\n\n' : 'User-agent: *\nAllow: /\n\n'
  const body = `${base}Sitemap: ${siteOrigin(request, env)}/sitemap.xml\n`
  return new Response(request.method === 'HEAD' ? null : body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  })
}
