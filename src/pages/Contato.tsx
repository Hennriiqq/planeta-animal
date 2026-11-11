import { useState, type FormEvent } from 'react'
import { CheckCircle2, Loader2, MapPin, MessageCircle, Send } from 'lucide-react'
import Seo from '../components/Seo'
import { Button, Container, Instagram, PageHero } from '../components/ui'
import { brand, units } from '../data/site'
import { mapsLink, primaryWhatsapp, whatsappLink } from '../lib/links'
import { submitContact, contactEndpoint, contactWhatsappLink, type ContactPayload } from '../lib/submitContact'

type Errors = Partial<Record<keyof ContactPayload, string>>
const empty: ContactPayload = { name: '', email: '', phone: '', subject: '', message: '' }

function validate(v: ContactPayload): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Informe seu nome.'
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Informe um e-mail válido.'
  if (v.phone.replace(/\D/g, '').length < 10) e.phone = 'Informe um telefone com DDD.'
  if (v.subject.trim().length < 3) e.subject = 'Informe o assunto.'
  if (v.message.trim().length < 10) e.message = 'Escreva pelo menos 10 caracteres.'
  return e
}

export default function Contato() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'whatsapp' | 'error'>('idle')
  const wa = whatsappLink(primaryWhatsapp(units), 'Olá! Vim pelo site da Planeta Animal.')

  const change = (k: keyof ContactPayload) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return

    // Sem backend configurado: entrega a mensagem pelo WhatsApp (sem simular envio).
    if (!contactEndpoint) {
      const link = contactWhatsappLink(values)
      if (link) window.open(link, '_blank', 'noopener,noreferrer')
      setStatus('whatsapp')
      setValues(empty)
      return
    }

    setStatus('loading')
    try {
      await submitContact(values)
      setStatus('ok')
      setValues(empty)
    } catch {
      setStatus('error')
    }
  }

  const field = (k: keyof ContactPayload, label: string, type = 'text') => (
    <div>
      <label htmlFor={k} className="mb-1 block font-bold text-brand-900">{label}</label>
      <input id={k} type={type} value={values[k]} onChange={change(k)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-erro` : undefined}
        className={`h-12 w-full rounded-2xl border-2 bg-white px-4 outline-none transition-colors focus:border-brand-500 ${errors[k] ? 'border-red-400' : 'border-brand-200'}`} />
      {errors[k] && <p id={`${k}-erro`} className="mt-1 text-sm font-bold text-red-600">{errors[k]}</p>}
    </div>
  )

  return (
    <>
      <Seo title="Contato" description="Fale com a Planeta Animal Pet Shop pelo formulário, WhatsApp ou Instagram." />
      <PageHero eyebrow="Contato" title="Vamos conversar?" text="Envie uma mensagem ou fale direto com a unidade mais próxima." />
      <Container className="grid gap-10 pt-12 lg:grid-cols-5">
        <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-3xl bg-white p-6 shadow-md ring-1 ring-brand-100 sm:p-8 lg:col-span-3">
          <div className="grid gap-4 sm:grid-cols-2">{field('name', 'Nome')}{field('email', 'E-mail (opcional)', 'email')}</div>
          <div className="grid gap-4 sm:grid-cols-2">{field('phone', 'Telefone', 'tel')}{field('subject', 'Assunto')}</div>
          <div>
            <label htmlFor="message" className="mb-1 block font-bold text-brand-900">Mensagem</label>
            <textarea id="message" rows={5} value={values.message} onChange={change('message')} aria-invalid={!!errors.message}
              className={`w-full rounded-2xl border-2 bg-white p-4 outline-none focus:border-brand-500 ${errors.message ? 'border-red-400' : 'border-brand-200'}`} />
            {errors.message && <p className="mt-1 text-sm font-bold text-red-600">{errors.message}</p>}
          </div>
          <Button type="submit" disabled={status === 'loading'} className="w-full sm:w-auto">
            {status === 'loading'
              ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden />Enviando...</>
              : contactEndpoint
                ? <><Send className="h-5 w-5" aria-hidden />Enviar mensagem</>
                : <><MessageCircle className="h-5 w-5" aria-hidden />Enviar pelo WhatsApp</>}
          </Button>
          <div aria-live="polite">
            {status === 'ok' && <p className="flex items-center gap-2 rounded-2xl bg-brand-50 p-4 font-bold text-brand-700"><CheckCircle2 aria-hidden />Mensagem enviada! Responderemos em breve.</p>}
            {status === 'whatsapp' && <p className="rounded-2xl bg-brand-50 p-4 font-bold text-brand-700">Abrimos o WhatsApp em outra aba. Se não abriu, use o botão “Falar no WhatsApp” ao lado.</p>}
            {status === 'error' && <p className="rounded-2xl bg-red-50 p-4 font-bold text-red-700">Não foi possível enviar. Tente pelo WhatsApp.</p>}
          </div>
        </form>

        <aside className="space-y-5 lg:col-span-2">
          <div className="space-y-3 rounded-3xl bg-brand-50 p-6">
            <Button variant="whatsapp" href={wa} className="w-full"><MessageCircle className="h-5 w-5" aria-hidden />Falar no WhatsApp</Button>
            <Button variant="outline" href={brand.instagramUrl} className="w-full"><Instagram className="h-5 w-5" aria-hidden />@{brand.instagramHandle}</Button>
          </div>
          <div className="rounded-3xl bg-white p-6 ring-1 ring-brand-100">
            <h2 className="mb-3 text-xl font-extrabold text-brand-900">Nossas unidades</h2>
            <ul className="space-y-3">
              {units.map((u) => (
                <li key={u.slug}>
                  <a href={mapsLink(u)} target="_blank" rel="noopener noreferrer" className="flex gap-2 hover:text-brand-700">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-brand-600" aria-hidden /><span><strong>{u.name}</strong> · {u.address}, {u.city}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </Container>
    </>
  )
}
