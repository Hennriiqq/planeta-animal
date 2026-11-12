import Seo from '../components/Seo'
import { Button, Container } from '../components/ui'

export default function NotFound() {
  return (
    <Container className="py-20 text-center sm:py-28">
      <Seo title="Página não encontrada" description="Página não encontrada." noindex />
      <p className="font-display text-6xl font-extrabold text-brand-600 sm:text-7xl">404</p>
      <h1 className="mt-3 text-2xl font-extrabold text-brand-900 sm:text-3xl">Essa página fugiu pelo quintal</h1>
      <Button to="/" className="mt-8">Voltar ao início</Button>
    </Container>
  )
}
