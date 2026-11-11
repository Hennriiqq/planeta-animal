import { useState } from 'react'
import Seo from '../components/Seo'
import { Container, PageHero, Reveal } from '../components/ui'
import { UnitCard } from '../components/cards'
import { units } from '../data/site'
import { mapsEmbed } from '../lib/links'

export default function Unidades() {
  const [selected, setSelected] = useState(units[0].slug)
  const current = units.find((u) => u.slug === selected) ?? units[0]
  return (
    <>
      <Seo title="Nossas unidades" description="Endereços das cinco unidades da Planeta Animal em Fortaleza e Caucaia, com mapa e WhatsApp." />
      <PageHero eyebrow="Unidades" title="Encontre a loja mais perto de você" text="Cinco endereços em Fortaleza e Caucaia." />
      <Container className="pt-12">

<p className="text-center text-sm font-bold text-ink/60 mb-5">Mostrando: {current.name} · {current.address}</p>

        <div className="overflow-hidden rounded-[2rem] shadow-xl ring-1 ring-brand-100">
          <iframe key={current.slug} title={`Mapa da unidade ${current.name}`} src={mapsEmbed(current)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full border-0 sm:h-[26rem]" />
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {units.map((u, i) => (
            <Reveal key={u.slug} delay={i * 60}>
              <UnitCard unit={u} active={u.slug === selected} onSelect={() => { setSelected(u.slug); window.scrollTo({ top: 200, behavior: 'smooth' }) }} />
            </Reveal>
          ))}
        </div>
        
      </Container>
    </>
  )
}
