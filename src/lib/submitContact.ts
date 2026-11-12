import { brand, units } from '../data/site'
import { primaryWhatsapp, whatsappLink } from './links'

export interface ContactPayload {
  name: string
  /** Opcional, mas muito útil para responder. */
  email: string
  /** Opcional: telefone/WhatsApp para retorno. */
  phone: string
  subject: string
  message: string
}

/** Endpoint opcional para envio por e-mail/API. Sem ele, usamos o WhatsApp. */
export const contactEndpoint =
  (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim() || null

/** Mensagem formatada para o WhatsApp, com os mesmos dados do formulário. */
export function buildContactMessage(p: ContactPayload): string {
  const lines = [
    `Olá! Vim pelo site da ${brand.name}.`,
    '',
    `*Nome:* ${p.name.trim()}`,
  ]

  if (p.email.trim()) lines.push(`*E-mail:* ${p.email.trim()}`)
  if (p.phone.trim()) lines.push(`*Telefone:* ${p.phone.trim()}`)

  lines.push(`*Assunto:* ${p.subject.trim()}`, `*Mensagem:* ${p.message.trim()}`)

  return lines.join('\n')
}

/** Link de WhatsApp que substitui o formulário quando não há backend. */
export function contactWhatsappLink(p: ContactPayload): string | null {
  return whatsappLink(primaryWhatsapp(units), buildContactMessage(p))
}

/**
 * Ponto único de envio por API. Quando VITE_CONTACT_ENDPOINT não está
 * configurado, a página de contato abre o WhatsApp em vez de simular sucesso.
 */
export async function submitContact(payload: ContactPayload): Promise<void> {
  if (!contactEndpoint) throw new Error('VITE_CONTACT_ENDPOINT não configurado')
  const res = await fetch(contactEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error('Falha ao enviar')
}
