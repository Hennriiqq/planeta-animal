import { useEffect } from 'react'
import { brand } from '../data/site'

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let meta = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!meta) {
    meta = document.createElement('meta')
    meta.setAttribute(attr, key)
    document.head.appendChild(meta)
  }
  meta.content = content
}

function upsertLink(rel: string, href: string) {
  let link = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!link) {
    link = document.createElement('link')
    link.rel = rel
    document.head.appendChild(link)
  }
  link.href = href
}

interface SeoProps {
  title?: string
  description: string
  /** Páginas que não devem aparecer nos buscadores (ex.: 404). */
  noindex?: boolean
}

export default function Seo({ title, description, noindex = false }: SeoProps) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${brand.fullName}` : brand.fullName
    const url = `${window.location.origin}${window.location.pathname}`
    const image = new URL(brand.shareImage, window.location.origin).href

    document.title = fullTitle
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:image', image)
    upsertMeta('property', 'og:url', url)
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', image)
    upsertLink('canonical', url)
  }, [title, description, noindex])

  return null
}
