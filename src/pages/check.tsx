import Link from 'next/link';

import {
  Block,
  Bullets,
  ContactBand,
  Heading,
  linkClass,
  Shell,
} from '../components/Shell';
import { SiteCheck } from '../components/SiteCheck';
import {
  adaDates,
  checkLimits,
  checkScope,
  supportDates,
} from '../content/check';
import { service } from '../utils/schema';

const Check = () => (
  <Shell
    title="Free website accessibility and Drupal version check | Paragon"
    description="Type a web address and see its Lighthouse accessibility score, the checks that failed in plain words, and if the site runs a Drupal version that is out of support."
    schema={[
      service({
        name: 'Free website accessibility and Drupal version check',
        description:
          'An automated check of one page with Google Lighthouse: the accessibility score, the failed checks and the Drupal version.',
        path: '/check/',
        price: { amount: 0, unit: 'check' },
      }),
    ]}
  >
    <SiteCheck />

    <Block label="What the check covers">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <Heading>What the check looks at</Heading>
          <Bullets items={checkScope} />
        </div>
        <div>
          <Heading>What it can&apos;t tell you</Heading>
          <Bullets items={checkLimits} />
          <p className="mt-4 text-slate-700">
            Automated tools find only part of accessibility problems. A person
            has to test the rest.{' '}
            <Link href="/ada-title-ii">
              <a className={linkClass}>See what a full check covers</a>
            </Link>
          </p>
          <p className="mt-4 text-slate-700">
            Town or county? Your website may have a result already.{' '}
            <Link href="/town-check">
              <a className={linkClass}>Find your town or county</a>
            </Link>
          </p>
        </div>
      </div>
    </Block>

    <Block className="bg-slate-50 border-y border-slate-200" label="Dates">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <Heading>The ADA web rule dates</Heading>
          <dl className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
            {adaDates.map(([date, who]) => (
              <div key={date} className="py-3">
                <dt className="font-semibold text-slate-900">{date}</dt>
                <dd className="text-slate-700">{who}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-slate-700">
            The rule sets WCAG 2.1 level AA for the websites of state and local
            governments.{' '}
            <Link href="/ada-title-ii">
              <a className={linkClass}>Read about the rule</a>
            </Link>
          </p>
        </div>
        <div>
          <Heading>Drupal support dates</Heading>
          <dl className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
            {supportDates.map(([version, status]) => (
              <div key={version} className="py-3 grid grid-cols-3 gap-4">
                <dt className="font-semibold text-slate-900">{version}</dt>
                <dd className="col-span-2 text-slate-700">{status}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-slate-700">
            <Link href="/drupal-10">
              <a className={linkClass}>Read about the move to Drupal 11</a>
            </Link>
          </p>
        </div>
      </div>
    </Block>

    <ContactBand heading="Want a person to look at your site? Send us your web address." />
  </Shell>
);

export default Check;
