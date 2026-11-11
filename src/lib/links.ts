import { brand, type Unit } from '../data/site'

/** Link wa.me com mensagem pré-preenchida. Retorna null se não houver número. */
export function whatsappLink(number: string | null, message: string): string | null {
  const digits = number?.replace(/\D/g, '')
  if (!digits) return null
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

/** Número geral da marca ou, se ausente, o da primeira unidade que tiver número. */
export function primaryWhatsapp(units: Unit[]): string | null {
  return brand.whatsapp ?? units.find((u) => u.whatsapp)?.whatsapp ?? null
}

export function mapsLink(unit: Unit): string {
  const q = `Planeta Animal Pet Shop ${unit.address}, ${unit.city}`
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`
}

/** URL de incorporação do Google Maps sem necessidade de chave de API. */
export function mapsEmbed(unit: Unit): string {
  const q = `${unit.address}, ${unit.city}`
  return `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`
}
