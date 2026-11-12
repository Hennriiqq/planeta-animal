import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import Seo from '../components/Seo'
import { Button, Container, EmptyState, Icon, PageHero } from '../components/ui'
import { ProductCard } from '../components/cards'
import { categoryToPet, petFilters, productCategories, units, type PetFilter } from '../data/site'
import { products } from '../data/products'
import { primaryWhatsapp, whatsappLink } from '../lib/links'
import { normalizeText } from '../lib/text'

const isPetFilter = (value: string | null): value is Exclude<PetFilter, 'todos'> =>
  value === 'cachorro' || value === 'gato'

export default function Produtos() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const categoryParam = params.get('categoria') ?? 'todas'
  const petParam = params.get('pet')
  const wa = primaryWhatsapp(units)

  // "Cachorros" e "Gatos" na URL funcionam como filtro por pet (links da home).
  const petFromCategory = categoryToPet[categoryParam]
  const activePet: PetFilter = petFromCategory ?? (isPetFilter(petParam) ? petParam : 'todos')
  const validCategory = productCategories.some((c) => c.id === categoryParam)
  const activeCategory = petFromCategory || !validCategory ? 'todas' : categoryParam

  const hasFilters = query.trim() !== '' || activePet !== 'todos' || activeCategory !== 'todas'

  const list = useMemo(() => {
    const q = normalizeText(query.trim())
    return products.filter(
      (p) =>
        (activeCategory === 'todas' || p.category === activeCategory) &&
        (activePet === 'todos' || p.pet === activePet || p.pet === 'ambos') &&
        (!q || normalizeText(`${p.name} ${p.description}`).includes(q)),
    )
  }, [query, activeCategory, activePet])

  const setQuery = (value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set('q', value)
    else next.delete('q')
    setParams(next, { replace: true })
  }

  const setCategory = (id: string) => {
    const next = new URLSearchParams(params)
    next.delete('categoria')
    if (id !== 'todas') next.set('categoria', id)
    setParams(next, { replace: true })
  }

  const setPet = (id: PetFilter) => {
    const next = new URLSearchParams(params)
    if (categoryToPet[next.get('categoria') ?? '']) next.delete('categoria')
    next.delete('pet')
    if (id !== 'todos') next.set('pet', id)
    setParams(next, { replace: true })
  }

  const clearFilters = () => {
    setParams(new URLSearchParams(), { replace: true })
  }

  const chip = (active: boolean) =>
    `inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 py-2 font-bold transition-colors ${active ? 'bg-brand-600 text-white' : 'bg-white text-brand-700 ring-1 ring-brand-200 hover:bg-brand-50'}`

  return (
    <>
      <Seo title="Produtos" description="Catálogo de produtos da Planeta Animal Pet Shop para cães e gatos: alimentação, higiene, acessórios e mais." />
      <PageHero eyebrow="Catálogo" title="Produtos para cães e gatos" text="Pesquise, filtre por categoria e consulte pelo WhatsApp." />
      <Container className="pt-8 sm:pt-10">
        <label className="relative block">
          <span className="sr-only">Buscar produtos</span>
          <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-600" aria-hidden />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="search"
            placeholder="Buscar produto..."
            className="h-14 w-full rounded-full border-2 border-brand-200 bg-white pl-14 pr-5 text-lg outline-none focus:border-brand-500"
          />
        </label>

        <div className="no-scrollbar -mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0" role="group" aria-label="Categorias">
          <button className={chip(activeCategory === 'todas')} onClick={() => setCategory('todas')} aria-pressed={activeCategory === 'todas'}>Todas</button>
          {productCategories.map((c) => (
            <button key={c.id} className={chip(activeCategory === c.id)} onClick={() => setCategory(c.id)} aria-pressed={activeCategory === c.id}>
              <Icon name={c.icon} className="h-4 w-4" />{c.label}
            </button>
          ))}
        </div>

        <div className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0" role="group" aria-label="Tipo de pet">
          {petFilters.map((p) => (
            <button key={p.id} className={chip(activePet === p.id)} onClick={() => setPet(p.id)} aria-pressed={activePet === p.id}>
              {p.label}
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-bold text-ink/60" aria-live="polite">
            {list.length} {list.length === 1 ? 'produto' : 'produtos'}
          </p>
          {hasFilters && (
            <button onClick={clearFilters} className="inline-flex min-h-9 items-center gap-1 rounded-full px-3 text-sm font-bold text-brand-700 hover:bg-brand-50">
              <X className="h-4 w-4" aria-hidden />Limpar filtros
            </button>
          )}
        </div>

        <div className="mt-4">
          {list.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {list.map((p) => <ProductCard key={p.id} product={p} whatsapp={wa} />)}
            </div>
          ) : products.length === 0 ? (
            <EmptyState title="Catálogo em preparação" text="Os produtos oficiais ainda serão cadastrados. Fale com a unidade mais próxima para consultar o estoque." />
          ) : (
            <div className="space-y-4">
              <EmptyState title="Nada encontrado" text="Tente outra palavra ou limpe os filtros para ver o catálogo completo." />
              <div className="text-center">
                <button onClick={clearFilters} className="rounded-full bg-brand-600 px-6 py-3 font-bold text-white transition-colors hover:bg-brand-700">
                  Limpar filtros
                </button>
              </div>
            </div>
          )}
        </div>

<div className="mt-12 rounded-3xl bg-sun-100 p-6 text-center sm:p-8">
          <h2 className="text-2xl font-extrabold text-brand-900">Não achou o que procura?</h2>
          <p className="mt-2 text-ink/75">Entre em contato e a gente te ajuda.</p>
          <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Button to="/contato" className="w-full sm:w-auto">Falar com a gente</Button>
            <Button variant="whatsapp" href={whatsappLink(wa, 'Olá! Gostaria de saber quais serviços estão disponíveis.')} className="w-full sm:w-auto">Consultar no WhatsApp</Button>
          </div>
        </div>

      </Container>
    </>
  )
}
