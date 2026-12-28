// Types and small helpers for the town check pages. The data comes from
// src/content/town-check, which a tool outside this repository writes.

import settings from '../content/town-check/settings.json';

// The one switch. See src/content/town-check/README.md.
export const TOWN_PAGES_INDEXED = settings.indexTownPages === true;

export type LookupRow = [name: string, domain: string, state: string];

export type Finding = {
  title: string;
  kind: string;
  places: number;
  rules: string[];
};

export type TownSite = {
  domain: string;
  slug: string;
  name: string;
  type: string;
  pop_class: string;
  rule_date: string;
  page: string;
  page_withheld: boolean;
  page_kind: string;
  saved: string;
  run: string;
  what: string;
  method: string;
  tool: string;
  platform: string;
  places: number;
  findings: Finding[];
};

export type StateFile = { code: string; name: string; sites: TownSite[] };

export type CatalogueEntry = {
  kind: string;
  means: string;
  fix: string;
  who: string;
};

export type CountRow = { label: string; sites: string };

export type GroupRow = {
  label: string;
  sites: number;
  with_issue: string;
  median_kinds: string;
};

export type Method = {
  key: string;
  label: string;
  short: string;
  tools: string[];
  not_checked_note: string;
  sites: number;
  pages_checked: number;
  pages_dated: string;
  with_issue: string;
  issue_kinds: CountRow[];
  spread: CountRow[];
  by_population_class: GroupRow[];
  by_rule_date: GroupRow[];
};

export type StateSummary = {
  code: string;
  name: string;
  sites: number;
  methods: { key: string; short: string; sites: number; with_issue: string }[];
};

export type Summary = {
  generated_at: string;
  built: string;
  sample: boolean;
  sites_checked: number;
  pages_checked: number;
  pages_dated_from: string;
  pages_dated_to: string;
  run_from: string;
  run_to: string;
  states_covered: number;
  small_group: number;
  methods: Method[];
  states: StateSummary[];
  could_not_check: { reason: string; sites: number }[];
  could_not_check_total: number;
  platform_only: number;
  left_out_other_types: number;
  left_out_sub_sites: number;
  unreadable_files: number;
  rule: {
    standard: string;
    date_50000_or_more: string;
    date_under_50000: string;
    source: string;
  };
  limits: string;
  notes: [string, string][];
  catalogue: Record<string, CatalogueEntry>;
};

// A dot in a path makes static hosts guess a file type, so the address of a
// town page uses the domain with dashes: cityofexample.gov is
// /town-check/cityofexample-gov/.
export const slugOf = (domain: string): string => domain.replace(/\./g, '-');

export const townPath = (domain: string): string =>
  `/town-check/${slugOf(domain)}`;

export const statePath = (code: string): string => `/town-check/state/${code}`;

export const count = (n: number, one: string, many: string): string =>
  `${n.toLocaleString('en-US')} ${n === 1 ? one : many}`;

export const dateWords = (iso: string): string => {
  const parts = iso.split('-').map((part) => parseInt(part, 10));
  const [year, month, day] = parts;
  if (!year || !month || !day) {
    return '';
  }
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  return `${months[month - 1]} ${day}, ${year}`;
};

// The sentence that says what was found, in the words of the generator.
export const foundWords = (site: TownSite): string =>
  site.findings.length > 0
    ? `${count(site.findings.length, 'kind', 'kinds')} of issue in ${count(
        site.places,
        'place',
        'places'
      )}`
    : 'no issue in what it looked at';
