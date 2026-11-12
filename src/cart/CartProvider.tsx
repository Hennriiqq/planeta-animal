import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { productsById } from '../data/products'
import { CartContext, type CartItem, type CartLine, type CartValue } from './cartContext'

const STORAGE_KEY = 'planeta-animal:carrinho'
const MAX_QTY = 99

function loadLines(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (l): l is CartLine =>
        !!l && typeof l.id === 'string' && Number.isInteger(l.qty) && l.qty > 0 && l.qty <= MAX_QTY,
    )
  } catch {
    return []
  }
}

export default function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(loadLines)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      /* armazenamento indisponível: o carrinho segue funcionando na sessão */
    }
  }, [lines])

  // Mantém o carrinho sincronizado entre abas abertas.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) setLines(loadLines())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const add = useCallback((id: string) => {
    setLines((prev) => {
      const found = prev.find((l) => l.id === id)
      if (!found) return [...prev, { id, qty: 1 }]
      return prev.map((l) => (l.id === id ? { ...l, qty: Math.min(l.qty + 1, MAX_QTY) } : l))
    })
  }, [])

  const setQty = useCallback((id: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => l.id !== id)
        : prev.map((l) => (l.id === id ? { ...l, qty: Math.min(qty, MAX_QTY) } : l)),
    )
  }, [])

  const remove = useCallback((id: string) => setLines((prev) => prev.filter((l) => l.id !== id)), [])
  const clear = useCallback(() => setLines([]), [])
  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])

  const value = useMemo<CartValue>(() => {
    // Itens que saíram do catálogo desde a última visita são ignorados.
    const items: CartItem[] = lines.flatMap((l) => {
      const product = productsById.get(l.id)
      return product ? [{ product, qty: l.qty }] : []
    })
    return {
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      total: items.reduce((sum, i) => sum + (i.product.price ?? 0) * i.qty, 0),
      hasUnpriced: items.some((i) => i.product.price === null),
      isOpen,
      open,
      close,
      add,
      setQty,
      remove,
      clear,
    }
  }, [lines, isOpen, open, close, add, setQty, remove, clear])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
