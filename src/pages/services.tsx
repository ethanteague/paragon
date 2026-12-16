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
    title="Services | Paragon Software Solutions"
    description="Drupal upgrades, yearly support, new sites, migrations, integrations, accessibility, search and hosting for public agencies, colleges and nonprofits."
  >
    <Block className="pt-20 pb-4">
      <h1 className="max-w-3xl text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
        Everything we do for a Drupal site
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed">
        We take full projects and small jobs. A first job can be one upgrade,
        one broken import or one form that a screen reader can&apos;t use.
      </p>
    </Block>

    <Block className="pt-10">
      <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
        {serviceGroups.map((g) => (
          <div key={g.title}>
            <h2 className="text-xl font-semibold text-slate-900">{g.title}</h2>
            <Bullets items={g.items} />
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
