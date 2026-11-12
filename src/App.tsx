import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import CartProvider from './cart/CartProvider'
import CartDrawer from './components/CartDrawer'
import ErrorBoundary from './components/ErrorBoundary'
import Layout from './components/Layout'
import Home from './pages/Home'

// Páginas secundárias carregadas sob demanda (catálogo leve no celular).
const Produtos = lazy(() => import('./pages/Produtos'))
const Servicos = lazy(() => import('./pages/Servicos'))
const Sobre = lazy(() => import('./pages/Sobre'))
const Unidades = lazy(() => import('./pages/Unidades'))
const Contato = lazy(() => import('./pages/Contato'))
const NotFound = lazy(() => import('./pages/NotFound'))

export default function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <CartProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="produtos" element={<Produtos />} />
              <Route path="servicos" element={<Servicos />} />
              <Route path="sobre" element={<Sobre />} />
              <Route path="unidades" element={<Unidades />} />
              <Route path="contato" element={<Contato />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
          <CartDrawer />
        </CartProvider>
      </ErrorBoundary>
    </BrowserRouter>
  )
}
