// Page titles and descriptions for search engines, shared by the site, the build (vite.config.ts)
// and the Cloudflare Worker. No imports and only erasable TypeScript, so all three can load it.
//
// At build time every public page is written to dist/seo-pages.json. The Worker uses that file to
// put each page's own title, description and canonical link into the HTML before it is sent (so
// search engines see them without running JavaScript), and to serve /sitemap.xml.

export const SITE_NAME = 'Flytype'
export const HOME_TITLE = 'Flytype - Human Centred. Outcome driven. Product Design'
export const DEFAULT_DESCRIPTION = 'Product Design (B2B Saas), UX, UI, Service Design & Customer Experience.'

export const pageTitle = (title: string) => `${title} · ${SITE_NAME}`

export type SeoPage = {
  /** URL path without a trailing slash, e.g. /blog/my-post. */
  path: string
  title: string
  description: string
  /** og:type */
  type: 'website' | 'article'
  /** YYYY-MM-DD, for the sitemap. */
  lastmod?: string
  /** Site-relative image path for link previews. */
  image?: string
}

export type SeoData = {
  pages: SeoPage[]
  /** Old path → new path; the Worker answers these with a permanent redirect. */
  redirects: Record<string, string>
}

/** Pages that aren't generated from posts or case studies. */
export const STATIC_PAGES: SeoPage[] = [
  { path: '/', title: HOME_TITLE, description: DEFAULT_DESCRIPTION, type: 'website' },
  {
    path: '/about',
    title: pageTitle('About'),
    description:
      'A Data & AI leader in Adelaide, South Australia, who advocates for human-centred design and partners with executives to deliver multiyear programs of work.',
    type: 'website',
  },
  {
    path: '/blog',
    title: pageTitle('Blog'),
    description: 'Writing on product design, UX, change management, data and AI.',
    type: 'website',
  },
  {
    path: '/data-map',
    title: pageTitle('Data in motion'),
    description:
      'How data travels through a modern data and AI platform, from the signals it starts as to the dashboards, models and decisions it powers.',
    type: 'website',
  },
]

export const NOT_FOUND_TITLE = pageTitle('Page not found')

/** Plain-text summary of Markdown, cut at a word boundary. */
export function excerpt(markdown: string, max = 160): string {
  const text = markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '') // images
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // links → their text
    .replace(/<[^>]+>/g, '')
    .replace(/[#>*_`~|]+/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  if (text.length <= max) return text
  const cut = text.slice(0, max - 1)
  return `${cut.slice(0, cut.lastIndexOf(' ') > max / 2 ? cut.lastIndexOf(' ') : cut.length).replace(/[\s,.;:]+$/, '')}…`
}

type PostLike = { slug: string; title: string; date: string; summary: string; body: string; cover?: string; draft: boolean }
type WorkLike = {
  slug: string
  title: string
  headline: string
  summary: string
  intro: string
  draft?: boolean
  heroImage: { src: string } | null
  cardImage: { src: string } | null
}

export const postSeo = (p: PostLike): SeoPage => ({
  path: `/blog/${p.slug}`,
  title: pageTitle(p.title),
  description: p.summary.trim() || excerpt(p.body) || DEFAULT_DESCRIPTION,
  type: 'article',
  lastmod: p.date,
  image: p.cover || undefined,
})

export const workSeo = (w: WorkLike): SeoPage => ({
  path: `/work-posts/${w.slug}`,
  title: pageTitle(w.title),
  description: excerpt(w.summary || w.intro) || w.headline || DEFAULT_DESCRIPTION,
  type: 'article',
  image: w.heroImage?.src || w.cardImage?.src || undefined,
})

export const staticPage = (path: string) => STATIC_PAGES.find((p) => p.path === path)!

/** Every public page, for the sitemap and the Worker. Drafts and hidden case studies are left out. */
export function collectSeoPages(posts: PostLike[], work: WorkLike[]): SeoPage[] {
  const published = posts.filter((p) => !p.draft)
  const latestPost = published.reduce((d, p) => (p.date > d ? p.date : d), '')
  return [
    ...STATIC_PAGES.map((p) => (p.path === '/blog' && latestPost ? { ...p, lastmod: latestPost } : p)),
    ...published.map(postSeo),
    ...work.filter((w) => !w.draft).map(workSeo),
  ]
}
