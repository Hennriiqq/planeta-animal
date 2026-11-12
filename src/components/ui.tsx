import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  Bone, Cat, Dog, Droplets, Heart, PawPrint, Scissors, Sparkles, Stethoscope, Tag, Truck,
  type LucideIcon,
} from 'lucide-react'

/* ---------- Ícones ---------- */
const iconMap: Record<string, LucideIcon> = {
  dog: Dog, cat: Cat, bone: Bone, droplets: Droplets, tag: Tag, heart: Heart,
  scissors: Scissors, stethoscope: Stethoscope, truck: Truck, sparkles: Sparkles,
}
export function Icon({ name, className }: { name: string; className?: string }) {
  const C = iconMap[name] ?? PawPrint
  return <C className={className} aria-hidden />
}

/* ---------- Botões ---------- */
type Variant = 'primary' | 'accent' | 'outline' | 'whatsapp' | 'ghost'
const variants: Record<Variant, string> = {
  primary: 'bg-brand-600 text-white hover:bg-brand-700 shadow-lg shadow-brand-600/25',
  accent: 'bg-sun-400 text-ink hover:bg-sun-500 shadow-lg shadow-sun-500/30',
  outline: 'border-2 border-brand-600 text-brand-700 hover:bg-brand-600 hover:text-white',
  whatsapp: 'bg-[#25D366] text-white hover:bg-[#1ebe5a] shadow-lg shadow-green-600/25',
  ghost: 'bg-white/70 text-brand-700 hover:bg-white',
}
const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-bold text-base min-h-12 ' +
  'transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 ' +
  'aria-disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:shadow-none'

interface ButtonProps {
  variant?: Variant
  children: ReactNode
  className?: string
  /** Rota interna. */
  to?: string
  /** Link externo; null desabilita o botão (conteúdo ainda não confirmado). */
  href?: string | null
  onClick?: () => void
  type?: 'button' | 'submit'
  disabled?: boolean
}
export function Button({ variant = 'primary', children, className = '', to, href, onClick, type = 'button', disabled }: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${className}`
  if (to) return <Link to={to} onClick={onClick} className={cls}>{children}</Link>
  if (href === null) return <span role="link" aria-disabled="true" className={cls} title="Número em breve">{children}</span>
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" onClick={onClick} className={cls}>{children}</a>
  return <button type={type} onClick={onClick} disabled={disabled} className={`${cls} disabled:pointer-events-none disabled:opacity-60`}>{children}</button>
}

/* ---------- Animação de entrada ---------- */
export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(() => typeof window === 'undefined' || !('IntersectionObserver' in window))
  useEffect(() => {
    const el = ref.current
    if (!el || visible) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); io.disconnect() }
    }, { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [visible])
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${visible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  )
}

/* ---------- Estrutura ---------- */
export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>
}

export function SectionHeading({ eyebrow, title, text, center }: { eyebrow?: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={`mb-8 max-w-2xl sm:mb-10 ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-sun-100 px-3 py-1 text-sm font-extrabold text-brand-700">
          <PawPrint className="h-4 w-4" aria-hidden /> {eyebrow}
        </span>
      )}
      <h2 className="text-3xl font-extrabold text-brand-900 sm:text-4xl">{title}</h2>
      {text && <p className="mt-3 text-base text-ink/75 sm:text-lg">{text}</p>}
    </div>
  )
}

export function PageHero({ title, text, eyebrow }: { title: string; text: string; eyebrow: string }) {
  return (
    <section className="relative overflow-hidden bg-brand-600 text-white">
      <PawPattern />
      <Container className="relative py-12 sm:py-20">
        <span className="mb-3 inline-block rounded-full bg-white/15 px-3 py-1 text-sm font-bold">{eyebrow}</span>
        <h1 className="max-w-2xl text-3xl font-extrabold sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-xl text-base text-white/85 sm:text-lg">{text}</p>
      </Container>
    </section>
  )
}

/* ---------- Elementos decorativos ---------- */
export function PawPattern() {
  return (
    <div className="pointer-events-none absolute inset-0 opacity-[0.08]" aria-hidden>
      <PawPrint className="absolute -left-4 top-6 h-24 w-24 -rotate-12" />
      <PawPrint className="absolute right-10 top-10 h-16 w-16 rotate-12" />
      <PawPrint className="absolute bottom-4 right-1/3 h-20 w-20 -rotate-6" />
    </div>
  )
}

/** Substituto elegante de foto: aparece enquanto não há imagem oficial. */
export function PhotoSlot({
  src,
  alt,
  icon = 'paw',
  className = '',
  priority = false,
}: {
  src: string | null
  alt: string
  icon?: string
  className?: string
  /** true para imagens acima da dobra (hero): carrega sem lazy e com prioridade. */
  priority?: boolean
}) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className={`h-full w-full object-cover ${className}`}
      />
    )
  }
  return (
    <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-100 to-sun-100 ${className}`} role="img" aria-label={`${alt} (foto em breve)`}>
      <Icon name={icon === 'paw' ? '' : icon} className="h-12 w-12 text-brand-600/40" />
    </div>
  )
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-3xl border-2 border-dashed border-brand-200 bg-white/60 p-6 text-center sm:p-10">
      <PawPrint className="mx-auto mb-3 h-10 w-10 animate-wiggle text-brand-500" aria-hidden />
      <h3 className="text-xl font-extrabold text-brand-900">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-ink/70">{text}</p>
    </div>
  )
}

/** Lucide removeu ícones de marcas; versão própria do Instagram. */
export function Instagram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
    </svg>
  )
}
