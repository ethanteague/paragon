import Link from 'next/link';

import { Block, ContactBand, Heading, Shell } from '../components/Shell';
import { MTC_URL } from '../content/approvals';
import { caseStudies } from '../content/work';
import { website } from '../utils/schema';

const services = [
  [
    'AI assistants and search',
    'Visitors ask in their own words, and the answer comes from your own pages.',
  ],
  [
    'AI for repeat work',
    'Agents that read documents, check content and draft text for your staff to approve.',
  ],
  [
    'Upgrades to Drupal 11',
    'From any older version, in your own code and on your own hosting.',
  ],
  ['Yearly support', 'Security updates and fixes for one flat price.'],
  [
    'New sites and custom work',
    'Content types, editor tools and modules that fit how your team works.',
  ],
  [
    'Migrations',
    'Content from Drupal, WordPress, SharePoint, .NET and plain HTML.',
  ],
  [
    'Connections to other systems',
    'Single sign-on, online stores, payments and scheduled data imports.',
  ],
  [
    'Accessibility',
    'Fixes for pages, templates and fillable PDF forms, to WCAG AA.',
  ],
];

const Index = () => (
  <Shell
    title="Drupal upgrades, support and AI | Paragon Software Solutions"
    schema={[website]}
    description="We move Drupal sites to Drupal 11, support them for a flat yearly price, and add AI that answers from your own content."
  >
    <Block className="pt-20 pb-20">
      <h1 className="max-w-4xl text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
        We keep Drupal websites safe, current and working.
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed">
        Support for Drupal 10 ended on December 11, 2026. We move your site to
        Drupal 11, then keep it updated and fix what breaks, for a flat yearly
        price.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/drupal-10">
          <a className="rounded border border-transparent bg-slate-900 px-5 py-3 font-medium text-white hover:bg-slate-700">
            Drupal 10 to 11
          </a>
        </Link>
        <Link href="/check">
          <a className="rounded border border-slate-300 px-5 py-3 font-medium text-slate-900 hover:border-slate-900">
            Check your site free
          </a>
        </Link>
        <Link href="/ai">
          <a className="rounded border border-slate-300 px-5 py-3 font-medium text-slate-900 hover:border-slate-900">
            AI for your site
          </a>
        </Link>
        <Link href="/work">
          <a className="rounded border border-slate-300 px-5 py-3 font-medium text-slate-900 hover:border-slate-900">
            See our work
          </a>
        </Link>
      </div>
      <p className="mt-6 max-w-2xl text-slate-700">
        Town or county? See what an automated check found on your website.{' '}
        <Link href="/town-check">
          <a className="font-medium text-primary-700 underline underline-offset-4">
            Find your town or county
          </a>
        </Link>
      </p>
    </Block>

    <Block className="bg-slate-50 border-y border-slate-200" label="Services">
      <Heading>What we do</Heading>
      <div className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
        {services.map(([title, text]) => (
          <div key={title}>
            <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
            <p className="mt-1 text-slate-600 leading-relaxed">{text}</p>
          </div>
        ))}
      </div>
      <p className="mt-10">
        <Link href="/services">
          <a className="font-medium text-primary-700 underline underline-offset-4">
            Everything we do
          </a>
        </Link>
      </p>
    </Block>

    <Block label="Work">
      <Heading>Work</Heading>
      <ul className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
        {caseStudies.map((c) => (
          <li key={c.slug} className="py-5 grid gap-1 md:grid-cols-3 md:gap-6">
            <div>
              <p className="font-semibold text-slate-900">{c.name}</p>
              <p className="text-sm text-slate-500">{c.kind}</p>
            </div>
            <p className="md:col-span-2 text-slate-700">
              <Link href={`/work#${c.slug}`}>
                <a className="underline decoration-slate-300 underline-offset-4 hover:decoration-slate-900">
                  {c.title}
                </a>
              </Link>
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-8 max-w-2xl text-slate-700">
        In May 2026, the Metropolitan Transportation Commission of the San
        Francisco Bay Area approved Paragon as one of 18 firms for its website
        support list, through June 2029.{' '}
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
      label="How we work"
    >
      <Heading>How we work</Heading>
      <div className="mt-8 grid gap-10 md:grid-cols-3">
        <div>
          <h3 className="font-semibold text-slate-900">
            You talk to a developer
          </h3>
          <p className="mt-2 text-slate-600">
            A developer answers your email. There are no account managers.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-slate-900">Flat prices</h3>
          <p className="mt-2 text-slate-600">
            You know the price before we start. You keep your code, your content
            and your hosting.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-slate-900">Easy to buy</h3>
          <p className="mt-2 text-slate-600">
            We&apos;re a small business in SAM.gov. Yearly support for most
            sites is under $10,000, which many public offices can buy without a
            bid.
          </p>
        </div>
      </div>
    </Block>

    <ContactBand heading="Have a Drupal site that needs work? Send a link and a short note." />
  </Shell>
);

export default Index;
