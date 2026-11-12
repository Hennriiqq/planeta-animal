import type { CategoryId } from './site'

export interface Product {
  id: string
  name: string
  description: string
  category: CategoryId
  /** Para cães, gatos ou ambos. Usado nos filtros. */
  pet: 'cachorro' | 'gato' | 'ambos' | 'outros'  /** Preço em reais. null = "consulte". */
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

  {
    id: 'apoquel',
    name: 'Apoquel',
    description: 'Tratamento para coceira em cães. Consulte um médico veterinário.',
    category: 'saude',
    pet: 'cachorro',
    price: 20.99,
    image: '/produtos/apoquel.jpg',
  },
  {
    id: 'racoes-tratto',
    name: 'Rações Tratto',
    description: 'Linha premium de rações para cães.',
    category: 'alimentacao',
    pet: 'cachorro',
    price: 25.99,
image: '/produtos/racoes-tratto.jpg',  },
  {
    id: 'sm-aves-40kg',
    name: 'SM Aves – Ração para Avicultura',
    description: 'Ração Samaria para avicultura, saco de 40 kg.',
    category: 'rural',
    pet: 'outros',
    price: null,
image: '/produtos/sm-aves.jpg',  },
  {
    id: 'samaria-cromo-horse',
    name: 'Samaria Cromo Horse',
    description: 'Suplemento mineral para equinos, indicado para todas as fases de criação.',
    category: 'rural',
    pet: 'outros',
    price: null,
image: '/produtos/cromo-horse.jpg',  },
  {
    id: 'tonnus-vaquejada',
    name: 'Tonnus Vaquejada J.C.R',
    description: 'Suplemento para cavalos de vaquejada.',
    category: 'rural',
    pet: 'outros',
    price: null,
image: '/produtos/tonnus-vaquejada.jpg',  },
  {
    id: 'eletrificador-cerca-rural',
    name: 'Eletrificador de Cerca Rural ISOLAR',
    description: 'Auxilia no controle e na proteção de áreas rurais.',
    category: 'rural',
    pet: 'outros',
    price: null,
    image: '/produtos/eletrificador-cerca-rural.jpg',
  },
  {
    id: 'alfafa-fardo',
    name: 'Alfafa em fardo',
    description: 'Alfafa em fardo para alimentação de equinos.',
    category: 'rural',
    pet: 'outros',
    price: null,
    image: '/produtos/alfafa.jpg',
  },
  {
    id: 'ferraduras-cravos',
    name: 'Ferraduras e Cravos',
    description: 'Ferraduras e cravos para equinos.',
    category: 'rural',
    pet: 'outros',
    price: null,
    image: '/produtos/ferraduras-cravos.jpg',
  },

    {
    id: 'sm-potro',
    name: 'Ração SM Potro',
    description: 'Ração Samaria para potros: crescimento saudável começa com uma boa nutrição. Saco de 40 kg.',
    category: 'rural',
    pet: 'outros',
    price: null,
    image: '/produtos/sm-potro.jpg',
  },
  {
    id: 'areia-griffe-cat',
    name: 'Areia Griffe Cat',
    description: 'Areia higiênica para gatos, com absorção superior e controle de odores.',
    category: 'higiene',
    pet: 'gato',
    price: null,
    image: '/produtos/areia-griffe-cat.jpg',
  },
  {
    id: 'advocate-gatos',
    name: 'Advocate para Gatos',
    description: 'Antiparasitário para gatos para gatos de 4kg a 8kg.',
    category: 'saude',
    pet: 'gato',
    price: null,
    image: '/produtos/advocate-gatos.jpg',
  },
    {
    id: 'vetmax-plus',
    name: 'Vetmax Plus',
    description: 'Vermífugo de amplo espectro Vetnil para cães e gatos. Auxilia no controle de vermes. Consulte um médico veterinário.',
    category: 'saude',
    pet: 'ambos',
    price: null,
    image: '/produtos/Vetmax.jpg',
  },
   {
    id: 'atacama-puppies',
    name: 'Atacama Puppies All Breeds',
    description: 'Ração Atacama para filhotes de todas as raças.',
    category: 'alimentacao',
    pet: 'cachorro',
    price: null,
    image: '/produtos/atacama.jpg',
  },
    {
    id: 'areia-sanitaria-adg',
    name: 'Areia Sanitária ADG',
    description: 'Areia sanitária para gatos em três versões: Clássica, Smart e Floral. O conforto do seu gato e a limpeza da sua casa em cada grão. Pacote de 4 kg.',
    category: 'higiene',
    pet: 'gato',
    price: null,
    image: '/produtos/areia-gatos.jpg',
  },
  {
    id: 'bandeja-gato-gigante',
    name: 'Bandeja de Gato Gigante',
    description: 'Bandeja sanitária de tamanho gigante para gatos. Disponível nas cores azul, verde-água, vermelho e rosa.',
    category: 'acessorios',
    pet: 'gato',
    price: null,
    image: '/produtos/bandeja-gatos.jpg',
  },

]

/** Busca por id sem varrer o array em cada item do carrinho. */
export const productsById = new Map(products.map((p) => [p.id, p]))

const priceFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

export const formatPrice = (value: number) => priceFormatter.format(value)
