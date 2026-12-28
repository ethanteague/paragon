import { GetStaticPaths, GetStaticProps } from 'next';
import Link from 'next/link';

import {
  Block,
  ContactBand,
  linkClass,
  Shell,
} from '../../../components/Shell';
import {
  count,
  dateWords,
  StateSummary,
  TOWN_PAGES_INDEXED,
  townPath,
} from '../../../utils/townCheck';
import { loadState, loadSummary } from '../../../utils/townCheckData';

type Row = { domain: string; name: string; kinds: number; saved: string };

type Props = {
  name: string;
  rows: Row[];
  methods: StateSummary['methods'];
  limits: string;
};

const State = ({ name, rows, methods, limits }: Props) => (
  <Shell
    title={`${name}: checked town and county websites | Paragon`}
    description={`Town and county websites checked in ${name}.`}
    noindex={!TOWN_PAGES_INDEXED}
  >
    <Block className="pt-12 pb-16">
      <p className="text-sm text-slate-600">
        <Link href="/town-check">
          <a className="inline-block py-1 underline underline-offset-4">
            Find your town
          </a>
        </Link>
      </p>
      <h1 className="mt-6 max-w-3xl text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
        {name}: checked websites
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed">
        {count(rows.length, 'site', 'sites')} checked. Pick one to read its
        result.
      </p>
      {methods.map((method) => (
        <p key={method.key} className="mt-3 max-w-2xl text-slate-700">
          An issue of at least one kind was found on {method.with_issue} sites (
          {method.short}).
        </p>
      ))}
      <p className="mt-3 max-w-2xl text-slate-700">{limits}</p>

      <table className="mt-10 w-full text-left text-slate-700">
        <caption className="sr-only">Checked websites in {name}</caption>
        <thead>
          <tr className="border-b border-slate-300 text-sm text-slate-600">
            <th scope="col" className="py-2 pr-4 font-medium">
              Government
            </th>
            <th
              scope="col"
              className="hidden py-2 pr-4 font-medium sm:table-cell"
            >
              Website
            </th>
            <th scope="col" className="py-2 pr-4 font-medium">
              Kinds of issue found
            </th>
            <th scope="col" className="py-2 font-medium">
              Date of the page checked
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {rows.map((row) => (
            <tr key={row.domain}>
              <th scope="row" className="py-3 pr-4 font-normal">
                <Link href={townPath(row.domain)}>
                  <a className={linkClass}>{row.name}</a>
                </Link>
                <span className="block break-all text-sm text-slate-600 sm:hidden">
                  {row.domain}
                </span>
              </th>
              <td className="hidden break-all py-3 pr-4 sm:table-cell">
                {row.domain}
              </td>
              <td className="py-3 pr-4">
                {row.kinds > 0 ? row.kinds : 'None found'}
              </td>
              <td className="py-3">{dateWords(row.saved)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Block>

    <ContactBand heading="Want a person to look at your site? Send us your web address." />
  </Shell>
);

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: loadSummary().states.map((state) => ({
    params: { state: state.code },
  })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const code = String(params && params.state);
  const state = loadState(code);
  const summary = loadSummary();
  const entry = summary.states.find((item) => item.code === code);
  if (!state || !entry) {
    return { notFound: true };
  }
  return {
    props: {
      name: state.name,
      rows: state.sites.map((site) => ({
        domain: site.domain,
        name: site.name,
        kinds: site.findings.length,
        saved: site.saved,
      })),
      methods: entry.methods,
      limits: summary.limits,
    },
  };
};

export default State;
