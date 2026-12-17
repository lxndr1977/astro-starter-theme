import { company } from './company.ts';

export interface Site {
  lang: string;
  url: `https://${string}`;
  seo: {
    title: string;
    description: string;
  };
}

export const site: Site = {
  lang: 'pt-BR',
  url: 'https://example.com',
  seo: {
    title: company.name,
    description: `Conheça o ${company.name}, nossos projetos de design e canais de atendimento.`,
  },
};
