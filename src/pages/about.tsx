import { Block, ContactBand, Heading, Shell } from '../components/Shell';
import { MTC_URL } from '../content/approvals';

const experience = [
  [
    '2022 to now',
    'Paragon Software Solutions',
    'Drupal work for state courts, state agencies, universities and health programs, and our own AI and PDF tools.',
  ],
  [
    '2013 to 2022',
    'CivicActions',
    'Drupal for federal agencies and the World Bank. Projects include VA.gov and WhiteHouse.gov.',
  ],
  [
    '2011 to 2013',
    'Miles Partnership',
    'Drupal modules, themes and data connections for state and regional tourism sites.',
  ],
  [
    '2008 to 2011',
    'Small business websites',
    'The first Drupal sites, for small businesses in Sarasota.',
  ],
];

const modules = [
  ['Commerce Checkout Lock', 'commerce_checkout_lock'],
  ['Redirect Options', 'redirect_options'],
  ['Lexicon Meta', 'lexicon_meta'],
  ['User Forms Help', 'user_forms_help'],
];

const naics = [
  ['541511', 'Custom Computer Programming Services'],
  ['541512', 'Computer Systems Design Services'],
  ['541513', 'Computer Facilities Management Services'],
  ['541519', 'Other Computer Related Services'],
];

const company = [
  ['Legal name', 'Paragon Software Solutions, LLC'],
  ['Location', 'Sarasota, Florida'],
  ['UEI', 'QB7ANQTT7Y57'],
  ['CAGE', '9BN04'],
  ['Size', 'Small business, active in SAM.gov'],
];

const About = () => (
  <Shell
    title="About Paragon, a Drupal and AI firm in Sarasota, Florida"
    description="Paragon Software Solutions is a small Drupal and AI firm in Sarasota, Florida, registered in SAM.gov."
  >
    <Block className="pt-20 pb-12">
      <h1 className="max-w-3xl text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
        A small Drupal and AI firm in Sarasota
      </h1>
      <div className="mt-8 max-w-2xl space-y-5 text-lg text-slate-700 leading-relaxed">
        <p>
          Ethan Teague started Paragon in 2022. He has worked with Drupal for 18
          years. Before Paragon, he was a senior architect on the content system
          of VA.gov. He has also worked on one federal members-only platform for
          more than ten years.
        </p>
        <p>
          Paragon works directly for public agencies, colleges and nonprofits.
          We also work as a subcontractor to larger firms. Senior developers do
          all of the work.
        </p>
        <p>
          Our changes go through code review and tests before they reach your
          live site. We also know how public agencies buy, review and release
          software.
        </p>
      </div>
    </Block>

    <Block className="bg-slate-50 border-y border-slate-200" label="Experience">
      <Heading>Ethan&apos;s experience</Heading>
      <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
        {experience.map(([years, name, text]) => (
          <div key={years} className="py-4 md:grid md:grid-cols-4 md:gap-6">
            <dt className="text-slate-600">{years}</dt>
            <dd className="md:col-span-3 text-slate-700">
              <span className="block font-semibold text-slate-900">{name}</span>
              {text}
            </dd>
          </div>
        ))}
      </dl>
    </Block>

    <Block className="pb-0" label="Open source">
      <Heading>Open source</Heading>
      <p className="mt-4 max-w-2xl text-slate-700 leading-relaxed">
        Ethan has been on Drupal.org since 2010 and maintains four modules
        there.
      </p>
      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
        {modules.map(([name, path]) => (
          <li key={path}>
            <a
              href={`https://www.drupal.org/project/${path}`}
              className="font-medium text-primary-700 underline underline-offset-4"
            >
              {name}
            </a>
          </li>
        ))}
      </ul>
    </Block>

    <Block label="Approved vendor lists">
      <Heading>Approved vendor lists</Heading>
      <p className="mt-4 max-w-2xl text-slate-700 leading-relaxed">
        Metropolitan Transportation Commission, San Francisco Bay Area. Website
        support, design and development, May 2026 to June 2029.{' '}
        <a
          href={MTC_URL}
          className="font-medium text-primary-700 underline underline-offset-4"
        >
          See the approval
        </a>
      </p>
    </Block>

    <Block
      className="bg-slate-50 border-y border-slate-200"
      label="Company details"
    >
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <Heading>Company details</Heading>
          <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
            {company.map(([name, text]) => (
              <div key={name} className="py-3 grid grid-cols-3 gap-4">
                <dt className="text-slate-600">{name}</dt>
                <dd className="col-span-2 text-slate-900">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <Heading>NAICS codes</Heading>
          <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
            {naics.map(([code, name]) => (
              <div key={code} className="py-3 grid grid-cols-4 gap-4">
                <dt className="text-slate-900">{code}</dt>
                <dd className="col-span-3 text-slate-700">{name}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Block>

    <ContactBand heading="Need a capability statement or a quote? Ask by email." />
  </Shell>
);

export default About;
