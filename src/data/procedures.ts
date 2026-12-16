export interface ProcedureItem {
  id: string;
  name: string;
  /** Nome usado na composição natural da mensagem do WhatsApp */
  messageLabel: string;
  image: string;
  alt: string;
  /** Enquadramento individual opcional da foto */
  objectPosition?: string;
}

export const resultsSectionConfig = {
  title: 'RESULTADOS',
};

export const procedures: ProcedureItem[] = [
  {
    id: 'preenchimento-labial',
    name: 'Preenchimento Labial',
    messageLabel: 'preenchimento labial',
    image: '/images/procedures/preenchimento-labial.webp',
    alt: 'Antes e depois de Preenchimento Labial por Dra. Renata de Simas',
  },
  {
    id: 'harmonizacao-facial',
    name: 'Harmonização Facial',
    messageLabel: 'harmonização facial',
    image: '/images/procedures/harmonizacao-facial.webp',
    alt: 'Antes e depois de Harmonização Facial por Dra. Renata de Simas',
  },
  {
    id: 'toxina-botulinica',
    name: 'Toxina Botulínica',
    messageLabel: 'toxina botulínica',
    image: '/images/procedures/toxina-botulinica.webp',
    alt: 'Antes e depois de Toxina Botulínica por Dra. Renata de Simas',
  },
  {
    id: 'rinomodelacao',
    name: 'Rinomodelação',
    messageLabel: 'rinomodelação',
    image: '/images/procedures/rinomodelacao.webp',
    alt: 'Antes e depois de Rinomodelação por Dra. Renata de Simas',
  },
  {
    id: 'fios-de-pdo',
    name: 'Fios de PDO',
    messageLabel: 'fios de PDO',
    image: '/images/procedures/fios-de-pdo.webp',
    alt: 'Antes e depois de Fios de PDO por Dra. Renata de Simas',
  },
  {
    id: 'preenchimento-de-mento',
    name: 'Preenchimento de Mento',
    messageLabel: 'preenchimento de mento',
    image: '/images/procedures/preenchimento-de-mento.webp',
    alt: 'Antes e depois de Preenchimento de Mento por Dra. Renata de Simas',
  },
];

export function buildProcedureWhatsappMessage(procedure: ProcedureItem): string {
  return `Olá! Vim pelo Instagram da Dra. Renata, vi os resultados de ${procedure.messageLabel} e gostaria de saber mais sobre o procedimento.`;
}
