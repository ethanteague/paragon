import Link from 'next/link';

import {
  Block,
  Bullets,
  ContactBand,
  Heading,
  Shell,
} from '../components/Shell';
import { serviceGroups, tools } from '../content/services';

const Services = () => (
  <Shell
    title="Drupal and AI services | Paragon Software Solutions"
    description="AI assistants and agents, new Drupal 11 sites, upgrades, yearly support, migrations, integrations, accessibility and hosting."
  >
    <Block className="pt-20 pb-4">
      <h1 className="max-w-3xl text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
        What we can do for you
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed">
        We take full projects and small jobs. A first job can be one upgrade,
        one AI test on your own content or one broken import.
      </p>
      <p className="mt-4 max-w-2xl text-slate-700">
        Do you run a web company with old Drupal client sites?{' '}
        <Link href="/web-companies">
          <a className="font-medium text-primary-700 underline underline-offset-4">
            See how we move them under your name
          </a>
        </Link>
      </p>
    </Block>

    <Block className="pt-10">
      <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
        {serviceGroups.map((g) => (
          <div key={g.title}>
            <h2 className="text-xl font-semibold text-slate-900">{g.title}</h2>
            <Bullets items={g.items} />
            {g.title === 'AI' && (
              <p className="mt-3">
                <Link href="/ai">
                  <a className="font-medium text-primary-700 underline underline-offset-4">
                    More about AI
                  </a>
                </Link>
              </p>
            )}
          </div>
        ))}
      </div>
    </Block>

    <Block
      className="bg-slate-50 border-y border-slate-200"
      label="Tools we know"
    >
      <Heading>Tools we know</Heading>
      <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
        {tools.map(([name, list]) => (
          <div key={name} className="py-3 md:grid md:grid-cols-4 md:gap-6">
            <dt className="font-semibold text-slate-900">{name}</dt>
            <dd className="text-slate-700 md:col-span-3">{list}</dd>
          </div>
        ))}
      </dl>
    </Block>

    <ContactBand heading="Tell us what your site needs." />
  </Shell>
);

export default Services;
