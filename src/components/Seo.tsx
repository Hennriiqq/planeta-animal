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

export default function Seo({ title, description }: { title?: string; description: string }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${brand.fullName}` : brand.fullName
    document.title = fullTitle
    upsertMeta('name', 'description', description)
    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:image', new URL(brand.shareImage, window.location.origin).href)
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', new URL(brand.shareImage, window.location.origin).href)
  }, [title, description])
  return null
}
