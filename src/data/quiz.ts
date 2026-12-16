export interface QuizStep {
  id: 'origin' | 'experience' | 'priority';
  stepIndicator: string;
  label: string;
  question: string;
  options: string[];
}

export interface QuizAnswers {
  origin: string;
  experience: string;
  priority: string;
}

export const quizConfig = {
  steps: [
    {
      id: 'origin',
      stepIndicator: '1 de 3',
      label: 'PRA COMEÇAR',
      question: 'O que te trouxe até aqui hoje?',
      options: [
        'Vi um resultado no Instagram que me chamou atenção.',
        'Conheci a Dra. Renata através de um anúncio.',
        'Recebi uma indicação.',
        'Já estava pesquisando sobre procedimentos estéticos.',
      ],
    },
    {
      id: 'experience',
      stepIndicator: '2 de 3',
      label: 'SOBRE VOCÊ',
      question: 'Você já realizou algum procedimento estético?',
      options: [
        'Sim, e quero conhecer outras possibilidades.',
        'Ainda não, mas já pesquisei bastante.',
        'Essa será minha primeira experiência.',
      ],
    },
    {
      id: 'priority',
      stepIndicator: '3 de 3',
      label: 'ÚLTIMA PERGUNTA',
      question: 'O que é mais importante para você na hora de decidir?',
      options: [
        'Alcançar um resultado natural.',
        'Entender melhor o investimento.',
        'Sentir segurança na profissional.',
        'Descobrir qual procedimento é adequado para mim.',
      ],
    },
  ] as QuizStep[],
  finalScreen: {
    eyebrow: 'PRÓXIMO PASSO',
    title: 'Vamos conversar sobre o seu objetivo?',
    description:
      'Cada pessoa possui características e objetivos únicos. Converse com nossa equipe para entender qual é o próximo passo para você.',
    previewTitle: 'PRÉVIA DA MENSAGEM',
    includeAnswersLabel: 'Enviar minhas respostas na mensagem',
    ctaLabel: 'CONVERSAR COM A EQUIPE',
    restartLabel: 'Refazer perguntas',
  },
} as const;

export function buildQuizWhatsappMessage(
  answers: QuizAnswers,
  includeAnswers: boolean,
): string {
  if (!includeAnswers) {
    return 'Olá! Vim pelo Instagram da Dra. Renata e gostaria de conversar sobre as possibilidades de atendimento.';
  }

  return [
    'Olá! Vim pelo Instagram da Dra. Renata e gostaria de mais informações.',
    '',
    'Conheci a clínica através de:',
    answers.origin,
    '',
    'Minha experiência com procedimentos:',
    answers.experience,
    '',
    'Minha principal prioridade:',
    answers.priority,
    '',
    'Gostaria de conversar sobre as possibilidades de atendimento.',
  ].join('\n');
}
