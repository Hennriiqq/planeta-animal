import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

/** Evita tela em branco se alguma página ou chunk falhar ao carregar. */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Erro na aplicação:', error, info)
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <div className="grid min-h-[60vh] place-items-center px-5 py-16 text-center">
        <div>
          <p className="font-display text-6xl font-extrabold text-brand-600">Ops!</p>
          <h1 className="mt-3 text-2xl font-extrabold text-brand-900">Algo saiu do trilho</h1>
          <p className="mt-2 text-ink/70">Recarregue a página para tentar de novo.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-brand-600 px-6 font-bold text-white transition-colors hover:bg-brand-700"
          >
            Recarregar
          </button>
        </div>
      </div>
    )
  }
}
