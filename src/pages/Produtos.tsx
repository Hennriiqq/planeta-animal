import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import Seo from '../components/Seo'
import { Container, EmptyState, Icon, PageHero } from '../components/ui'
import { ProductCard } from '../components/cards'
import { categories, units } from '../data/site'
import { products } from '../data/products'
import { primaryWhatsapp } from '../lib/links'
import { normalizeText } from '../lib/text'

const pets = [
  { id: 'todos', label: 'Todos os pets' },
  { id: 'cachorro', label: 'Cachorros' },
  { id: 'gato', label: 'Gatos' },
] as const

export default function Produtos() {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [pet, setPet] = useState<(typeof pets)[number]['id']>('todos')
  const category = params.get('categoria') ?? 'todas'
  const wa = primaryWhatsapp(units)

  const list = useMemo(() => {
    const q = normalizeText(query.trim())
    return products.filter((p) =>
      (category === 'todas' || p.category === category) &&
      (pet === 'todos' || p.pet === pet || p.pet === 'ambos') &&
      (!q || normalizeText(`${p.name} ${p.description}`).includes(q)),
    )
  }, [query, category, pet])

  const setCategory = (id: string) => {
    const next = new URLSearchParams(params)
    if (id === 'todas') next.delete('categoria'); else next.set('categoria', id)
    setParams(next, { replace: true })
  }
  const chip = (active: boolean) =>
    `inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 font-bold transition-colors ${active ? 'bg-brand-600 text-white' : 'bg-white text-brand-700 ring-1 ring-brand-200 hover:bg-brand-50'}`

  return (
    <>
      <Seo title="Produtos" description="Catálogo de produtos da Planeta Animal Pet Shop para cães e gatos: alimentação, higiene, acessórios e mais." />
      <PageHero eyebrow="Catálogo" title="Produtos para cães e gatos" text="Pesquise, filtre por categoria e consulte pelo WhatsApp." />
      <Container className="pt-10">
        <label className="relative block">
          <span className="sr-only">Buscar produtos</span>
          <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-600" aria-hidden />
          <input value={query} onChange={(e) => setQuery(e.target.value)} type="search" placeholder="Buscar produto..." className="h-14 w-full rounded-full border-2 border-brand-200 bg-white pl-14 pr-5 text-lg outline-none focus:border-brand-500" />
        </label>

        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Categorias">
          <button className={chip(category === 'todas')} onClick={() => setCategory('todas')} aria-pressed={category === 'todas'}>Todas</button>
          {categories.map((c) => (
            <button key={c.id} className={chip(category === c.id)} onClick={() => setCategory(c.id)} aria-pressed={category === c.id}>
              <Icon name={c.icon} className="h-4 w-4" />{c.label}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Tipo de pet">
          {pets.map((p) => <button key={p.id} className={chip(pet === p.id)} onClick={() => setPet(p.id)} aria-pressed={pet === p.id}>{p.label}</button>)}
        </div>

        <p className="mt-6 text-sm font-bold text-ink/60" aria-live="polite">{list.length} produto(s)</p>
        <div className="mt-4">
          {list.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {list.map((p) => <ProductCard key={p.id} product={p} whatsapp={wa} />)}
            </div>
          ) : products.length === 0 ? (
            <EmptyState title="Catálogo em preparação" text="Os produtos oficiais ainda serão cadastrados. Fale com a unidade mais próxima para consultar o estoque." />
          ) : (
            <EmptyState title="Nada encontrado" text="Tente outra palavra ou limpe os filtros." />
          )}
        </div>
      </Container>
    </>
  )
}
