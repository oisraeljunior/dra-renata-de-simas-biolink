export interface MentoringAnswers {
  name: string;
  careerStage: string;
  interest: string;
}

export const mentoringConfig = {
  totalSteps: 3,
  step1: {
    indicator: '1 de 3',
    label: 'CURSOS E MENTORIAS',
    title: 'Vamos nos conhecer?',
    question: 'Qual é o seu nome?',
    placeholder: 'Nome completo',
    ctaLabel: 'CONTINUAR',
  },
  step2: {
    indicator: '2 de 3',
    label: 'MOMENTO PROFISSIONAL',
    question: 'Em qual momento da sua carreira você está?',
    options: [
      'Sou estudante da área da saúde.',
      'Sou recém-formada.',
      'Já atuo na estética.',
      'Quero iniciar minha trajetória na estética.',
    ],
  },
  step3: {
    indicator: '3 de 3',
    label: 'SEU INTERESSE',
    question: 'O que você deseja conhecer?',
    options: [
      'Mentoria VIP.',
      'Cursos presenciais.',
      'Aperfeiçoamento profissional.',
      'Quero entender todas as possibilidades.',
    ],
  },
  finalScreen: {
    eyebrow: 'PRÓXIMO PASSO',
    title: 'Vamos dar o próximo passo na sua carreira?',
    description:
      'Nossa equipe irá apresentar os detalhes dos programas disponíveis de acordo com o seu momento profissional.',
    previewTitle: 'PRÉVIA DA MENSAGEM',
    ctaLabel: 'QUERO MAIS INFORMAÇÕES',
    restartLabel: 'Alterar respostas',
  },
} as const;

export function buildMentoringWhatsappMessage(answers: MentoringAnswers): string {
  const cleanName = answers.name.trim() || 'visitante';
  return [
    `Olá! Meu nome é ${cleanName}.`,
    '',
    'Cheguei pelo Instagram da Dra. Renata e gostaria de conhecer melhor os cursos e mentorias.',
    '',
    'Meu momento profissional:',
    answers.careerStage,
    '',
    'Meu interesse:',
    answers.interest,
  ].join('\n');
}
