import Link from 'next/link';

import { Questions } from '../components/Questions';
import {
  Block,
  Bullets,
  ContactBand,
  Heading,
  Shell,
  Steps,
} from '../components/Shell';
import { aiSafety, aiServices, aiSteps } from '../content/ai';
import { aiQuestions } from '../content/questions';
import { tools } from '../content/services';
import { questions, service } from '../utils/schema';

const aiTools = tools.find(([name]) => name === 'AI');

const Ai = () => (
  <Shell
    title="AI assistants and agents for public websites | Paragon"
    schema={[
      service({
        name: 'AI assistants and agents for public websites',
        description:
          'Help assistants, search, document reading and agents that use your own content.',
        path: '/ai/',
      }),
      questions(aiQuestions),
    ]}
    description="Help assistants, search, document reading and agents for public websites and the staff behind them, with answers from your own content."
  >
    <Block className="pt-20 pb-16">
      <h1 className="max-w-3xl text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
        AI that answers from your own content
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed">
        We add AI to public websites and to the staff work behind them. It uses
        your pages and documents, shows where an answer came from, and stays
        inside the limits you set.
      </p>
    </Block>

    <Block
      className="bg-slate-50 border-y border-slate-200"
      label="What we can build"
    >
      <Heading>What we can build</Heading>
      <div className="mt-8 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {aiServices.map(([title, text]) => (
          <div key={title}>
            <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
            <p className="mt-1 text-slate-600 leading-relaxed">{text}</p>
          </div>
        ))}
      </div>
    </Block>

    <Block label="How we keep it safe and what we have done">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <Heading>How we keep it safe</Heading>
          <Bullets items={aiSafety} />
        </div>
        <div>
          <Heading>What we&apos;ve done with it</Heading>
          <div className="mt-4 space-y-4 text-slate-700 leading-relaxed">
            <p>
              We checked 7,489 court PDFs for fields that a screen reader
              can&apos;t name. Then AI drafted the names for ten forms as a
              test, and all ten pass the standard check.{' '}
              <Link href="/work#court-forms">
                <a className="font-medium text-primary-700 underline underline-offset-4">
                  Read about the court forms
                </a>
              </Link>
            </p>
            <p>
              We&apos;ve worked on two help assistants for Drupal 11 sites. One
              uses a cloud model, and one runs on a local server.
            </p>
            {aiTools && (
              <p>
                <span className="font-semibold text-slate-900">
                  Tools we use.
                </span>{' '}
                {aiTools[1]}.
              </p>
            )}
          </div>
        </div>
      </div>
    </Block>

    <Block
      className="bg-slate-50 border-y border-slate-200"
      label="How a first project goes"
    >
      <Heading>How a first project goes</Heading>
      <Steps items={aiSteps} />
    </Block>

    <Block label="Questions">
      <Questions items={aiQuestions} />
    </Block>

    <ContactBand heading="Which questions does your staff answer every day? Send us a few." />
  </Shell>
);

export default Ai;
