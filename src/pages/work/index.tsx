import Link from 'next/link';

import { Block, Bullets, ContactBand, Shell } from '../../components/Shell';
import { caseStudies } from '../../content/work';

const Work = () => (
  <Shell
    title="Drupal and AI case studies | Paragon Software Solutions"
    description="Case studies of Drupal builds, upgrades, migrations and support for government, courts, public health and universities."
  >
    <Block className="pt-20 pb-12">
      <h1 className="max-w-3xl text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
        Drupal and AI case studies
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed">
        Most of our contracts keep client names private, so most of these have
        no name. Ask us for references.
      </p>
    </Block>

    <Block className="pt-0">
      <div className="divide-y divide-slate-200 border-y border-slate-200">
        {caseStudies.map((c) => (
          <article
            key={c.slug}
            id={c.slug}
            className="py-12 grid gap-6 md:grid-cols-3 md:gap-10"
          >
            <div>
              <h2 className="text-xl font-semibold text-slate-900">{c.name}</h2>
              <p className="mt-1 text-sm text-slate-500">{c.kind}</p>
            </div>
            <div className="md:col-span-2">
              <h3 className="text-lg font-semibold text-slate-900">
                {c.title}
              </h3>
              <p className="mt-3 text-slate-700 leading-relaxed">{c.problem}</p>
              <Bullets items={c.work} />
              <p className="mt-4 text-slate-700 leading-relaxed">{c.result}</p>
              {c.more && (
                <p className="mt-4">
                  <Link href={c.more.href}>
                    <a className="font-medium text-primary-700 underline underline-offset-4">
                      {c.more.label}
                    </a>
                  </Link>
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </Block>

    <ContactBand heading="Have a project like one of these? Send a link and a short note." />
  </Shell>
);

export default Work;
