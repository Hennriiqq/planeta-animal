import { useEffect, useState } from 'react'
import { Check, Clock, MapPin, MessageCircle, ShoppingBag } from 'lucide-react'
import type { Unit } from '../data/site'
import type { Product } from '../data/products'
import { formatPrice } from '../data/products'
import type { Service } from '../data/services'
import { useCart } from '../cart/useCart'
import { mapsLink, whatsappLink } from '../lib/links'
import { Button, Icon, PhotoSlot } from './ui'

const card =
  'group overflow-hidden rounded-3xl bg-white shadow-md shadow-brand-900/5 ring-1 ring-brand-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl'

export function UnitCard({ unit, active, onSelect }: { unit: Unit; active?: boolean; onSelect?: () => void }) {
  const wa = whatsappLink(unit.whatsapp, `Olá! Gostaria de falar com a unidade ${unit.name}.`)
  return (
    <article className={`${card} flex h-full flex-col ${active ? 'ring-2 ring-brand-500' : ''}`}>
      <div className="h-40 shrink-0 overflow-hidden sm:h-44">
        <PhotoSlot src={unit.photo} alt={`Unidade ${unit.name}`} icon="heart" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-2xl font-extrabold text-brand-900">{unit.name}</h3>
        <p className="mt-2 flex gap-2 text-ink/75">
          <MapPin className="mt-1 h-4 w-4 shrink-0 text-brand-600" aria-hidden />{unit.address}, {unit.city}
        </p>
        <p className="mt-1 flex gap-2 text-sm text-ink/60">
          <Clock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />{unit.hours ?? 'Horário em breve'}
        </p>
        <div className="mt-5 grid gap-2 sm:flex sm:flex-wrap">
          <Button variant="outline" href={mapsLink(unit)} className="w-full !px-4 !py-2 !text-sm sm:w-auto">
            <MapPin className="h-4 w-4" aria-hidden />Ver localização
          </Button>
          <Button variant="whatsapp" href={wa} className="w-full !px-4 !py-2 !text-sm sm:w-auto">
            <MessageCircle className="h-4 w-4" aria-hidden />Falar pelo WhatsApp
          </Button>
        </div>
        {onSelect && (
          <button onClick={onSelect} className="mt-3 w-full text-sm font-bold text-brand-700 underline-offset-4 hover:underline">
            Mostrar no mapa
          </button>
        )}
      </div>
    </article>
  )
}

export function ProductCard({ product, whatsapp }: { product: Product; whatsapp: string | null }) {
  const { add } = useCart()
  const [added, setAdded] = useState(false)
  const wa = whatsappLink(whatsapp, `Olá! Tenho interesse no produto: ${product.name}.`)

  // Volta o botão ao normal depois do feedback "Adicionado".
  useEffect(() => {
    if (!added) return
    const t = setTimeout(() => setAdded(false), 1400)
    return () => clearTimeout(t)
  }, [added])

  return (
    <article className={`${card} flex h-full flex-col`}>
      <div className="aspect-square shrink-0 overflow-hidden">
        <PhotoSlot src={product.image} alt={product.name} icon="bone" className="transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-extrabold text-brand-900">{product.name}</h3>
        <p className="mt-1 line-clamp-2 text-ink/70">{product.description}</p>
        <p className="mt-3 text-lg font-extrabold text-brand-700">{product.price !== null ? formatPrice(product.price) : 'Consulte o preço'}</p>
        <div className="mt-auto pt-4">
          <Button variant={added ? 'accent' : 'primary'} onClick={() => { add(product.id); setAdded(true) }} className="w-full !py-2.5">
            {added ? <><Check className="h-5 w-5" aria-hidden />Adicionado!</> : <><ShoppingBag className="h-5 w-5" aria-hidden />Adicionar ao carrinho</>}
          </Button>
          <Button variant="outline" href={wa} className="mt-2 w-full !py-2 !text-sm">
            <MessageCircle className="h-4 w-4" aria-hidden />Tirar dúvida no WhatsApp
          </Button>
          <span className="sr-only" role="status" aria-live="polite">
            {added ? `${product.name} adicionado ao carrinho` : ''}
          </span>
        </div>
      </div>
    </article>
  )
}

export function ServiceCard({ service, whatsapp }: { service: Service; whatsapp: string | null }) {
  const wa = whatsappLink(whatsapp, `Olá! Gostaria de consultar a disponibilidade do serviço: ${service.title}.`)
  return (
    <article className={`${card} flex h-full flex-col p-6`}>
      <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-brand-100 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
        <Icon name={service.icon} className="h-7 w-7" />
      </div>
      {!service.confirmed && <span className="mb-2 inline-block self-start rounded-full bg-sun-100 px-2.5 py-0.5 text-xs font-extrabold text-brand-700">Conteúdo a confirmar</span>}
      <h3 className="text-xl font-extrabold text-brand-900">{service.title}</h3>
      <p className="mt-2 text-ink/70">{service.description}</p>
      <div className="mt-auto pt-5">
        <Button variant="outline" href={wa} className="!px-5 !py-2 !text-sm">
          Consultar disponibilidade
        </Button>
      </div>
    </article>
  )
}
