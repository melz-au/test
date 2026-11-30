import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { createPost, PostError } from './scripts/blog-files.ts'
import { parsePost } from './src/lib/post-format.ts'
import { collectSeoPages, type SeoData } from './src/lib/seo.ts'
import { renamedWorkSlugs, type WorkPost } from './src/lib/work-format.ts'

/**
 * Dev-only endpoint behind the /blog/new editor: POST /__blog/posts writes a Markdown file
 * into src/content/blog. It does not exist in production builds.
 */
function blogWriter(): Plugin {
  return {
    name: 'blog-writer',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__blog/posts', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.end()
          return
        }
        let raw = ''
        req.on('data', (chunk) => (raw += chunk))
        req.on('end', () => {
          res.setHeader('Content-Type', 'application/json')
          try {
            const slug = createPost(JSON.parse(raw))
            res.statusCode = 201
            res.end(JSON.stringify({ slug }))
          } catch (e) {
            res.statusCode = e instanceof PostError ? e.status : 500
            res.end(JSON.stringify({ error: e instanceof Error ? e.message : String(e) }))
          }
        })
      })
    },
  }
}

/**
 * Build-only: writes dist/seo-pages.json, the list of public pages with their titles and
 * descriptions. The Worker uses it for per-page <title>/meta tags and /sitemap.xml.
 */
function seoPages(): Plugin {
  return {
    name: 'seo-pages',
    apply: 'build',
    generateBundle() {
      const blogDir = path.resolve(import.meta.dirname, 'src/content/blog')
      const posts = readdirSync(blogDir)
        .filter((f) => f.endsWith('.md'))
        .map((f) => parsePost(f.replace(/\.md$/, ''), readFileSync(path.join(blogDir, f), 'utf8')))
      const work = JSON.parse(readFileSync(path.resolve(import.meta.dirname, 'src/data/work.json'), 'utf8')) as WorkPost[]
      const data: SeoData = {
        pages: collectSeoPages(posts, work),
        redirects: Object.fromEntries(
          Object.entries(renamedWorkSlugs).map(([from, to]) => [`/work-posts/${from}`, `/work-posts/${to}`]),
        ),
      }
      this.emitFile({ type: 'asset', fileName: 'seo-pages.json', source: JSON.stringify(data) })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), blogWriter(), seoPages()],
})
