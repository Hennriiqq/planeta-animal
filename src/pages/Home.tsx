import { ArrowRight, MapPin, MessageCircle, PawPrint } from 'lucide-react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { Button, Container, Icon, Instagram, PawPattern, PhotoSlot, Reveal, SectionHeading, EmptyState } from '../components/ui'
import { ProductCard, ServiceCard, UnitCard } from '../components/cards'
import { brand, categories, categoryToPet, instagramPosts, units } from '../data/site'
import { products } from '../data/products'
import { services } from '../data/services'
import { primaryWhatsapp, whatsappLink } from '../lib/links'

/** "Cachorros" e "Gatos" viram filtro por pet; as demais, por categoria. */
function categoryHref(id: string) {
  const pet = categoryToPet[id]
  return pet ? `/produtos?pet=${pet}` : `/produtos?categoria=${id}`
}

export default function Home() {
  const wa = primaryWhatsapp(units)
  const featured = products.filter((p) => p.featured).slice(0, 4)
  const confirmedServices = services.filter((s) => s.confirmed).slice(0, 3)

  return (
    <>
      <Seo description="Planeta Animal Pet Shop: produtos e cuidados para cães e gatos em Fortaleza e Caucaia. Encontre a unidade mais perto de você." />

      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-600 text-white">
        <PawPattern />
        <div className="absolute right-0 top-0 hidden h-96 w-96 rounded-full bg-brand-500/50 blur-3xl sm:block" aria-hidden />
        <Container className="relative grid items-center gap-10 py-12 sm:py-20 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-bold">
              <PawPrint className="h-4 w-4" aria-hidden />Fortaleza e Caucaia
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
              Um planeta inteiro de <span className="text-sun-400">carinho</span> para o seu pet.
            </h1>
            <p className="mt-5 max-w-lg text-base text-white/85 sm:text-lg">
              No {brand.name}, cães e gatos recebem atenção de verdade. Descubra produtos, serviços e a unidade mais perto de você.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button to="/produtos" variant="accent" className="w-full sm:w-auto">
                Conheça nossos produtos <ArrowRight className="h-5 w-5" aria-hidden />
              </Button>
              <Button to="/unidades" variant="ghost" className="w-full sm:w-auto">
                <MapPin className="h-5 w-5" aria-hidden />Encontre uma unidade
              </Button>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-xs animate-float sm:max-w-md">
            <div className="absolute inset-0 rotate-3 rounded-[3rem] bg-sun-400" aria-hidden />
            <div className="absolute inset-0 -rotate-3 overflow-hidden rounded-[3rem] border-4 border-white bg-white shadow-2xl">
              {/* Trocar por foto profissional: defina brand.heroImage em src/data/site.ts */}
              <PhotoSlot src={brand.heroImage} alt="Cachorro e gato felizes" priority />
            </div>
          </div>
        </Container>
      </section>

      {/* Marca */}
      <Container className="grid items-center gap-10 pt-16 sm:pt-24 md:grid-cols-2">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl sm:rounded-[2.5rem]">
          <PhotoSlot src="/quemSOMOS.jpg" alt="Equipe e pets do Planeta Animal" />
        </Reveal>
        <Reveal delay={100}>
          <SectionHeading eyebrow="Quem somos" title={`Conheça o ${brand.name}`} />
          {/* Texto institucional oficial entra aqui */}
          <p className="-mt-4 text-base text-ink/75 sm:text-lg">
            Somos um pet shop com unidades em Fortaleza e Caucaia, dedicado ao bem-estar de cães e gatos e à tranquilidade de quem cuida deles.
          </p>
          <Button to="/sobre" variant="primary" className="mt-6 w-full sm:w-auto">Conhecer a empresa</Button>
        </Reveal>
      </Container>

      {/* Serviços */}
      {confirmedServices.length > 0 && (
        <Container className="pt-16 sm:pt-24">
          <Reveal><SectionHeading eyebrow="Serviços" title="Cuidado além da prateleira" text="Consulte a disponibilidade com a unidade mais próxima." /></Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {confirmedServices.map((s, i) => (
              <Reveal key={s.id} delay={i * 80} className="h-full"><ServiceCard service={s} whatsapp={wa} /></Reveal>
            ))}
          </div>
        </Container>
      )}

      {/* Categorias */}
      <Container className="pt-16 sm:pt-24">
        <Reveal><SectionHeading eyebrow="Categorias" title="Tudo para quem você ama" /></Reveal>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {categories.map((c, i) => (
            <Reveal key={c.id} delay={i * 50} className="h-full">
              <Link
                to={categoryHref(c.id)}
                className="group flex h-full flex-col items-center justify-center gap-3 rounded-3xl bg-white p-4 text-center shadow-md ring-1 ring-brand-100 transition-all hover:-translate-y-1 hover:bg-brand-600 hover:text-white sm:p-5"
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-100 text-brand-600 transition-colors group-hover:bg-white/20 group-hover:text-white">
                  <Icon name={c.icon} className="h-7 w-7" />
                </span>
                <span className="font-display text-base font-extrabold leading-tight sm:text-lg">{c.label}</span>
              </Link>
            </Reveal>
          ))}
          <Reveal delay={categories.length * 50} className="h-full">
            <Link
              to="/produtos"
              className="group flex h-full flex-col items-center justify-center gap-3 rounded-3xl bg-brand-600 p-4 text-center text-white shadow-md shadow-brand-600/20 transition-all hover:-translate-y-1 hover:bg-brand-700 sm:p-5"
            >
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/15">
                <ArrowRight className="h-7 w-7" aria-hidden />
              </span>
              <span className="font-display text-base font-extrabold leading-tight sm:text-lg">Ver catálogo</span>
            </Link>
          </Reveal>
        </div>
      </Container>

      {/* Unidades */}
      <Container className="pt-16 sm:pt-24">
        <Reveal><SectionHeading eyebrow="Unidades" title="Uma loja perto de você" text="Cinco endereços em Fortaleza e Caucaia." /></Reveal>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {units.slice(0, 3).map((u, i) => (
            <Reveal key={u.slug} delay={i * 80} className="h-full"><UnitCard unit={u} /></Reveal>
          ))}
        </div>
        <div className="mt-8 text-center"><Button to="/unidades" variant="outline">Ver todas as unidades</Button></div>
      </Container>

      {/* Instagram */}
      <Container className="pt-16 sm:pt-24">
        <Reveal><SectionHeading eyebrow="Instagram" title={`@${brand.instagramHandle}`} text="Acompanhe o dia a dia da Planeta Animal." /></Reveal>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {instagramPosts.map((src, i) => (
            <a key={src} href={brand.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Abrir Instagram da Planeta Animal" className="group relative aspect-square overflow-hidden rounded-2xl sm:rounded-3xl">
              <PhotoSlot src={src} alt={`Publicação ${i + 1}`} className="transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute inset-0 grid place-items-center bg-brand-900/0 text-white opacity-0 transition-all group-hover:bg-brand-900/50 group-hover:opacity-100"><Instagram aria-hidden /></span>
            </a>
          ))}
        </div>
        <div className="mt-8 text-center"><Button href={brand.instagramUrl} variant="primary"><Instagram className="h-5 w-5" aria-hidden />Seguir no Instagram</Button></div>
      </Container>

      {/* CTA final */}
      <Container className="pt-16 sm:pt-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-brand-900 p-6 text-center text-white sm:rounded-[2.5rem] sm:p-14">
            <PawPattern />
            <h2 className="relative text-2xl font-extrabold sm:text-4xl lg:text-5xl">Seu pet merece o melhor. Venha nos visitar!</h2>
            <p className="relative mx-auto mt-4 max-w-xl text-white/80">Passe em uma das nossas lojas ou chame a gente no WhatsApp.</p>
            <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
              <Button to="/unidades" variant="accent" className="w-full sm:w-auto">Conhecer as lojas</Button>
              <Button href={whatsappLink(wa, 'Olá! Vim pelo site da Planeta Animal.')} variant="whatsapp" className="w-full sm:w-auto">
                <MessageCircle className="h-5 w-5" aria-hidden />Falar no WhatsApp
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </>
  )
}
