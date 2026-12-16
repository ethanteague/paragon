import { Block, ContactBand, Heading, Shell } from '../../components/Shell';

const facts = [
  ['Agency', 'U.S. Department of Veterans Affairs'],
  ['Role', 'Senior architect on the content system team, with CivicActions'],
  ['Dates', 'October 2018 to June 2022'],
  ['System', 'Drupal 8, later Drupal 9'],
  [
    'Size',
    '51 content types, 44 paragraph types and 32 custom modules in 2022',
  ],
  ['Share of the work', 'About 1,400 commits on 494 tickets'],
];

const path = [
  ['Write', 'VA editors write and review pages in Drupal.'],
  ['Check', 'The preview shows the page the way the public will see it.'],
  ['Release', 'An editor asks for a release, or the schedule starts one.'],
  ['Publish', 'A build turns the content into static pages on VA.gov.'],
];

const built = [
  [
    'The release button',
    'Ethan built the first button that let editors release content, in January 2019. The team later added schedules and automatic releases to it.',
  ],
  [
    'The preview',
    'Editors see a page the way VA.gov will show it, before the next release.',
  ],
  [
    'Facility data',
    'He wrote the first Drupal code that pulled facility data from the VA. It filled in the address, hours and phone number when an editor saved a facility page.',
  ],
  [
    'Feature switches',
    'Drupal holds the switches that turn new features of the public site on and off. Two teams can then release one feature together.',
  ],
  [
    'Menus',
    'He built the part that sends every site menu from Drupal to the public site.',
  ],
  [
    'Editor access',
    'He extended section access to all content types. Editors can change only the pages in their own section.',
  ],
];

const VaGov = () => (
  <Shell
    title="VA.gov case study | Paragon Software Solutions"
    description="How Ethan Teague helped build the Drupal content system behind VA.gov, with releases, previews and facility data."
  >
    <Block className="pt-20 pb-12">
      <h1 className="max-w-3xl text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
        The content system behind VA.gov
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed">
        VA offices across the country write in one Drupal system. A separate
        build turns that content into the public pages. Ethan Teague worked on
        the Drupal side for almost four years, before he started Paragon.
      </p>
    </Block>

    <Block className="pt-0" label="Facts">
      <dl className="divide-y divide-slate-200 border-y border-slate-200">
        {facts.map(([name, text]) => (
          <div key={name} className="py-3 md:grid md:grid-cols-4 md:gap-6">
            <dt className="font-semibold text-slate-900">{name}</dt>
            <dd className="text-slate-700 md:col-span-3">{text}</dd>
          </div>
        ))}
      </dl>
    </Block>

    <Block
      className="bg-slate-50 border-y border-slate-200"
      label="How a page goes live"
    >
      <Heading>How a page goes live</Heading>
      <ol className="mt-8 grid gap-px overflow-hidden rounded border border-slate-300 bg-slate-300 md:grid-cols-4">
        {path.map(([name, text]) => (
          <li key={name} className="bg-white p-5">
            <p className="font-semibold text-slate-900">{name}</p>
            <p className="mt-1 text-slate-600">{text}</p>
          </li>
        ))}
      </ol>
    </Block>

    <Block label="What Ethan built">
      <Heading>What Ethan built</Heading>
      <dl className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
        {built.map(([name, text]) => (
          <div key={name}>
            <dt className="font-semibold text-slate-900">{name}</dt>
            <dd className="mt-1 text-slate-700 leading-relaxed">{text}</dd>
          </div>
        ))}
      </dl>
    </Block>

    <ContactBand heading="Do your editors need a preview or a simpler release? Ask us." />
  </Shell>
);

export default VaGov;
