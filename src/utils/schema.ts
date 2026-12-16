import { AppConfig } from './AppConfig';

const { url } = AppConfig;

export const organizationId = `${url}/#organization`;

export const organization = {
  '@type': 'ProfessionalService',
  '@id': organizationId,
  name: 'Paragon Software Solutions, LLC',
  alternateName: 'Paragon Software Solutions',
  url: `${url}/`,
  logo: `${url}/logo.png`,
  image: `${url}/share.png`,
  description:
    'A small firm in Sarasota, Florida that moves Drupal sites to Drupal 11, supports them, repairs fillable PDF forms and adds AI to public websites.',
  email: 'ethan.teague@paragonsoftwareservice.com',
  telephone: '+1-941-915-1811',
  foundingDate: '2022',
  areaServed: 'US',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Sarasota',
    addressRegion: 'FL',
    addressCountry: 'US',
  },
  identifier: [
    { '@type': 'PropertyValue', name: 'UEI', value: 'QB7ANQTT7Y57' },
    { '@type': 'PropertyValue', name: 'CAGE', value: '9BN04' },
  ],
  knowsAbout: [
    'Drupal 11',
    'Drupal 10 to Drupal 11 upgrades',
    'Drupal support',
    'Website migrations',
    'Web accessibility',
    'Accessible PDF forms',
    'AI assistants',
    'AI agents',
  ],
  founder: {
    '@type': 'Person',
    '@id': `${url}/#ethan-teague`,
    name: 'Ethan Teague',
    sameAs: [
      'https://www.linkedin.com/in/ethan-teague-ab377421/',
      'https://github.com/ethanteague',
      'https://www.drupal.org/u/ethant',
    ],
  },
  sameAs: ['https://new.drupal.org/paragon-software-solutions'],
};

export const website = {
  '@type': 'WebSite',
  '@id': `${url}/#website`,
  url: `${url}/`,
  name: AppConfig.site_name,
  publisher: { '@id': organizationId },
};

type ServiceInput = {
  name: string;
  description: string;
  path: string;
  price?: { amount: number; unit: string };
};

export const service = ({ name, description, path, price }: ServiceInput) => ({
  '@type': 'Service',
  name,
  description,
  url: `${url}${path}`,
  areaServed: 'US',
  provider: { '@id': organizationId },
  ...(price && {
    offers: {
      '@type': 'Offer',
      priceCurrency: 'USD',
      price: price.amount,
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        priceCurrency: 'USD',
        price: price.amount,
        unitText: price.unit,
      },
    },
  }),
});

export const questions = (items: [string, string][]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map(([question, answer]) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});
