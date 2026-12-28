import Link from 'next/link';

import { Questions } from '../components/Questions';
import {
  Block,
  Bullets,
  CheckButton,
  ContactBand,
  Heading,
  linkClass,
  Shell,
  Steps,
} from '../components/Shell';
import { prices } from '../content/prices';
import { drupalQuestions } from '../content/questions';
import { questions, service } from '../utils/schema';

const steps = [
  ['Send your web address', 'An email with a link is enough.'],
  [
    'Free look',
    'We check your version and your modules, and tell you what the move involves.',
  ],
  ['One price in writing', 'You see the yearly price before you decide.'],
  [
    'Move, then support',
    'We move the site to Drupal 11, then look after it for the year.',
  ],
];

const included = [
  'The move to Drupal 11, tested on a copy of your site first',
  'Security updates all year',
  'Fixes when something breaks',
  'Direct contact with the developer who does the work',
];

const dates = [
  ['Drupal 10', 'December 11, 2026'],
  ['Drupal 9', 'November 2023'],
  ['Drupal 8', 'November 2021'],
  ['Drupal 7', 'January 2025'],
];

const DrupalTen = () => (
  <Shell
    title={`Drupal 10 to Drupal 11 upgrade, ${prices.care.amount} a year | Paragon`}
    schema={[
      service({
        name: 'Drupal 10 to Drupal 11 upgrade with yearly support',
        description:
          'A move to Drupal 11, security updates and fixes for one flat yearly price.',
        path: '/drupal-10/',
        price: { amount: 9600, unit: 'year' },
      }),
      questions(drupalQuestions),
    ]}
    description="Support for Drupal 10 ended on December 11, 2026. We move your site to Drupal 11 and support it for a flat yearly price."
  >
    <Block className="pt-20 pb-12">
      <h1 className="max-w-3xl text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
        Support for Drupal 10 ended on December 11
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed">
        Your site still works, but new security holes in Drupal 10 stay open. We
        move your site to Drupal 11, keep it updated and fix what breaks.
      </p>
      <p className="mt-6 max-w-2xl text-slate-700">
        On December 16, 2026, Drupal made one exception. Version 10.6.24 closes
        a critical hole in the JSON:API module, and attackers already use that
        hole. If your site has the module, install the update now, or turn the
        module off until you can.{' '}
        <a
          className="font-medium text-primary-700 underline underline-offset-4"
          href="https://www.drupal.org/sa-core-2026-020"
        >
          Read the Drupal security notice
        </a>
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
        <CheckButton />
        <p className="text-slate-700">
          The free check shows which Drupal version your site looks like.
        </p>
      </div>
    </Block>

    <Block
      className="bg-slate-50 border-y border-slate-200"
      label="What you get and price"
    >
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <Heading>What you get</Heading>
          <Bullets items={included} />
        </div>
        <div>
          <Heading>Price</Heading>
          <p className="mt-4 text-4xl font-semibold text-slate-900">
            {prices.care.amount}{' '}
            <span className="text-lg font-normal text-slate-600">a year</span>
          </p>
          <p className="mt-3 text-slate-700">
            That&apos;s a flat price for most sites, with the move to Drupal 11
            included. You keep your hosting, your code and your content. New
            features and redesigns have their own price.
          </p>
          <p className="mt-3 text-slate-700">
            A site with a lot of custom code can cost more. We tell you the
            price before you decide.
          </p>
        </div>
      </div>
    </Block>

    <Block label="How it works">
      <Heading>How it works</Heading>
      <Steps items={steps} />
    </Block>

    <Block
      className="bg-slate-50 border-y border-slate-200"
      label="End of support dates"
    >
      <Heading>When support ended</Heading>
      <dl className="mt-4 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
        {dates.map(([version, date]) => (
          <div key={version}>
            <dt className="font-semibold text-slate-900">{version}</dt>
            <dd className="text-slate-600">{date}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 max-w-2xl text-slate-600">
        We move Drupal 8 and 9 sites on the same plan. A Drupal 7 site needs a
        rebuild, so it has its own price.{' '}
        <Link href="/drupal-7">
          <a className="font-medium text-primary-700 underline underline-offset-4">
            Read about Drupal 7
          </a>
        </Link>
      </p>
      <p className="mt-3 max-w-2xl text-slate-600">
        Public bodies also have a date for accessibility: April 26, 2027 for
        governments that serve 50,000 people or more.{' '}
        <Link href="/ada-title-ii">
          <a className={linkClass}>Read about the ADA web rule</a>
        </Link>
      </p>
    </Block>

    <Block label="Questions">
      <Questions items={drupalQuestions} />
    </Block>

    <ContactBand heading="Not sure which version you run? Send us your web address." />
  </Shell>
);

export default DrupalTen;
