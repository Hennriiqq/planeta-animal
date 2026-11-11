import { Suspense, useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { MapPin, Menu, MessageCircle, ShoppingBag, X } from 'lucide-react'
import { brand, navItems, units } from '../data/site'
import { primaryWhatsapp, whatsappLink } from '../lib/links'
import { useCart } from '../cart/useCart'
import { Button, Container, Instagram } from './ui'

function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center" aria-label={`${brand.name} - página inicial`}>
      <img
        src="/logo.jpg"
        alt={brand.name}
        width={160}
        height={48}
        className={`h-10 w-auto sm:h-12 ${light ? 'rounded-xl bg-white p-2' : ''}`}
      />
    </Link>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const { count, open: openCart } = useCart()
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const wa = whatsappLink(primaryWhatsapp(units), 'Olá! Vim pelo site da Planeta Animal.')
  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-3 py-2 text-[0.95rem] font-bold transition-colors ${isActive ? 'bg-brand-100 text-brand-700' : 'text-ink/80 hover:bg-brand-50 hover:text-brand-700'}`

  return (
    <header className="sticky top-0 z-40 border-b border-brand-100 bg-cream/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between sm:h-20">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {navItems.map((n) => <NavLink key={n.to} to={n.to} end={n.to === '/'} className={linkCls}>{n.label}</NavLink>)}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <Button variant="whatsapp" href={wa ?? null} className="!min-h-11 !py-2"><MessageCircle className="h-5 w-5" aria-hidden />WhatsApp</Button>
          </div>

<button
  onClick={openCart}
  aria-label={`Abrir carrinho, ${count} item(ns)`}
  className="relative grid h-11 w-11 place-items-center rounded-full bg-brand-100 text-brand-700 transition-colors hover:bg-brand-200"
>
  <ShoppingBag aria-hidden />
  {count > 0 && (
    <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand-600 px-1 text-xs font-extrabold text-white">{count}</span>
  )}
</button>

          <button
            className="grid h-11 w-11 place-items-center rounded-full bg-brand-600 text-white lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </Container>

      {open && (
        <nav id="menu-mobile" aria-label="Menu mobile" className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-cream px-5 pb-10 pt-4 lg:hidden">
          <ul className="space-y-1">
            {navItems.map((n) => (
              <li key={n.to}>
                <NavLink to={n.to} end={n.to === '/'} className={({ isActive }) => `block rounded-2xl px-4 py-4 font-display text-2xl font-extrabold ${isActive ? 'bg-brand-100 text-brand-700' : 'text-brand-900'}`}>
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-6"><Button variant="whatsapp" href={wa ?? null} className="w-full"><MessageCircle className="h-5 w-5" aria-hidden />Falar no WhatsApp</Button></div>
        </nav>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="mt-24 bg-brand-900 text-white">
      <Container className="grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo light />
          <p className="mt-4 text-white/75">{brand.tagline}</p>
          <a href={brand.instagramUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 font-bold hover:text-sun-400">
            <Instagram className="h-5 w-5" aria-hidden /> @{brand.instagramHandle}
          </a>
        </div>
        <div>
          <h3 className="mb-3 text-lg font-extrabold">Links rápidos</h3>
          <ul className="space-y-2 text-white/80">
            {navItems.map((n) => <li key={n.to}><Link className="hover:text-sun-400" to={n.to}>{n.label}</Link></li>)}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h3 className="mb-3 text-lg font-extrabold">Nossas unidades</h3>
          <ul className="grid gap-3 text-white/80 sm:grid-cols-2">
            {units.map((u) => (
              <li key={u.slug} className="flex gap-2">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-sun-400" aria-hidden />
                <span><strong className="text-white">{u.name}</strong><br />{u.address}<br />{u.city}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10 py-5 text-center text-sm text-white/60">
        © {new Date().getFullYear()} {brand.fullName}. Todos os direitos reservados.
      </div>
    </footer>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0 }) }, [pathname])
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-sun-400 focus:px-4 focus:py-2 focus:font-bold">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Suspense fallback={<div className="grid min-h-[50vh] place-items-center text-brand-600" role="status">Carregando…</div>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
