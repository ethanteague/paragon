import { Questions } from '../components/Questions';
import {
  Block,
  Bullets,
  ContactBand,
  Heading,
  Shell,
  Steps,
} from '../components/Shell';
import { webCompanyQuestions } from '../content/questions';
import { questions, service } from '../utils/schema';

const steps = [
  ['Send your list', 'The public web addresses are enough to start.'],
  [
    'A price for each site',
    'We look at every site and sort the list into quick moves and harder ones.',
  ],
  [
    'One small site first',
    'You check the work on one site before you decide about the rest.',
  ],
  [
    'Then at your pace',
    'You choose the order. You put each site live, or we do it at a time that you choose.',
  ],
];

const included = [
  'The site on Drupal 11, with the same look, content and web addresses',
  'One flat price per site, in writing before we start',
  'A test copy that you check before anything changes',
  'Security updates after the move for a flat monthly price per site, if you want them',
];

const promises = [
  "We don't contact your clients",
  "Our name isn't on their sites",
  'The sites stay on your servers or with your host',
  'We can sign your confidentiality agreement',
];

const WebCompanies = () => (
  <Shell
    title="Drupal 11 moves for web companies | Paragon"
    schema={[
      service({
        name: 'Drupal 11 moves for web companies',
        description:
          'Moves of client sites from Drupal 7, 8, 9 or 10 to Drupal 11 under the name of the web company, for one flat price per site.',
        path: '/web-companies/',
      }),
      questions(webCompanyQuestions),
    ]}
    description="We move your client sites from Drupal 7, 8, 9 or 10 to Drupal 11 under your name, at a flat price per site. You keep the client."
  >
    <Block className="pt-20 pb-12">
      <h1 className="max-w-3xl text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
        We move your old Drupal client sites, and you keep the client
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed">
        Support for Drupal 7, 8, 9 and 10 has ended. If your web company still
        has client sites on these versions, we can move them to Drupal 11. We
        work under your name, at a flat price per site.
      </p>
    </Block>

    <Block
      className="bg-slate-50 border-y border-slate-200"
      label="What you get and what we promise"
    >
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <Heading>What you get</Heading>
          <Bullets items={included} />
        </div>
        <div>
          <Heading>Your client stays your client</Heading>
          <Bullets items={promises} />
        </div>
      </div>
    </Block>

    <Block label="How it works">
      <Heading>How it works</Heading>
      <Steps items={steps} />
    </Block>

    <Block className="bg-slate-50 border-t border-slate-200" label="Questions">
      <Questions items={webCompanyQuestions} />
    </Block>

    <ContactBand heading="Old Drupal sites on your client list? Send us the addresses." />
  </Shell>
);

export default WebCompanies;
