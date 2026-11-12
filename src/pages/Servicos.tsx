import Seo from '../components/Seo'
import { Button, Container, EmptyState, PageHero, Reveal } from '../components/ui'
import { ServiceCard } from '../components/cards'
import { services } from '../data/services'
import { units } from '../data/site'
import { primaryWhatsapp, whatsappLink } from '../lib/links'

export default function Servicos() {
  const wa = primaryWhatsapp(units)
  const confirmed = services.filter((s) => s.confirmed)
  return (
    <>
      <Seo title="Serviços" description="Serviços da Planeta Animal Pet Shop. Consulte a disponibilidade na unidade mais próxima." />
      <PageHero eyebrow="Serviços" title="Cuidado completo para o seu pet" text="Fale com a unidade mais próxima para agendar ou tirar dúvidas." />
      <Container className="pt-8 sm:pt-12">
        {confirmed.length ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {confirmed.map((s, i) => <Reveal key={s.id} delay={i * 70} className="h-full"><ServiceCard service={s} whatsapp={wa} /></Reveal>)}
          </div>
        ) : (
          <EmptyState
            title="Serviços sob consulta"
            text="Os serviços disponíveis variam por unidade. Chame no WhatsApp para saber o que está disponível na loja mais próxima de você."
          />
        )}
        <div className="mt-12 rounded-3xl bg-sun-100 p-6 text-center sm:p-8">
          <h2 className="text-2xl font-extrabold text-brand-900">Não achou o que procura?</h2>
          <p className="mt-2 text-ink/75">Entre em contato e a gente te ajuda.</p>
          <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Button to="/contato" className="w-full sm:w-auto">Falar com a gente</Button>
            <Button variant="whatsapp" href={whatsappLink(wa, 'Olá! Gostaria de saber quais serviços estão disponíveis.')} className="w-full sm:w-auto">Consultar no WhatsApp</Button>
          </div>
        </div>
      </Container>
    </>
  )
}
