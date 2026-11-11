import { HeartHandshake, PawPrint, ShieldCheck, Sparkles } from 'lucide-react'
import Seo from '../components/Seo'
import { Button, Container, PageHero, PhotoSlot, Reveal, SectionHeading } from '../components/ui'

/** Textos editáveis: preencher com o conteúdo institucional oficial. */
const content = {
  history: 'História da empresa: conteúdo oficial a ser publicado.',
  who: 'A Planeta Animal Pet Shop atende famílias de Fortaleza e Caucaia com produtos e cuidados para cães e gatos.',
  mission: 'Missão: conteúdo oficial a ser publicado.',
  commitment: 'Compromisso com o bem-estar animal: conteúdo oficial a ser publicado.',
}
const values = [
  { icon: HeartHandshake, title: 'Carinho', text: 'Valor a confirmar com a empresa.' },
  { icon: ShieldCheck, title: 'Confiança', text: 'Valor a confirmar com a empresa.' },
  { icon: Sparkles, title: 'Qualidade', text: 'Valor a confirmar com a empresa.' },
]

export default function Sobre() {
  return (
    <>
      <Seo title="Sobre nós" description="Conheça a Planeta Animal Pet Shop: quem somos, nossa missão e valores." />
      <PageHero eyebrow="Sobre nós" title="Quem é a Planeta Animal" text={content.who} />
      <Container className="grid gap-10 pt-16 md:grid-cols-2">
        <Reveal><SectionHeading eyebrow="História" title="Nossa trajetória" /><p className="-mt-4 text-lg text-ink/75">{content.history}</p></Reveal>
        <Reveal delay={100} className="aspect-[4/3] overflow-hidden rounded-[2.5rem]"><PhotoSlot src="/sobre1.jpg" alt="Equipe Planeta Animal" /></Reveal>
      </Container>
      <Container className="grid gap-5 pt-16 md:grid-cols-2">
        <Reveal><div className="h-full rounded-3xl bg-white p-7 ring-1 ring-brand-100"><h2 className="text-2xl font-extrabold text-brand-900">Nossa missão</h2><p className="mt-2 text-ink/75">{content.mission}</p></div></Reveal>
        <Reveal delay={80}><div className="h-full rounded-3xl bg-white p-7 ring-1 ring-brand-100"><h2 className="text-2xl font-extrabold text-brand-900">Bem-estar animal</h2><p className="mt-2 text-ink/75">{content.commitment}</p></div></Reveal>
      </Container>
      <Container className="pt-16">
        <Reveal><SectionHeading eyebrow="Valores" title="No que acreditamos" /></Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 80}>
              <div className="rounded-3xl bg-brand-50 p-7">
                <v.icon className="h-9 w-9 text-brand-600" aria-hidden />
                <h3 className="mt-3 text-xl font-extrabold text-brand-900">{v.title}</h3>
                <p className="mt-1 text-ink/70">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
      <Container className="pt-16 text-center">
        <PawPrint className="mx-auto mb-3 h-10 w-10 animate-wiggle text-brand-500" aria-hidden />
        <h2 className="text-3xl font-extrabold text-brand-900">Venha nos conhecer pessoalmente</h2>
        <Button to="/unidades" className="mt-6">Conhecer nossas lojas</Button>
      </Container>
    </>
  )
}
