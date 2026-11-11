export interface Service {
  id: string
  title: string
  description: string
  icon: 'scissors' | 'stethoscope' | 'truck' | 'sparkles' | 'heart'
  /** false = ainda não confirmado pela empresa; aparece com selo de pendência. */
  confirmed: boolean
}

/**
 * Os serviços reais não puderam ser verificados nas fontes oficiais.
 * Os cartões abaixo são ESPAÇOS RESERVADOS: edite título, descrição e ícone com os
 * serviços confirmados e troque confirmed para true (o selo some).
 */
export const services: Service[] = [
  {
    id: 'servico-1',
    title: 'Serviço a confirmar',
    description: 'Espaço reservado para a descrição oficial do serviço.',
    icon: 'sparkles',
    confirmed: false,
  },
  {
    id: 'servico-2',
    title: 'Serviço a confirmar',
    description: 'Espaço reservado para a descrição oficial do serviço.',
    icon: 'heart',
    confirmed: false,
  },
  {
    id: 'servico-3',
    title: 'Serviço a confirmar',
    description: 'Espaço reservado para a descrição oficial do serviço.',
    icon: 'stethoscope',
    confirmed: false,
  },
]
