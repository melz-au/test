import { useEffect } from 'react'

/**
 * Sets the browser tab title and meta description while the page is shown. Search engines get the
 * same values from the server (see worker/seo.ts), so keep them in step with src/lib/seo.ts.
 * Does nothing while `title` is undefined (e.g. a post that doesn't exist, where NotFound sets it).
 */
export default function usePageMeta(title: string | undefined, description?: string) {
  useEffect(() => {
    if (!title) return
    document.title = title
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
}
