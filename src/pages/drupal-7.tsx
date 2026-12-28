import { Questions } from '../components/Questions';
import {
  Block,
  Bullets,
  ContactBand,
  Heading,
  Shell,
  Steps,
} from '../components/Shell';
import { prices } from '../content/prices';
import { drupalSevenQuestions } from '../content/questions';
import { questions, service } from '../utils/schema';

const steps = [
  ['Send your web address', 'An email with a link is enough.'],
  [
    'Free look',
    'We check your content, your forms and your custom code, and tell you what the move involves.',
  ],
  [
    'One price in writing',
    'You see the price and the dates before you decide.',
  ],
  [
    'Move, then support',
    'You check a test copy first. Then the new site goes live, and we look after it.',
  ],
];

const included = [
  'A rebuild on Drupal 11 with your content, your files and your web addresses',
  'The same look as today',
  'A test copy that you check before anything changes',
  'Security updates and fixes after the move',
];

const DrupalSeven = () => (
  <Shell
    title="Drupal 7 on Pantheon after January 5, 2027 | Paragon"
    schema={[
      service({
        name: 'Drupal 7 to Drupal 11 move with yearly support',
        description:
          'A rebuild of a Drupal 7 site on Drupal 11 for one flat price, then security updates and fixes for a flat yearly price.',
        path: '/drupal-7/',
      }),
      questions(drupalSevenQuestions),
    ]}
    description="Pantheon promises free security updates for Drupal 7 through January 5, 2027. See what changes after that date and what a move to Drupal 11 takes."
  >
    <Block className="pt-20 pb-12">
      <h1 className="max-w-3xl text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
        Free Drupal 7 updates at Pantheon run through January 5, 2027
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed">
        Drupal itself stopped supporting Drupal 7 on January 5, 2025. Since then
        Pantheon has given its customers free security updates. It promises them
        through January 5, 2027. Your site keeps running after that, but new
        security holes can stay open.
      </p>
      <p className="mt-6 max-w-2xl text-slate-700">
        <a
          className="font-medium text-primary-700 underline underline-offset-4"
          href="https://docs.pantheon.io/supported-drupal"
        >
          Read what Pantheon says about Drupal 7
        </a>
      </p>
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
          <p className="mt-4 text-slate-700">
            The move has one flat price. It depends on your content, your forms
            and your custom code, so we look at the site first. You get the
            price in writing before you decide.
          </p>
          <p className="mt-3 text-slate-700">
            After the move, support is {prices.care.amount} a year for most
            sites. You keep your hosting, your code and your content.
          </p>
        </div>
      </div>
    </Block>

    <Block label="Why now">
      <Heading>Why Drupal 11, and why now</Heading>
      <p className="mt-4 max-w-2xl text-slate-700">
        Drupal 11 is the last version that can import a Drupal 7 site. Drupal 12
        came out on December 11, 2026, and it can&apos;t do that any more.
        Drupal 11 is supported until 2028. After that, a move means much more
        work by hand.{' '}
        <a
          className="font-medium text-primary-700 underline underline-offset-4"
          href="https://www.drupal.org/node/3223395"
        >
          Read the Drupal notice about the import
        </a>
      </p>
    </Block>

    <Block
      className="bg-slate-50 border-y border-slate-200"
      label="How it works"
    >
      <Heading>How it works</Heading>
      <Steps items={steps} />
    </Block>

    <Block label="Questions">
      <Questions items={drupalSevenQuestions} />
    </Block>

    <ContactBand heading="Still on Drupal 7? Send us your web address." />
  </Shell>
);

export default DrupalSeven;
