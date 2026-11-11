import { createContext } from 'react'
import type { Product } from '../data/products'

export interface CartLine {
  id: string
  qty: number
}

export interface CartItem {
  product: Product
  qty: number
}

export interface CartValue {
  items: CartItem[]
  /** Soma das quantidades (para o selo do ícone). */
  count: number
  /** Total dos itens que têm preço cadastrado. */
  total: number
  /** true se há itens sem preço (o total é parcial). */
  hasUnpriced: boolean
  isOpen: boolean
  open: () => void
  close: () => void
  add: (id: string) => void
  setQty: (id: string, qty: number) => void
  remove: (id: string) => void
  clear: () => void
}

export const CartContext = createContext<CartValue | null>(null)
