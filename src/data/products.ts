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
    price: null,
    image: null,
  },
  {
    id: 'vetmax-plus',
    name: 'Vetmax Plus',
    description: 'Vermífugo completo contra vermes, em comprimido e suspensão.',
    category: 'saude',
    pet: 'ambos',
    price: null,
    image: null,
  },
  {
    id: 'sm-aves-40kg',
    name: 'SM Aves – Ração para Avicultura',
    description: 'Ração Samaria para avicultura, saco de 40 kg.',
    category: 'rural',
    pet: 'outros',
    price: null,
    image: null,
  },
  {
    id: 'samaria-cromo-horse',
    name: 'Samaria Cromo Horse',
    description: 'Suplemento mineral para equinos, indicado para todas as fases de criação.',
    category: 'rural',
    pet: 'outros',
    price: null,
    image: null,
  },
  {
    id: 'tonnus-vaquejada',
    name: 'Tonnus Vaquejada J.C.R',
    description: 'Suplemento para cavalos de vaquejada.',
    category: 'rural',
    pet: 'outros',
    price: null,
    image: null,
  },
  {
    id: 'eletrificador-cerca-rural',
    name: 'Eletrificador de Cerca Rural ISOLAR',
    description: 'Auxilia no controle e na proteção de áreas rurais.',
    category: 'rural',
    pet: 'outros',
    price: null,
    image: null,
  },
  {
    id: 'alfafa-fardo',
    name: 'Alfafa em fardo',
    description: 'Alfafa em fardo para alimentação de equinos.',
    category: 'rural',
    pet: 'outros',
    price: null,
    image: null,
  },
  {
    id: 'ferraduras-cravos',
    name: 'Ferraduras e Cravos',
    description: 'Ferraduras e cravos para equinos.',
    category: 'rural',
    pet: 'outros',
    price: null,
    image: null,
  },

    {
    id: 'sm-potro',
    name: 'Ração SM Potro',
    description: 'Ração Samaria para potros: crescimento saudável começa com uma boa nutrição. Saco de 40 kg.',
    category: 'rural',
    pet: 'outros',
    price: null,
    image: null,
  },
  {
    id: 'sm-elite',
    name: 'Ração SM Elite',
    description: 'Ração Samaria de alta energia para cavalos que exigem o máximo desempenho. Saco de 40 kg.',
    category: 'rural',
    pet: 'outros',
    price: null,
    image: null,
  },
  {
    id: 'kit-viagem-cavalo',
    name: 'Kit de Viagem para Cavalo',
    description: 'Protetores para transportar o cavalo com mais proteção e tranquilidade.',
    category: 'rural',
    pet: 'outros',
    price: null,
    image: null,
  },
  {
    id: 'pedra-sal-rosa',
    name: 'Pedra de Sal Rosa',
    description: 'Ideal para cavalos, bois e cabras, auxilia na reposição mineral de forma natural.',
    category: 'rural',
    pet: 'outros',
    price: null,
    image: null,
  },
  {
    id: 'selaria',
    name: 'Selaria',
    description: 'Selas profissionais, esporas, cabeçadas, arreios, botinas e muito mais. Disponível na unidade Caucaia.',
    category: 'rural',
    pet: 'outros',
    price: null,
    image: null,
  },
  {
    id: 'golden-special',
    name: 'PremieR Pet Golden Special',
    description: 'Ração PremieR Pet linha Golden Special.',
    category: 'alimentacao',
    pet: 'cachorro',
    price: null,
    image: null,
  },
  {
    id: 'atacama-puppies',
    name: 'Atacama Puppies All Breeds',
    description: 'Ração Atacama para filhotes de todas as raças.',
    category: 'alimentacao',
    pet: 'cachorro',
    price: null,
    image: null,
  },
  {
    id: 'banho-a-seco',
    name: 'Banho a Seco',
    description: 'Higiene prática para o seu pet entre um banho e outro.',
    category: 'higiene',
    pet: 'ambos',
    price: null,
    image: null,
  },
  {
    id: 'clorexidina',
    name: 'Clorexidina',
    description: 'Produto de higiene e cuidados para pets. Consulte um médico veterinário.',
    category: 'higiene',
    pet: 'ambos',
    price: null,
    image: null,
  },

]

/** Busca por id sem varrer o array em cada item do carrinho. */
export const productsById = new Map(products.map((p) => [p.id, p]))

const priceFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

export const formatPrice = (value: number) => priceFormatter.format(value)
