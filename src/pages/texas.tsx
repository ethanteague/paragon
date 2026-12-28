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
import {
  fixCovers,
  prices,
  quotedSeparately,
  texasAdds,
} from '../content/prices';
import { texasQuestions } from '../content/questions';
import { questions, service } from '../utils/schema';

const included = [...fixCovers, texasAdds];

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
    'We fix a copy of the site first. You get the before and after report and the checklist write-up. Then we check once more.',
  ],
];

const Texas = () => (
  <Shell
    title="Accessibility fixes for Texas public Drupal sites | Paragon"
    schema={[
      service({
        name: 'Accessibility package for Texas public Drupal sites',
        description:
          'A fix of the accessibility issues in the theme and templates of one Texas public Drupal site, with a before and after report, one re-check and a write-up against the state checklist, for one fixed price.',
        path: '/texas/',
      }),
      questions(texasQuestions),
    ]}
    description="A fixed-price accessibility package for Drupal sites of Texas state agencies, public universities and local governments: what it covers, what is quoted separately and which rules apply."
  >
    <Block className="pt-20 pb-12">
      <h1 className="max-w-3xl text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
        Accessibility fixes for Texas public Drupal sites
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed">
        A Texas public website answers to state rules and to the federal ADA web
        rule. We fix the issues that an automated check and a keyboard walk find
        in the theme and templates of your Drupal site, and match each fix to a
        line of the state checklist, for one fixed price.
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
          <Heading>What the package covers</Heading>
          <Bullets items={included} />
          <h3 className="mt-8 font-semibold text-slate-900">
            Quoted separately
          </h3>
          <Bullets items={quotedSeparately} />
          <p className="mt-4 text-slate-700">
            These are not in the package price. Ask, and you get a price for
            each in writing.
          </p>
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
