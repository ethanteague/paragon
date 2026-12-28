import { GetStaticProps } from 'next';
import Link from 'next/link';

import { PriceList } from '../../components/PriceList';
import {
  Block,
  CheckButton,
  ContactBand,
  EMAIL,
  Heading,
  linkClass,
  Shell,
} from '../../components/Shell';
import { TownLookup } from '../../components/TownLookup';
import { prices } from '../../content/prices';
import { mailtoLink } from '../../utils/siteCheck';
import {
  count,
  CountRow,
  GroupRow,
  statePath,
  Summary,
  TOWN_PAGES_INDEXED,
} from '../../utils/townCheck';
import { loadSummary } from '../../utils/townCheckData';

type Props = { summary: Omit<Summary, 'catalogue'> };

const CountTable = ({
  caption,
  head,
  rows,
}: {
  caption: string;
  head: string;
  rows: CountRow[];
}) => (
  <table className="mt-6 w-full max-w-2xl text-left text-slate-700">
    <caption className="pb-2 text-left font-semibold text-slate-900">
      {caption}
    </caption>
    <thead>
      <tr className="border-b border-slate-300 text-sm text-slate-600">
        <th scope="col" className="py-2 pr-4 font-medium">
          {head}
        </th>
        <th scope="col" className="py-2 font-medium">
          Sites
        </th>
      </tr>
    </thead>
    <tbody className="divide-y divide-slate-200">
      {rows.map((row) => (
        <tr key={row.label}>
          <th scope="row" className="py-2 pr-4 font-normal">
            {row.label}
          </th>
          <td className="py-2 whitespace-nowrap">{row.sites}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

const GroupTable = ({
  caption,
  head,
  rows,
}: {
  caption: string;
  head: string;
  rows: GroupRow[];
}) => (
  <table className="mt-6 w-full max-w-2xl text-left text-slate-700">
    <caption className="pb-2 text-left font-semibold text-slate-900">
      {caption}
    </caption>
    <thead>
      <tr className="border-b border-slate-300 text-sm text-slate-600">
        <th scope="col" className="py-2 pr-4 font-medium">
          {head}
        </th>
        <th scope="col" className="py-2 pr-4 font-medium">
          Sites checked
        </th>
        <th scope="col" className="py-2 font-medium">
          With at least one issue found
        </th>
      </tr>
    </thead>
    <tbody className="divide-y divide-slate-200">
      {rows.map((row) => (
        <tr key={row.label}>
          <th scope="row" className="py-2 pr-4 font-normal">
            {row.label}
          </th>
          <td className="py-2 pr-4">{row.sites.toLocaleString('en-US')}</td>
          <td className="py-2">{row.with_issue}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

const TownCheck = ({ summary }: Props) => {
  const n = summary.sites_checked;
  const many = summary.methods.length > 1;
  const stateNames: Record<string, string> = {};
  summary.states.forEach((state) => {
    stateNames[state.code] = state.name;
  });
  const span =
    summary.pages_dated_from === summary.pages_dated_to
      ? summary.pages_dated_from
      : `${summary.pages_dated_from} to ${summary.pages_dated_to}`;
  const runs =
    summary.run_from === summary.run_to
      ? summary.run_from
      : `${summary.run_from} to ${summary.run_to}`;
  const correct = mailtoLink(EMAIL, 'Town check: correct or remove a result', [
    'Website (domain): ',
    'What is wrong, or why the result should be removed: ',
  ]);

  return (
    <Shell
      title="Town and county website check: find your result | Paragon"
      description="Look up the result of an automated accessibility check of your town or county website: what was checked, when, what was found and what was not looked at."
    >
      <Block className="pt-20 pb-12">
        <h1 className="max-w-3xl text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
          Find your town or county
        </h1>
        {n > 0 ? (
          <p className="mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed">
            {count(n, 'town and county website', 'town and county websites')}{' '}
            checked so far, in{' '}
            {count(summary.states_covered, 'state', 'states')}. Type a name or a
            web address. Each result says which page was checked, when, what was
            found and what was not looked at.
          </p>
        ) : (
          <p className="mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed">
            No sites have been checked yet. Results will appear here when the
            first checks are done.
          </p>
        )}
        {n > 0 && <TownLookup stateNames={stateNames} />}
      </Block>

      {n > 0 && (
        <Block
          className="bg-slate-50 border-y border-slate-200"
          label="Browse by state"
        >
          <Heading>Browse by state</Heading>
          <ul className="mt-6 grid grid-cols-2 gap-x-8 gap-y-1 text-slate-700 sm:grid-cols-3 md:grid-cols-4">
            {summary.states.map((state) => (
              <li key={state.code}>
                <Link href={statePath(state.code)}>
                  <a className="inline-block py-1 font-medium text-primary-700 underline underline-offset-4">
                    {state.name}
                  </a>
                </Link>{' '}
                <span className="text-sm text-slate-600">
                  {state.sites.toLocaleString('en-US')}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl text-slate-700">
            Not in the list? Your site has not been checked yet. You can run a
            check of your own home page now.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <CheckButton label="Check your home page free" />
          </div>
        </Block>
      )}

      {n > 0 && (
        <Block label="What the checks found">
          <Heading>What the checks found so far</Heading>
          <dl className="mt-6 grid max-w-2xl grid-cols-3 gap-6">
            <div>
              <dt className="text-slate-600">Sites checked</dt>
              <dd className="text-3xl font-semibold text-slate-900">
                {n.toLocaleString('en-US')}
              </dd>
            </div>
            <div>
              <dt className="text-slate-600">Pages checked</dt>
              <dd className="text-3xl font-semibold text-slate-900">
                {summary.pages_checked.toLocaleString('en-US')}
              </dd>
            </div>
            <div>
              <dt className="text-slate-600">States</dt>
              <dd className="text-3xl font-semibold text-slate-900">
                {summary.states_covered}
              </dd>
            </div>
          </dl>
          <p className="mt-4 text-sm text-slate-600">
            Date of the pages checked: {span}.
          </p>
          <p className="mt-6 max-w-2xl text-slate-700">
            <strong className="text-slate-900">Read this first.</strong>{' '}
            {summary.limits}
          </p>

          {summary.methods.map((method, index) => (
            <div key={method.key} className="mt-10">
              {many && (
                <h3 className="text-xl font-semibold text-slate-900">
                  Method {index + 1}: {method.short}
                </h3>
              )}
              <p className="mt-3 max-w-2xl text-slate-700">
                {count(method.sites, 'site', 'sites')},{' '}
                {count(method.pages_checked, 'page', 'pages')}. How:{' '}
                {method.label}. Date of the pages checked: {method.pages_dated}.
              </p>
              {method.not_checked_note && (
                <p className="mt-3 max-w-2xl text-slate-700">
                  <strong className="text-slate-900">
                    Not looked at by this method:
                  </strong>{' '}
                  {method.not_checked_note}.
                </p>
              )}
              <p className="mt-6 max-w-2xl text-xl text-slate-900">
                An issue of at least one kind was found on{' '}
                <strong>{method.with_issue}</strong> sites.
              </p>
              {method.issue_kinds.length > 0 ? (
                <CountTable
                  caption={`Kinds of issue found, of ${count(
                    method.sites,
                    'site',
                    'sites'
                  )}`}
                  head="Kind of issue"
                  rows={method.issue_kinds}
                />
              ) : (
                <p className="mt-4 text-slate-700">
                  No issue was found on any of these sites by the rules that
                  were run.
                </p>
              )}
              <CountTable
                caption={`How many kinds of issue per site, of ${count(
                  method.sites,
                  'site',
                  'sites'
                )}`}
                head="Per site"
                rows={method.spread}
              />
              <GroupTable
                caption="By population served"
                head="Population"
                rows={method.by_population_class}
              />
              <GroupTable
                caption="By federal rule date"
                head="Rule date"
                rows={method.by_rule_date}
              />
            </div>
          ))}
        </Block>
      )}

      <Block
        className="bg-slate-50 border-y border-slate-200"
        label="Method and limits"
      >
        <Heading>Method and limits</Heading>
        <ul className="mt-6 max-w-3xl list-disc space-y-3 pl-5 text-slate-700 marker:text-slate-400">
          {summary.notes.map(([lead, text]) => (
            <li key={lead || text}>
              {lead && <strong className="text-slate-900">{lead}. </strong>}
              {text}
            </li>
          ))}
          {many && (
            <li>
              Sites were checked by more than one method. The methods run
              different rules, so their results are shown apart and are never
              added together.
            </li>
          )}
        </ul>
        {summary.could_not_check_total > 0 && (
          <>
            <p className="mt-6 max-w-3xl text-slate-700">
              {summary.could_not_check_total.toLocaleString('en-US')} more sites
              could not be checked and are not counted above:
            </p>
            <ul className="mt-2 max-w-3xl list-disc space-y-1 pl-5 text-slate-700 marker:text-slate-400">
              {summary.could_not_check.map((row) => (
                <li key={row.reason}>
                  {row.reason}: {row.sites.toLocaleString('en-US')}
                </li>
              ))}
            </ul>
          </>
        )}
        <ul className="mt-4 max-w-3xl list-disc space-y-1 pl-5 text-slate-700 marker:text-slate-400">
          {summary.platform_only > 0 && (
            <li>
              {summary.platform_only.toLocaleString('en-US')} sites had their
              platform read but no accessibility check run. They have no result
              page yet.
            </li>
          )}
          {summary.left_out_sub_sites > 0 && (
            <li>
              {summary.left_out_sub_sites.toLocaleString('en-US')} scan files
              are for sub-sites of a town or county (an address in front of the
              registered one, such as a video or payments site) and are left
              out. A result page is for the registered address only.
            </li>
          )}
          {summary.left_out_other_types > 0 && (
            <li>
              {summary.left_out_other_types.toLocaleString('en-US')} scan files
              belong to other kinds of public body (state agencies, special
              districts and others) and are left out.
            </li>
          )}
          {summary.unreadable_files > 0 && (
            <li>
              {summary.unreadable_files.toLocaleString('en-US')} scan files
              could not be read and were skipped.
            </li>
          )}
        </ul>
        <p className="mt-6 text-sm text-slate-600">
          Page built {summary.built}.{runs ? ` Checks run ${runs}.` : ''}
        </p>
      </Block>

      <Block label="About this check">
        <Heading>About this check</Heading>
        <dl className="mt-6 max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
          <div className="py-5">
            <dt className="font-semibold text-slate-900">Who ran it?</dt>
            <dd className="mt-1 text-slate-700 leading-relaxed">
              Paragon Software Solutions, a Drupal and AI firm in Sarasota,
              Florida. Nobody asked us to run it and nobody paid for it. We fix
              accessibility problems on Drupal websites. We publish what the
              tool found so that a clerk can pass it to whoever maintains the
              site.
            </dd>
          </div>
          <div className="py-5">
            <dt className="font-semibold text-slate-900">
              Does a result say that our site meets the ADA rule, or
              doesn&apos;t?
            </dt>
            <dd className="mt-1 text-slate-700 leading-relaxed">
              No. {summary.limits}
            </dd>
          </div>
          <div className="py-5">
            <dt className="font-semibold text-slate-900">
              How much does a check of one page find?
            </dt>
            <dd className="mt-1 text-slate-700 leading-relaxed">
              Only part of what a full review finds. A full review covers every
              kind of page, and a person tests the keyboard, a screen reader and
              the PDF files.{' '}
              <Link href="/ada-title-ii">
                <a className={linkClass}>See what a full check covers</a>
              </Link>
            </dd>
          </div>
          <div className="py-5">
            <dt className="font-semibold text-slate-900">
              The result is wrong, or it is not our website. How do we get it
              corrected or removed?
            </dt>
            <dd className="mt-1 text-slate-700 leading-relaxed">
              <a href={correct} className={linkClass}>
                Write to Ethan with the web address
              </a>
              . The result will be corrected or removed. Each result page has
              the same link with the site filled in.
            </dd>
          </div>
          {!TOWN_PAGES_INDEXED && (
            <div className="py-5">
              <dt className="font-semibold text-slate-900">
                Can search engines find our result?
              </dt>
              <dd className="mt-1 text-slate-700 leading-relaxed">
                The result pages ask search engines not to list them.
              </dd>
            </div>
          )}
        </dl>
      </Block>

      <Block
        className="bg-slate-50 border-t border-slate-200"
        label="Fixed prices"
      >
        <Heading>Fixed prices</Heading>
        <PriceList
          items={[prices.check, prices.fix, prices.texas, prices.care]}
        />
        <p className="mt-4 max-w-2xl text-slate-700">
          The fix and the care plan are for Drupal sites. You get the exact
          price in writing after a free look at the site, and you decide then.{' '}
          <Link href="/ada-title-ii">
            <a className={linkClass}>See what we check and fix</a>
          </Link>
        </p>
      </Block>

      <ContactBand heading="Want a person to look at your site? Send us your web address." />
    </Shell>
  );
};

export const getStaticProps: GetStaticProps<Props> = async () => {
  const summary: Props['summary'] = { ...loadSummary() };
  delete (summary as Partial<Summary>).catalogue;
  return { props: { summary } };
};

export default TownCheck;
