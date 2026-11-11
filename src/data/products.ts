import type { CategoryId } from './site'

export interface Product {
  id: string
  name: string
  description: string
  category: CategoryId
  /** Para cães, gatos ou ambos. Usado nos filtros. */
  pet: 'cachorro' | 'gato' | 'ambos'
  /** Preço em reais. null = "consulte". */
  price: number | null
  image: string | null
  featured?: boolean
}



/**
 * Catálogo vazio de propósito: nenhum produto, marca ou preço foi confirmado
 * pela empresa. Para adicionar, basta incluir objetos neste array, o layout,
 * a busca e os filtros funcionam sozinhos.
 *
 * Exemplo:
 * { id: 'ex-1', name: 'Nome', description: '...', category: 'alimentacao',
 *   pet: 'cachorro', price: null, image: null, featured: true }
 */
export const products: Product[] = [
  {
    id: 'caixa',
    name: 'Caixa de transporte para cães e gatos',
    description: 'Caixa de transporte para cães e gatos, ideal para viagens e passeios. Confortável e segura, com ventilação adequada e fácil de limpar.',
    category: 'acessorios',
    pet: 'ambos',
    price: 59.9,
    image: '/produtos/caixa.jpg',
    featured: true,
  },
]

/** Busca por id sem varrer o array em cada item do carrinho. */
export const productsById = new Map(products.map((p) => [p.id, p]))

const priceFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

export const formatPrice = (value: number) => priceFormatter.format(value)
