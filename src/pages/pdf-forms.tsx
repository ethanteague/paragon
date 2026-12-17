import { Questions } from '../components/Questions';
import {
  Block,
  Bullets,
  ContactBand,
  Heading,
  Shell,
  Steps,
} from '../components/Shell';
import { pdfQuestions } from '../content/questions';
import { questions, service } from '../utils/schema';

const steps = [
  [
    'Free scan',
    'Send us the link to your forms page. We check every fillable PDF on it.',
  ],
  [
    'Report',
    'You get a list of the forms with unnamed fields and a page count for each.',
  ],
  [
    'Free sample',
    'We fix one form of your choice at no cost, so you can test it first.',
  ],
  [
    'Fix the rest',
    'You get the same forms back, with the same look and the same field names.',
  ],
];

const fixes = [
  'A clear name on each fillable field, so a screen reader says what goes in it',
  'A logical tab order through the fields',
  'Title, language and tags checked on each file',
  'A short change report for each form',
];

const PdfForms = () => (
  <Shell
    title="Accessible fillable PDF forms, $10 a page | Paragon"
    description="We fix fillable PDF forms so that a screen reader can name every field. One flat price for courts and public agencies, with a free scan and a free sample."
    schema={[
      service({
        name: 'Accessible fillable PDF forms',
        description:
          'Repair of fillable PDF forms so that a screen reader can name every field.',
        path: '/pdf-forms/',
        price: { amount: 10, unit: 'page' },
      }),
      questions(pdfQuestions),
    ]}
  >
    <Block className="pt-20 pb-12">
      <h1 className="max-w-3xl text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
        Fillable PDF forms that a screen reader can use
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed">
        Many court and agency forms have fields with no name, so a screen reader
        can&apos;t say what to type there. We checked more than 9,000 public
        court PDFs. Two out of three fillable forms had this problem.
      </p>
    </Block>

    <Block
      className="bg-slate-50 border-y border-slate-200"
      label="How it works"
    >
      <Heading>How it works</Heading>
      <Steps items={steps} />
    </Block>

    <Block label="What we fix and price">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <Heading>What we fix</Heading>
          <Bullets items={fixes} />
        </div>
        <div>
          <Heading>Price</Heading>
          <p className="mt-4 text-4xl font-semibold text-slate-900">
            $10{' '}
            <span className="text-lg font-normal text-slate-600">a page</span>
          </p>
          <p className="mt-3 text-slate-700">
            You pay only for forms that need a fix. Forms that are already fine
            cost nothing. You get one flat price before we start.
          </p>
          <p className="mt-3 text-slate-700">
            The federal ADA web rule covers these forms from April 26, 2027 for
            public bodies with 50,000 people or more, and from April 26, 2028
            for smaller ones.
          </p>
        </div>
      </div>
    </Block>

    <Block className="bg-slate-50 border-t border-slate-200" label="Questions">
      <Questions items={pdfQuestions} />
    </Block>

    <ContactBand heading="Send us your forms page link for a free scan." />
  </Shell>
);

export default PdfForms;
