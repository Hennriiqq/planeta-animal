import Seo from '../components/Seo'
import { Button, Container } from '../components/ui'

export default function NotFound() {
  return (
    <Container className="py-28 text-center">
      <Seo title="Página não encontrada" description="Página não encontrada." />
      <p className="font-display text-7xl font-extrabold text-brand-600">404</p>
      <h1 className="mt-3 text-3xl font-extrabold text-brand-900">Essa página fugiu pelo quintal</h1>
      <Button to="/" className="mt-8">Voltar ao início</Button>
    </Container>
  )
}
