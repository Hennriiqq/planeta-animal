import { brand, type Unit } from '../data/site'
import { formatPrice } from '../data/products'
import type { CartItem } from '../cart/cartContext'

export type DeliveryMode = 'retirada' | 'entrega'

export interface OrderInput {
  items: CartItem[]
  unit: Unit
  mode: DeliveryMode
  customerName: string
  notes: string
  total: number
  hasUnpriced: boolean
}

/** Texto do pedido, formatado para o WhatsApp (*negrito*). */
export function buildOrderMessage(o: OrderInput): string {
  const lines = o.items.map(({ product, qty }) => {
    if (product.price === null) return `• ${qty}x ${product.name} (consultar preço)`
    return `• ${qty}x ${product.name} — ${formatPrice(product.price)} cada: ${formatPrice(product.price * qty)}`
  })

  const parts = [
    `Olá! Gostaria de fazer um pedido pelo site da ${brand.name}.`,
    `*Unidade:* ${o.unit.name} — ${o.unit.address}, ${o.unit.city}`,
    `*Forma de recebimento:* ${o.mode === 'retirada' ? 'Retirada na loja' : 'Entrega'}`,
    '',
    '*Itens:*',
    ...lines,
    '',
    o.hasUnpriced
      ? `*Total parcial:* ${formatPrice(o.total)} (há itens a consultar)`
      : `*Total:* ${formatPrice(o.total)}`,
  ]

  if (o.customerName.trim()) parts.push('', `*Nome:* ${o.customerName.trim()}`)
  if (o.notes.trim()) parts.push(`*Observações:* ${o.notes.trim()}`)

  return parts.join('\n')
}
