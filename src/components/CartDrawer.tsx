import { useEffect, useRef, useState } from 'react'
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { useCart } from '../cart/useCart'
import { formatPrice } from '../data/products'
import { units } from '../data/site'
import { buildOrderMessage, type DeliveryMode } from '../lib/order'
import { whatsappLink } from '../lib/links'
import { Button, PhotoSlot } from './ui'

const field =
  'w-full rounded-2xl border-2 border-brand-200 bg-white px-4 py-3 outline-none transition-colors focus:border-brand-500'

const UNIT_KEY = 'planeta-animal:unidade-pedido'

function loadUnitSlug(): string {
  try {
    return localStorage.getItem(UNIT_KEY) ?? ''
  } catch {
    return ''
  }
}

export default function CartDrawer() {
  const { items, count, total, hasUnpriced, isOpen, close, setQty, remove, clear } = useCart()
  const [unitSlug, setUnitSlug] = useState(loadUnitSlug)
  const [mode, setMode] = useState<DeliveryMode>('retirada')
  const [name, setName] = useState('')
  const [notes, setNotes] = useState('')
  const closeRef = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()

  // Fecha o carrinho ao trocar de página (ex.: "Ver produtos").
  useEffect(() => { close() }, [pathname, close])

  // Lembra a unidade escolhida para o próximo pedido.
  useEffect(() => {
    try {
      if (unitSlug) localStorage.setItem(UNIT_KEY, unitSlug)
    } catch {
      /* armazenamento indisponível: seleção vale só para esta sessão */
    }
  }, [unitSlug])

  // Esc fecha, rolagem do fundo travada e foco vai para o botão de fechar.
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, close])

  if (!isOpen) return null

  const unit = units.find((u) => u.slug === unitSlug)
  const link =
    unit && unit.whatsapp && items.length
      ? whatsappLink(
          unit.whatsapp,
          buildOrderMessage({ items, unit, mode, customerName: name, notes, total, hasUnpriced }),
        )
      : null

  let hint = ''
  if (!items.length) hint = ''
  else if (!unit) hint = 'Escolha a unidade para enviar o pedido.'
  else if (!unit.whatsapp) hint = `O WhatsApp da unidade ${unit.name} ainda não foi cadastrado. Escolha outra unidade.`

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Carrinho de compras">
      <button className="absolute inset-0 bg-brand-900/60" onClick={close} aria-label="Fechar carrinho" tabIndex={-1} />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-cream shadow-2xl">
        <header className="flex items-center justify-between border-b border-brand-100 px-5 py-4">
          <h2 className="flex items-center gap-2 text-2xl font-extrabold text-brand-900">
            <ShoppingBag className="h-6 w-6 text-brand-600" aria-hidden />
            Seu pedido {count > 0 && <span className="text-base text-ink/60">({count})</span>}
          </h2>
          <button ref={closeRef} onClick={close} aria-label="Fechar carrinho" className="grid h-11 w-11 place-items-center rounded-full hover:bg-brand-100">
            <X aria-hidden />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <ShoppingBag className="h-14 w-14 text-brand-200" aria-hidden />
            <p className="text-lg font-bold text-brand-900">Seu carrinho está vazio</p>
            <Button to="/produtos" onClick={close} variant="primary">Ver produtos</Button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
              <ul className="space-y-3">
                {items.map(({ product, qty }) => (
                  <li key={product.id} className="flex gap-3 rounded-2xl bg-white p-3 ring-1 ring-brand-100">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl"><PhotoSlot src={product.image} alt={product.name} icon="bone" /></div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-extrabold text-brand-900">{product.name}</p>
                      <p className="text-sm text-ink/70">{product.price !== null ? formatPrice(product.price) : 'Consultar preço'}</p>
                      <div className="mt-1 flex items-center gap-1">
                        <button onClick={() => setQty(product.id, qty - 1)} aria-label={`Diminuir quantidade de ${product.name}`} className="grid h-9 w-9 place-items-center rounded-full bg-brand-100 text-brand-700 hover:bg-brand-200"><Minus className="h-4 w-4" aria-hidden /></button>
                        <span className="w-8 text-center font-extrabold" aria-live="polite">{qty}</span>
                        <button onClick={() => setQty(product.id, qty + 1)} aria-label={`Aumentar quantidade de ${product.name}`} className="grid h-9 w-9 place-items-center rounded-full bg-brand-100 text-brand-700 hover:bg-brand-200"><Plus className="h-4 w-4" aria-hidden /></button>
                        <button onClick={() => remove(product.id)} aria-label={`Remover ${product.name}`} className="ml-auto grid h-9 w-9 place-items-center rounded-full text-ink/50 hover:bg-red-50 hover:text-red-600"><Trash2 className="h-4 w-4" aria-hidden /></button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div>
                <label htmlFor="cart-unit" className="mb-1 block font-bold text-brand-900">Unidade</label>
                <select id="cart-unit" value={unitSlug} onChange={(e) => setUnitSlug(e.target.value)} className={field}>
                  <option value="">Escolha a unidade...</option>
                  {units.map((u) => <option key={u.slug} value={u.slug}>{u.name} · {u.city}</option>)}
                </select>
              </div>

              <fieldset>
                <legend className="mb-1 font-bold text-brand-900">Recebimento</legend>
                <div className="grid grid-cols-2 gap-2">
                  {([['retirada', 'Retirar na loja'], ['entrega', 'Entrega']] as const).map(([id, label]) => (
                    <label key={id} className={`cursor-pointer rounded-2xl border-2 px-4 py-3 text-center font-bold transition-colors ${mode === id ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-brand-200 bg-white'}`}>
                      <input type="radio" name="mode" value={id} checked={mode === id} onChange={() => setMode(id)} className="sr-only" />
                      {label}
                    </label>
                  ))}
                </div>
                {mode === 'entrega' && <p className="mt-2 text-sm text-ink/60">Valor e prazo da entrega são combinados com a loja no WhatsApp.</p>}
              </fieldset>

              <div>
                <label htmlFor="cart-name" className="mb-1 block font-bold text-brand-900">Seu nome <span className="font-normal text-ink/50">(opcional)</span></label>
                <input id="cart-name" value={name} onChange={(e) => setName(e.target.value)} className={field} autoComplete="name" />
              </div>
              <div>
                <label htmlFor="cart-notes" className="mb-1 block font-bold text-brand-900">Observações <span className="font-normal text-ink/50">(opcional)</span></label>
                <textarea id="cart-notes" rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} className={field} />
              </div>
            </div>

            <footer className="space-y-3 border-t border-brand-100 bg-white px-5 py-4">
              <div className="flex items-baseline justify-between">
                <span className="font-bold text-ink/70">{hasUnpriced ? 'Total parcial' : 'Total'}</span>
                <span className="text-2xl font-extrabold text-brand-900">{formatPrice(total)}</span>
              </div>
              {hasUnpriced && <p className="text-sm text-ink/60">Alguns itens estão sem preço e serão confirmados pela loja.</p>}
              {hint && <p className="text-sm font-bold text-brand-700" role="status">{hint}</p>}
              <Button variant="whatsapp" href={link ?? undefined} disabled={!link} className="w-full">
                <MessageCircle className="h-5 w-5" aria-hidden />Enviar pedido pelo WhatsApp
              </Button>
              <button onClick={clear} className="w-full text-sm font-bold text-ink/60 underline-offset-4 hover:text-red-600 hover:underline">Esvaziar carrinho</button>
            </footer>
          </>
        )}
      </aside>
    </div>
  )
}
