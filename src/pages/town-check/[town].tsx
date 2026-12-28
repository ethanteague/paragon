import { GetStaticPaths, GetStaticProps } from 'next';
import Link from 'next/link';

import { PriceList } from '../../components/PriceList';
import { ReportForm } from '../../components/ReportForm';
import {
  Block,
  ContactBand,
  EMAIL,
  Heading,
  linkClass,
  Shell,
} from '../../components/Shell';
import { prices, priceWords } from '../../content/prices';
import { AppConfig } from '../../utils/AppConfig';
import { mailtoLink } from '../../utils/siteCheck';
import {
  CatalogueEntry,
  count,
  dateWords,
  foundWords,
  slugOf,
  statePath,
  TOWN_PAGES_INDEXED,
  townPath,
  TownSite,
} from '../../utils/townCheck';
import { loadLookup, loadSummary, loadTown } from '../../utils/townCheckData';

type Props = {
  site: TownSite;
  stateCode: string;
  stateName: string;
  how: string;
  notLookedAt: string;
  catalogue: Record<string, CatalogueEntry>;
  limits: string;
  dateLarge: string;
  dateSmall: string;
};

const Town = ({
  site,
  stateCode,
  stateName,
  how,
  notLookedAt,
  catalogue,
  limits,
  dateLarge,
  dateSmall,
}: Props) => {
  const kinds = site.findings.length;
  const drupal = site.platform === 'Drupal';
  const identified =
    site.platform !== 'Not identified' &&
    site.platform !== 'Another platform (not named)';
  const sentence = `An automated check of ${site.what} found ${foundWords(
    site
  )}.`;
  const resultAddress = `${AppConfig.url}${townPath(site.domain)}/`;
  const reportLines = [
    `Website: ${site.name}, ${site.domain}`,
    sentence,
    ...site.findings.map((finding) => `- ${finding.title}: ${finding.places}`),
    `Tool: ${site.tool}. Check run on ${dateWords(site.run)}.`,
    `Result page: ${resultAddress}`,
  ];
  const correct = mailtoLink(
    EMAIL,
    `Town check: correct or remove ${site.domain}`,
    [
      `Website: ${site.name}, ${site.domain}`,
      `Result page: ${resultAddress}`,
      '',
      'What is wrong, why the result should be removed, or what you want to know: ',
    ]
  );

  return (
    <Shell
      title={`${site.name}: website check | Paragon`}
      description={`Automated accessibility check of ${site.domain}: what was checked, when, and what was found.`}
      noindex={!TOWN_PAGES_INDEXED}
    >
      <Block className="pt-12 pb-12">
        <p className="text-sm text-slate-600">
          <Link href="/town-check">
            <a className="inline-block py-1 underline underline-offset-4">
              Find your town
            </a>
          </Link>{' '}
          /{' '}
          <Link href={statePath(stateCode)}>
            <a className="inline-block py-1 underline underline-offset-4">
              {stateName}
            </a>
          </Link>
        </p>
        <h1 className="mt-6 max-w-3xl text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
          {site.name}: website check
        </h1>
        <p className="mt-4 break-words text-lg text-slate-600">
          {stateName}, {site.domain}
        </p>

        <div className="mt-8 max-w-3xl rounded border border-slate-900 bg-white p-6">
          <p className="text-xl text-slate-900 leading-relaxed">
            An automated check of {site.what} found{' '}
            <strong>{foundWords(site)}</strong>.
          </p>
          <p className="mt-3 text-sm text-slate-600">
            Tool: {site.tool}. Check run on {dateWords(site.run)}.
          </p>
        </div>

        {site.rule_date ? (
          <p className="mt-6 max-w-2xl text-slate-700">
            The federal rule date for a government of this size is{' '}
            <strong className="text-slate-900">{site.rule_date}</strong>.
            Population class used: {site.pop_class.toLowerCase()}.{' '}
            <Link href="/ada-title-ii">
              <a className={linkClass}>Read about the rule</a>
            </Link>
          </p>
        ) : (
          <p className="mt-6 max-w-2xl text-slate-700">
            The federal rule date is {dateLarge} for governments serving 50,000
            people or more, and {dateSmall} for smaller ones. The population
            served by this site was not matched, so the page does not say which
            applies.{' '}
            <Link href="/ada-title-ii">
              <a className={linkClass}>Read about the rule</a>
            </Link>
          </p>
        )}
      </Block>

      <Block
        className="bg-slate-50 border-y border-slate-200"
        label="What the check found"
      >
        <Heading>What the check found</Heading>
        {kinds === 0 ? (
          <p className="mt-4 max-w-2xl text-slate-700">
            Nothing was found by the rules that were run. That is a good sign
            for those rules, and only for those rules.
          </p>
        ) : (
          <ol className="mt-6 max-w-3xl space-y-4">
            {site.findings.map((finding) => {
              const words = catalogue[finding.title];
              return (
                <li
                  key={finding.title}
                  className="rounded border border-slate-300 bg-white p-6"
                >
                  <h3 className="font-semibold text-slate-900">
                    {finding.title}{' '}
                    <span className="font-normal text-slate-600">
                      ({count(finding.places, 'place', 'places')})
                    </span>
                  </h3>
                  {words && (
                    <>
                      <p className="mt-2 text-slate-700">{words.means}</p>
                      <p className="mt-2 text-slate-700">
                        <strong className="text-slate-900">The fix:</strong>{' '}
                        {words.fix}
                      </p>
                      <p className="mt-2 text-slate-700">
                        <strong className="text-slate-900">
                          Who can do it:
                        </strong>{' '}
                        {words.who}.
                      </p>
                    </>
                  )}
                  <p className="mt-2 break-words text-sm text-slate-600">
                    {finding.rules.length === 1 ? 'Rule name' : 'Rule names'} in
                    the tool: {finding.rules.join(', ')}
                  </p>
                </li>
              );
            })}
          </ol>
        )}
      </Block>

      <Block label="What was checked">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <Heading>What was checked</Heading>
            {(site.page_kind === 'other' || site.page_kind === 'subhome') && (
              <p className="mt-4 text-slate-700">
                The archive had no usable copy of the home page, so the page
                checked is another page of the site.
                {site.page_withheld ? '' : ' It is named below.'}
              </p>
            )}
            {site.page_kind === 'redirect_target' && (
              <p className="mt-4 text-slate-700">
                The home page address passes visitors on to another address. The
                page at that address is the one checked.
                {site.page_withheld ? '' : ' It is named below.'}
              </p>
            )}
            {site.page_withheld && (
              <p className="mt-4 break-words text-slate-700">
                Site: {site.page}. The full address of the page is left out
                here, because a page address can hold a person&apos;s name. Ask
                with the link under &quot;About this check&quot; and Ethan sends
                it.
              </p>
            )}
            {site.page && !site.page_withheld && (
              <p className="mt-4 break-words text-slate-700">
                Page:{' '}
                <a
                  href={site.page}
                  rel="nofollow noopener"
                  className={linkClass}
                >
                  {site.page}
                </a>
              </p>
            )}
            <p className="mt-4 text-slate-700">How: {how}.</p>
            <p className="mt-4 text-slate-700">
              Website platform seen in the page: {site.platform}.
            </p>
          </div>
          <div>
            <Heading>What was not checked</Heading>
            {notLookedAt && (
              <p className="mt-4 text-slate-700">
                Not looked at in this check: {notLookedAt}.
              </p>
            )}
            <p className="mt-4 text-slate-700">
              The other pages of the site, its PDF files, and everything that
              only a person can test, such as the keyboard and a screen reader.
            </p>
            <p className="mt-4 text-slate-700">{limits}</p>
          </div>
        </div>
      </Block>

      <Block
        className="bg-slate-50 border-y border-slate-200"
        label="Next step"
      >
        <Heading>One next step</Heading>
        <p className="mt-4 max-w-2xl text-slate-700">
          Send this page to whoever maintains your website. The fixes above are
          written for them.
        </p>
        <p className="mt-4 max-w-2xl text-slate-700">
          For a fuller picture, run the free check on your live home page. It
          takes about a minute and uses Google Lighthouse in a browser, so it
          also covers rules that need the page&apos;s styles, such as color
          contrast.
        </p>
        <p className="mt-3">
          <a href={`/check/?url=${site.domain}`} className={linkClass}>
            Run the free check on {site.domain}
          </a>
        </p>

        <div className="mt-8 max-w-3xl rounded border border-slate-900 bg-white p-6">
          <h3 className="text-xl font-semibold text-slate-900">Fixed prices</h3>
          {drupal && (
            <>
              <p className="mt-3 max-w-2xl text-slate-700">
                This site looks like Drupal. Ethan checks and fixes
                accessibility problems on Drupal sites for fixed prices.
              </p>
              <PriceList
                items={
                  stateCode === 'tx'
                    ? [prices.check, prices.fix, prices.texas, prices.care]
                    : [prices.check, prices.fix, prices.care]
                }
              />
              <p className="mt-4 max-w-2xl text-slate-700">
                You get the exact price in writing after a free look at the
                site, and you decide then.
              </p>
            </>
          )}
          {!drupal && (
            <>
              <PriceList items={[prices.check]} />
              <p className="mt-4 max-w-2xl text-slate-700">
                The fixed-price accessibility fix ({priceWords(prices.fix)}) is
                for Drupal sites.{' '}
                {identified
                  ? `This site looks like ${site.platform}, not Drupal.`
                  : 'The check could not tell what this site runs on.'}{' '}
                You can still ask. Ethan tells you plainly if he can help, and
                what to ask your web company if he cannot.
              </p>
            </>
          )}
          <p className="mt-3 max-w-2xl text-slate-700">
            Fillable PDF forms are $10 a page on any kind of site.{' '}
            <Link href="/ada-title-ii">
              <a className={linkClass}>See what we check and fix</a>
            </Link>
          </p>
          <ReportForm
            subject={`Town check: ${site.domain}`}
            ask="Please look at this website and tell me what a fix would involve."
            lines={reportLines}
            button="Write the email"
            organization={site.name}
          />
        </div>
      </Block>

      <Block label="About this check">
        <Heading>About this check</Heading>
        <dl className="mt-6 max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
          <div className="py-5">
            <dt className="font-semibold text-slate-900">
              This is not our website, a finding is wrong, or we have a question
            </dt>
            <dd className="mt-1 text-slate-700 leading-relaxed">
              <a href={correct} className={linkClass}>
                Write to Ethan about {site.domain}
              </a>
              . A wrong result is corrected or removed.
            </dd>
          </div>
          <div className="py-5">
            <dt className="font-semibold text-slate-900">
              How much does a check of one page find?
            </dt>
            <dd className="mt-1 text-slate-700 leading-relaxed">
              Only part of what a full review finds. A full review covers every
              kind of page, and a person tests the keyboard, a screen reader and
              the PDF files.
            </dd>
          </div>
          <div className="py-5">
            <dt className="font-semibold text-slate-900">Who ran it?</dt>
            <dd className="mt-1 text-slate-700 leading-relaxed">
              Paragon Software Solutions. Nobody asked us to run it and nobody
              paid for it.{' '}
              <Link href="/town-check">
                <a className={linkClass}>Read the method and its limits</a>
              </Link>
            </dd>
          </div>
        </dl>
      </Block>

      <ContactBand heading="Want a person to look at your site? Send us your web address." />
    </Shell>
  );
};

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: loadLookup().map(([, domain]) => ({
    params: { town: slugOf(domain) },
  })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const found = loadTown(String(params && params.town));
  if (!found) {
    return { notFound: true };
  }
  const summary = loadSummary();
  const method = summary.methods.find(
    (entry) => entry.key === found.site.method
  );
  const catalogue: Record<string, CatalogueEntry> = {};
  found.site.findings.forEach((finding) => {
    const entry = summary.catalogue[finding.title];
    if (entry) {
      catalogue[finding.title] = entry;
    }
  });
  return {
    props: {
      site: found.site,
      stateCode: found.state.code,
      stateName: found.state.name,
      how: method ? method.label : found.site.tool,
      notLookedAt: method ? method.not_checked_note : '',
      catalogue,
      limits: summary.limits,
      dateLarge: summary.rule.date_50000_or_more,
      dateSmall: summary.rule.date_under_50000,
    },
  };
};

export default Town;
