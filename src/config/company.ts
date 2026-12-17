export interface Phone {
  digits: string;
  display: string;
  href: `tel:+${string}`;
}

export interface Company {
  name: string;
  legalName?: string;
  cnpj?: string;
  logo?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    postalCode?: string;
  };
  hours: string[];
  phones: Phone[];
  whatsapp?: {
    digits: string;
    display: string;
    href: `https://wa.me/${string}`;
  };
  emails: string[];
}

function phone(digits: string, display: string): Phone {
  return { digits, display, href: `tel:+${digits}` };
}

function whatsapp(digits: string, display: string, message?: string): Company['whatsapp'] {
  const query = message ? `?text=${encodeURIComponent(message)}` : '';
  return { digits, display, href: `https://wa.me/${digits}${query}` };
}

const name = 'Ateliê Exemplo';

export const company: Company = {
  name,
  legalName: `${name} Ltda.`,
  cnpj: '00.000.000/0000-00',
  logo: '/favicon.svg',
  address: {
    street: 'Rua do Exemplo, 100',
    city: 'Porto Alegre',
    state: 'RS',
    postalCode: '90000-000',
  },
  hours: ['Segunda a sexta, das 9h às 18h'],
  phones: [phone('555130000000', '(51) 3000-0000')],
  whatsapp: whatsapp(
    '5551900000000',
    '(51) 90000-0000',
    'Olá! Gostaria de solicitar um orçamento.',
  ),
  emails: ['contato@example.org'],
};
