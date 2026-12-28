import Link from 'next/link';

import { PriceList } from '../components/PriceList';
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
import { adaDates } from '../content/check';
import {
  checkCovers,
  fixCovers,
  prices,
  quotedSeparately,
} from '../content/prices';
import { adaQuestions } from '../content/questions';
import { questions, service } from '../utils/schema';

const steps = [
  [
    'Check your home page free',
    'The free check takes a minute and shows where the automated problems are.',
  ],
  [
    'Free look',
    'Send your web address. We look at your kinds of pages and tell you what the fix involves.',
  ],
  ['One price in writing', 'You see the price before you decide.'],
  [
    'Fix, then show',
    'We fix a copy of the site first. You get the before and after report: what we tested, what we fixed and what is left. Then we check once more.',
  ],
];

const AdaTitleTwo = () => (
  <Shell
    title="ADA web rule, April 26, 2027: accessibility fixes for Drupal sites | Paragon"
    schema={[
      service({
        name: 'Accessibility check and fix for public Drupal sites',
        description:
          'An accessibility check of a Drupal site against WCAG 2.1 AA, and a fix of the issues found in its theme and templates, for fixed prices.',
        path: '/ada-title-ii/',
      }),
      questions(adaQuestions),
    ]}
    description="The federal ADA web rule sets WCAG 2.1 AA for government websites from April 26, 2027. See what the fixed prices cover on a Drupal site and what is quoted separately."
  >
    <Block className="pt-20 pb-12">
      <h1 className="max-w-3xl text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
        The ADA web rule starts on April 26, 2027 for larger public bodies
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed">
        The Justice Department&apos;s rule under Title II of the ADA sets WCAG
        2.1 level AA for the websites and mobile apps of state and local
        governments. We check your Drupal site against it and fix the issues in
        its theme and templates, for fixed prices.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <CheckButton label="Check your home page free" />
      </div>
      <p className="mt-6 max-w-2xl text-slate-700">
        Town or county? We ran an automated check on a number of town and county
        websites.{' '}
        <Link href="/town-check">
          <a className={linkClass}>Find your town or county</a>
        </Link>
      </p>
    </Block>

    <Block className="bg-slate-50 border-y border-slate-200" label="Dates">
      <Heading>Two dates</Heading>
      <dl className="mt-4 grid gap-6 sm:grid-cols-2">
        {adaDates.map(([date, who]) => (
          <div key={date}>
            <dt className="text-xl font-semibold text-slate-900">{date}</dt>
            <dd className="text-slate-700">{who}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 max-w-2xl text-slate-700">
        In April 2026 the department moved both dates back by one year. The duty
        to make public services usable for people with disabilities is older
        than the rule. We are developers, not lawyers, so ask your counsel which
        date applies to you.
      </p>
    </Block>

    <Block label="What we check and fix">
      <div className="grid gap-12 md:grid-cols-3">
        <div>
          <Heading>What the check covers</Heading>
          <Bullets items={checkCovers} />
          <p className="mt-4 text-slate-700">
            We run these tests on our own site too.{' '}
            <Link href="/accessibility">
              <a className={linkClass}>See how we test this site</a>
            </Link>
          </p>
        </div>
        <div>
          <Heading>What the fix covers</Heading>
          <Bullets items={fixCovers} />
          <p className="mt-4 text-slate-700">
            Tests don&apos;t find everything, and nobody can promise a site with
            no problems. The report says what we tested, what we fixed and what
            is left.
          </p>
        </div>
        <div>
          <Heading>Quoted separately</Heading>
          <Bullets items={quotedSeparately} />
          <p className="mt-4 text-slate-700">
            These are not in the prices below. Ask, and you get a price for each
            in writing.
          </p>
        </div>
      </div>
    </Block>

    <Block className="bg-slate-50 border-y border-slate-200" label="Price">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <Heading>Prices</Heading>
          <PriceList
            items={[prices.check, prices.fix, prices.texas, prices.care]}
          />
          <p className="mt-4 text-slate-700">
            The price of the fix depends on how many templates your site has, so
            we look at the site first. You get the exact price in writing before
            you decide.
          </p>
          <p className="mt-3 text-slate-700">
            Fillable PDF forms are $10 a page, and you pay only for forms that
            need a fix.{' '}
            <Link href="/pdf-forms">
              <a className={linkClass}>Read about PDF forms</a>
            </Link>
          </p>
          <p className="mt-3 text-slate-700">
            <Link href="/drupal-10">
              <a className={linkClass}>Read about the care plan</a>
            </Link>
          </p>
        </div>
        <div>
          <Heading>Work like this</Heading>
          <p className="mt-4 text-slate-700">
            Ethan fixes accessibility problems in the templates and content of a
            state court system&apos;s Drupal site. He did the same for a group
            of university research lab sites, in many rounds of review. Most of
            this work was as a subcontractor to other firms.
          </p>
          <p className="mt-3 text-slate-700">
            <Link href="/work">
              <a className={linkClass}>See the work</a>
            </Link>
          </p>
        </div>
      </div>
    </Block>

    <Block label="How it works">
      <Heading>How it works</Heading>
      <Steps items={steps} />
    </Block>

    <Block className="bg-slate-50 border-t border-slate-200" label="Questions">
      <Questions items={adaQuestions} />
    </Block>

    <ContactBand heading="Want a person to look at your site? Send us your web address." />
  </Shell>
);

export default AdaTitleTwo;
