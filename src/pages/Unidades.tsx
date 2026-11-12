import { useRef, useState } from 'react'
import Seo from '../components/Seo'
import { Container, PageHero, Reveal } from '../components/ui'
import { UnitCard } from '../components/cards'
import { units } from '../data/site'
import { mapsEmbed } from '../lib/links'

export default function Unidades() {
  const [selected, setSelected] = useState(units[0].slug)
  const mapRef = useRef<HTMLDivElement>(null)
  const current = units.find((u) => u.slug === selected) ?? units[0]

  const showOnMap = (slug: string) => {
    setSelected(slug)
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // Espera o iframe trocar de endereço antes de rolar até o mapa.
    requestAnimationFrame(() => {
      mapRef.current?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
    })
  }

  return (
    <>
      <Seo title="Nossas unidades" description="Endereços das cinco unidades da Planeta Animal em Fortaleza e Caucaia, com mapa e WhatsApp." />
      <PageHero eyebrow="Unidades" title="Encontre a loja mais perto de você" text="Cinco endereços em Fortaleza e Caucaia." />
      <Container className="pt-8 sm:pt-12">
        <p className="mb-5 text-center text-sm font-bold text-ink/60" aria-live="polite">
          Mostrando: {current.name} · {current.address}
        </p>

        <div ref={mapRef} className="scroll-mt-24 overflow-hidden rounded-[1.5rem] shadow-xl ring-1 ring-brand-100 sm:rounded-[2rem]">
          <iframe
            key={current.slug}
            title={`Mapa da unidade ${current.name}`}
            src={mapsEmbed(current)}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-72 w-full border-0 sm:h-[26rem]"
          />
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {units.map((u, i) => (
            <Reveal key={u.slug} delay={i * 60} className="h-full">
              <UnitCard unit={u} active={u.slug === selected} onSelect={() => showOnMap(u.slug)} />
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  )
}
