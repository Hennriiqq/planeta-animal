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
    id: 'banho-e-tosa',
    title: 'Banho e Tosa',
    description: 'Higiene e cuidado com a pele e a pelagem do seu pet, feitos por quem entende de animais.',
    icon: 'scissors',
    confirmed: true,
  },
  {
    id: 'veterinario',
    title: 'Médico Veterinário',
    description: 'Atendimento veterinário com carinho e atenção à saúde do seu cão ou gato.',
    icon: 'stethoscope',
    confirmed: true,
  },
  {
    id: 'vacinacao',
    title: 'Vacinação',
    description: 'Proteção em dia para o seu pet. Consulte as vacinas disponíveis na unidade.',
    icon: 'heart',
    confirmed: true,
  },
  {
    id: 'delivery',
    title: 'Delivery',
    description: 'Receba em casa os produtos do seu pet. Consulte a área de entrega da unidade.',
    icon: 'truck',
    confirmed: true,
  },

    {
    id: 'linha-rural',
    title: 'Linha Rural',
    description: 'Rações e produtos para aves, cavalos e animais de fazenda. Consulte a disponibilidade na unidade.',
    icon: 'sparkles',
    confirmed: true,
  },
  {
    id: 'taxi-dog',
    title: 'Táxi Dog',
    description: 'Buscamos e levamos o seu pet. Consulte a área de atendimento da unidade.',
    icon: 'truck',
    confirmed: true,
  },
]