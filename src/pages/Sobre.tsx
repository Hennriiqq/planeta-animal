import { HeartHandshake, PawPrint, ShieldCheck, Sparkles } from 'lucide-react'
import Seo from '../components/Seo'
import { Button, Container, PageHero, PhotoSlot, Reveal, SectionHeading } from '../components/ui'

/** Textos editáveis: preencher com o conteúdo institucional oficial. */

const content = {
  who: 'A Planeta Animal Pet Shop atende famílias de Fortaleza e Caucaia com rações, produtos veterinários, banho e tosa e uma linha completa para cães, gatos e animais de campo.',
  history:
    'Fundada em [ano] por [nome], a Planeta Animal cresceu com o carinho dos clientes e hoje reúne cinco unidades em Fortaleza e Caucaia. Em cada loja, a nossa equipe cuida de quem faz parte da sua família, do pet de casa ao cavalo do sítio.',
  mission:
    'Cuidar da saúde e do bem-estar dos animais com produtos de qualidade e atendimento de verdade, para que cada tutor se sinta seguro ao confiar o seu pet à gente.',
  commitment:
    'Acreditamos que todo animal merece nutrição adequada, cuidado com a saúde e respeito. Por isso, orientamos os tutores com atenção e indicamos o acompanhamento de um médico veterinário sempre que necessário.',
}

const values = [
  { icon: HeartHandshake, title: 'Carinho', text: 'Tratamos cada pet como parte da família, do atendimento no balcão ao banho e tosa.' },
  { icon: ShieldCheck, title: 'Confiança', text: 'Produtos de marcas conhecidas e orientação responsável para você escolher com segurança.' },
  { icon: Sparkles, title: 'Variedade', text: 'Da ração para cães e gatos à linha rural para cavalos e aves, você encontra tudo em um só lugar.' },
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
