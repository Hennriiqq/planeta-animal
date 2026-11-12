/**
 * Fonte única de dados da marca. Quando houver banco (Supabase), estes arrays
 * viram consultas e o restante do site continua igual.
 *
 * Campos null = ainda não confirmados pela empresa. A interface trata null
 * com elegância (botão desabilitado ou texto "em breve"), sem inventar dados.
 */

export interface Unit {
  slug: string
  name: string
  city: string
  address: string
  /** Somente dígitos com DDI, ex.: 5585999999999. null = aguardando número oficial */
  whatsapp: string | null
  /** Ex.: "Seg a Sáb, 8h às 19h". null = aguardando confirmação */
  hours: string | null
  /** Caminho da foto da unidade, quando existir. */
  photo: string | null
}

export const brand = {
  name: 'Planeta Animal',
  fullName: 'Planeta Animal Pet Shop',
  tagline: 'Cuidado de verdade para quem faz parte da família.',
  instagramHandle: 'planetaanimal.petshop',
  instagramUrl: 'https://www.instagram.com/planetaanimal.petshop/',
  unitsLinkUrl: 'https://beacons.ai/planetaanimalunidades',
  mapsUrl: 'https://maps.app.goo.gl/r5R7bp6fg5XnqfRs7',
  /** WhatsApp geral da marca. null = usa o contato de cada unidade. */
  whatsapp: null,
  email: null as string | null,
  /**
   * Foto principal do hero. Caminhos em `public/` são servidos a partir da raiz
   * (ex.: arquivo `public/hero.jpg` => URL `/hero.jpg`).
   */
  heroImage: '/hero.jpg',
  /** Imagem usada no preview de links compartilhados (Open Graph). */
  shareImage: '/hero.jpg',
}

export const units: Unit[] = [
  {
    slug: 'parangaba',
    name: 'Parangaba',
    city: 'Fortaleza - CE',
    address: 'Avenida Dr. Silas Munguba, 1299',
    whatsapp: '5585997358362',
    hours: 'segunda a sábado, 8h às 18:30h',
    photo: '/unidade-parangaba.jpg',
  },
  {
    slug: 'quintino-cunha',
    name: 'Quintino Cunha',
    city: 'Fortaleza - CE',
    address: 'Avenida Mozart Lucena, 2295',
    whatsapp: '5585999167550',
    hours: 'segunda a sábado, 8h às 18:30h',
    photo: '/unidade-quintino-cunha.jpg',
  },
  {
    slug: 'jardim-iracema',
    name: 'Jardim Iracema',
    city: 'Fortaleza - CE',
    address: 'Rua Alberto de Oliveira, 1721',
    whatsapp: '5585981813037',
    hours: 'segunda a sábado, 8h às 18:30h',
    photo: '/unidade-jardim-iracema.jpg',
  },
  {
    slug: 'jurema-caucaia',
    name: 'Jurema',
    city: 'Caucaia - CE',
    address: 'Avenida Dom Almeida Lustosa, 3947',
    whatsapp: '5585999880092',
    hours: 'segunda a sábado, 8h às 18:30h',
    photo: '/unidade-jurema.jpg',
  },
  {
    slug: 'centro-caucaia',
    name: 'Centro',
    city: 'Caucaia - CE',
    address: 'Rua Tobias Correia, 874',
    whatsapp: '5585999931582',
    hours: 'segunda a sábado, 8h às 18:30h',
    photo: '/unidade-centro-caucaia.jpg',
  },
]

export const navItems = [
  { to: '/', label: 'Início' },
  { to: '/produtos', label: 'Produtos' },
  { to: '/servicos', label: 'Serviços' },
  { to: '/sobre', label: 'Sobre nós' },
  { to: '/unidades', label: 'Nossas unidades' },
  { to: '/contato', label: 'Contato' },
]

/** Filtros por tipo de pet usados no catálogo. */
export const petFilters = [
  { id: 'todos', label: 'Todos os pets' },
  { id: 'cachorro', label: 'Cachorros' },
  { id: 'gato', label: 'Gatos' },
] as const

export type PetFilter = (typeof petFilters)[number]['id']

export const categories = [
  { id: 'cachorros', label: 'Cachorros', icon: 'dog' },
  { id: 'gatos', label: 'Gatos', icon: 'cat' },
  { id: 'alimentacao', label: 'Alimentação', icon: 'bone' },
  { id: 'higiene', label: 'Higiene e cuidados', icon: 'droplets' },
  { id: 'acessorios', label: 'Acessórios', icon: 'tag' },
  { id: 'saude', label: 'Saúde e bem-estar', icon: 'heart' },
  { id: 'rural', label: 'Rural e equinos', icon: 'tag' },
] as const

/**
 * Atalhos de público: "Cachorros" e "Gatos" filtram por pet, não por categoria.
 * Mantém os links da home funcionando sem cair em uma busca vazia.
 */
export const categoryToPet: Record<string, PetFilter | undefined> = {
  cachorros: 'cachorro',
  gatos: 'gato',
}

/** Categorias de produto (sem os atalhos por pet). */
export const productCategories = categories.filter((c) => !(c.id in categoryToPet))

export const instagramPosts: string[] = [
  '/insta/post-1.jpg',
  '/insta/post-2.jpg',
  '/insta/post-3.jpg',
  '/insta/post-4.jpg',
]

export type CategoryId = (typeof categories)[number]['id']
