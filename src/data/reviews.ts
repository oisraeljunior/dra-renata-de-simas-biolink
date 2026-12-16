export interface GoogleReview {
  id: string;
  author: string;
  rating: number;
  text: string;
}

export const googleReviewsConfig = {
  sectionTitle: 'AVALIAÇÕES NO GOOGLE',
  ratingDisplay: '5,0',
  totalCount: 83,
  totalLabel: '83 avaliações',
  profileUrl: 'https://share.google/8yC5QuKNEYPp6CRpE',
  viewAllLabel: 'Ver todas as avaliações no Google',
  reviews: [
    {
      id: 'review-gabrielly-pivatto',
      author: 'Gabrielly Pivatto',
      rating: 5,
      text: 'Explica tudo com clareza e entrega resultados naturais e de alta qualidade.',
    },
    {
      id: 'review-gisele-reinaldi-pinto',
      author: 'Gisele Reinaldi Pinto',
      rating: 5,
      text: 'Profissional excelente, trabalho impecável com muito cuidado e profissionalismo.',
    },
    {
      id: 'review-vitoria-spencer',
      author: 'Vitoria Spencer',
      rating: 5,
      text: 'Experiência e resultado ótimo!',
    },
  ] as GoogleReview[],
} as const;
