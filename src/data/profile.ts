export type HomeSectionId =
  | 'social'
  | 'profile'
  | 'headline'
  | 'results'
  | 'actions'
  | 'reviews'
  | 'footer';

export interface ActionButtonConfig {
  id: string;
  label: string;
  to: string;
  variant: 'primary' | 'secondary';
  trackingEvent: 'start_quiz' | 'click_scheduling' | 'click_mentoring' | 'click_about';
}

export interface AboutCredentials {
  yearsExperience?: string;
  patientsCount?: string;
  education?: string[];
  specializations?: string[];
  recognitions?: string[];
  mentoringExperience?: string;
}

export const profileConfig = {
  seo: {
    title: 'Dra. Renata de Simas | Estética Avançada',
    description:
      'Conheça os procedimentos, agende sua avaliação e descubra os cursos e mentorias da Dra. Renata de Simas em Navegantes, SC.',
  },
  identity: {
    name: 'DRA. RENATA DE SIMAS',
    displayName: 'Renata de Simas',
    specialty: 'ESTÉTICA AVANÇADA',
    /** Opcional: preencha quando desejar exibir o registro profissional abaixo da especialidade */
    registration: '' as string,
    footerTitle: 'Renata de Simas | Estética Avançada',
    instagramHandle: '@renatadesimas',
    city: 'Navegantes, SC',
  },
  headline: {
    eyebrow: 'BELEZA COM NATURALIDADE',
    lines: ['Como posso te', 'ajudar hoje?'] as const,
  },
  contact: {
    instagramUrl: 'https://www.instagram.com/renatadesimas/',
    whatsappNumber: '5547992828014',
    defaultWhatsappMessage:
      'Olá! Vim pelo Instagram da Dra. Renata e gostaria de mais informações sobre os atendimentos.',
    schedulingWhatsappMessage:
      'Olá! Vim pelo Instagram da Dra. Renata e gostaria de agendar uma avaliação. Poderiam me informar os horários disponíveis?',
    aboutWhatsappMessage:
      'Olá! Vim pelo Instagram da Dra. Renata e gostaria de agendar uma avaliação.',
    /** Deixe vazio para ocultar automaticamente o ícone de e-mail no topo */
    email: '' as string,
  },
  images: {
    background: '/images/background.webp',
    backgroundPosition: '50% 22%',
    profile: '/images/profile.webp',
    profilePosition: '46% 18%',
    about: '/images/about.webp',
    aboutPosition: '46% 18%',
  },
  sectionOrder: [
    'social',
    'profile',
    'headline',
    'results',
    'actions',
    'reviews',
    'footer',
  ] as HomeSectionId[],
  actionButtons: [
    {
      id: 'comecar',
      label: 'QUERO DESCOBRIR POR ONDE COMEÇAR',
      to: '/comecar',
      variant: 'primary',
      trackingEvent: 'start_quiz',
    },
    {
      id: 'agendamento',
      label: 'QUERO AGENDAR UM ATENDIMENTO',
      to: '/agendamento',
      variant: 'secondary',
      trackingEvent: 'click_scheduling',
    },
    {
      id: 'mentoria',
      label: 'CURSOS E MENTORIAS',
      to: '/mentoria',
      variant: 'secondary',
      trackingEvent: 'click_mentoring',
    },
    {
      id: 'sobre',
      label: 'QUEM IRÁ ME ATENDER?',
      to: '/sobre',
      variant: 'secondary',
      trackingEvent: 'click_about',
    },
  ] as ActionButtonConfig[],
  scheduling: {
    title: 'Vamos agendar seu atendimento?',
    description: 'Você será direcionada para o WhatsApp da nossa equipe.',
    buttonLabel: 'ABRIR WHATSAPP',
    backLabel: 'Voltar para o início',
    autoRedirectMs: 800,
  },
  about: {
    quote:
      'Acredito que a verdadeira beleza está em valorizar aquilo que torna você única.',
    bioParagraphs: [
      'Sou Renata de Simas e meu trabalho é realçar a beleza de cada pessoa com naturalidade, respeitando suas características individuais e seus objetivos.',
      'Acredito em uma estética que combina conhecimento, sensibilidade e planejamento personalizado.',
      'Cada atendimento começa com uma conversa, porque entender você é o primeiro passo para construir um resultado que faça sentido para a sua vida.',
    ],
    differentialsTitle: 'DIFERENCIAIS',
    differentials: [
      'Atendimento personalizado.',
      'Valorização da beleza natural.',
      'Planejamento individualizado.',
      'Estética avançada e harmonização facial.',
    ],
    /** Campos opcionais preparados para preenchimento futuro; ocultados automaticamente quando vazios */
    credentials: {
      yearsExperience: '',
      patientsCount: '',
      education: [],
      specializations: [],
      recognitions: [],
      mentoringExperience: '',
    } as AboutCredentials,
    ctaLabel: 'QUERO AGENDAR UMA AVALIAÇÃO',
  },
} as const;
