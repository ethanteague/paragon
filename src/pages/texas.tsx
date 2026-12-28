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
import { ADA_LARGE_DATE, ADA_SMALL_DATE } from '../content/check';
import { prices } from '../content/prices';
import { texasQuestions } from '../content/questions';
import { questions, service } from '../utils/schema';

const included = [
  'A check of every kind of page, in English and in Spanish if you have both, with a written plan',
  'Image descriptions, and titles and transcripts for video',
  'The right language code on each part of a page',
  'Keyboard use, focus outlines and tab order',
  'Contrast, heading order and the size of links and buttons',
  'A last test of everything, and a list that matches each fix to a line of your checklist',
];

const steps = [
  [
    'Check your home page free',
    'The free check takes a minute and shows where the automated problems are.',
  ],
  [
    'Free look',
    'Send your web address and the checklist that your agency uses. We tell you what the fix involves.',
  ],
  ['One price in writing', 'You see the price before you decide.'],
  [
    'Fix, then show',
    'We fix a copy of the site first. Your staff approve the new words. Then the fixes go live.',
  ],
];

const Texas = () => (
  <Shell
    title="Accessibility fixes for Texas public Drupal sites | Paragon"
    schema={[
      service({
        name: 'Accessibility package for Texas public Drupal sites',
        description:
          'A check of a Drupal site against WCAG 2.1 AA and the fixes that go with it, matched to the checklist of the agency, for one fixed price.',
        path: '/texas/',
      }),
      questions(texasQuestions),
    ]}
    description="A fixed-price accessibility package for Drupal sites of Texas state agencies, public universities and local governments: what we check, what we fix and which rules apply."
  >
    <Block className="pt-20 pb-12">
      <h1 className="max-w-3xl text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
        Accessibility fixes for Texas public Drupal sites
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed">
        A Texas public website answers to state rules and to the federal ADA web
        rule. We check your Drupal site against WCAG 2.1 level AA, fix what we
        find and match each fix to a line of your checklist, for one fixed
        price.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <CheckButton label="Check your home page free" />
      </div>
    </Block>

    <Block className="bg-slate-50 border-y border-slate-200" label="Rules">
      <Heading>Two sets of rules</Heading>
      <div className="mt-6 grid gap-12 md:grid-cols-2">
        <div>
          <h3 className="font-semibold text-slate-900">Texas</h3>
          <p className="mt-2 text-slate-700">
            Title 1 of the Texas Administrative Code has chapter 206 for state
            websites and chapter 213 for electronic and information resources.
            They apply to state agencies and public universities.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-slate-900">Federal</h3>
          <p className="mt-2 text-slate-700">
            The ADA web rule sets WCAG 2.1 level AA for state and local
            governments. It starts on {ADA_LARGE_DATE} for governments that
            serve 50,000 people or more, and on {ADA_SMALL_DATE} for smaller
            ones. Cities, counties and school districts are local governments.{' '}
            <Link href="/ada-title-ii">
              <a className={linkClass}>Read about the rule</a>
            </Link>
          </p>
        </div>
      </div>
      <p className="mt-6 max-w-2xl text-slate-700">
        We are developers, not lawyers. Your accessibility coordinator or your
        counsel decides what your rules require.
      </p>
    </Block>

    <Block label="What you get and price">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <Heading>What the package includes</Heading>
          <Bullets items={included} />
        </div>
        <div>
          <Heading>Prices</Heading>
          <PriceList
            items={[prices.texas, prices.check, prices.fix, prices.care]}
          />
          <p className="mt-4 text-slate-700">
            The package price is for one site. We look at the site first, and
            you get the price in writing before you decide.
          </p>
          <p className="mt-3 text-slate-700">
            Fillable PDF forms are $10 a page, and you pay only for forms that
            need a fix.{' '}
            <Link href="/pdf-forms">
              <a className={linkClass}>Read about PDF forms</a>
            </Link>
          </p>
          <p className="mt-3 text-slate-700">
            Words need your approval. We draft the image descriptions and the
            transcripts, and your staff check them.
          </p>
        </div>
      </div>
    </Block>

    <Block
      className="bg-slate-50 border-y border-slate-200"
      label="How it works"
    >
      <Heading>How it works</Heading>
      <Steps items={steps} />
    </Block>

    <Block label="Work like this">
      <Heading>Work like this</Heading>
      <p className="mt-4 max-w-2xl text-slate-700">
        Ethan fixes accessibility problems in the templates and content of a
        state court system&apos;s Drupal site. He did the same for a group of
        university research lab sites, in many rounds of review. Most of this
        work was as a subcontractor to other firms.
      </p>
      <p className="mt-3 text-slate-700">
        <Link href="/work">
          <a className={linkClass}>See the work</a>
        </Link>
      </p>
    </Block>

    <Block className="bg-slate-50 border-t border-slate-200" label="Questions">
      <Questions items={texasQuestions} />
    </Block>

    <ContactBand heading="Have a Texas public site on Drupal? Send us your web address." />
  </Shell>
);

export default Texas;
