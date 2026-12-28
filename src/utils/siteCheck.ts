// Reads an answer of Google's PageSpeed Insights API (Lighthouse) and turns it
// into the plain report of the /check page. Nothing here talks to a server of
// ours. Every field of the answer can be missing, so every read has a fallback.

import { auditWords, groupWords, OTHER_GROUP } from '../content/check';

const PSI_ENDPOINT =
  'https://www.googleapis.com/pagespeedonline/v5/runPagespeed';

type Json = Record<string, unknown>;

const isObject = (value: unknown): value is Json =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
const asObject = (value: unknown): Json => (isObject(value) ? value : {});
const asArray = (value: unknown): unknown[] =>
  Array.isArray(value) ? value : [];
const asText = (value: unknown): string =>
  typeof value === 'string' ? value : '';

export type FailedCheck = {
  id: string;
  title: string;
  why: string;
  count: number;
  weight: number;
  examples: string[];
};

export type CheckGroup = {
  id: string;
  title: string;
  why: string;
  checks: FailedCheck[];
};

export type DrupalVersion = '7' | '8' | '8-10' | '10' | '10+' | '11+' | '8+';

export type Platform = {
  kind: 'drupal' | 'other' | 'unknown';
  version: DrupalVersion | null;
  name: string;
  supported: boolean | null;
  status: string;
  evidence: string[];
};

export type Report = {
  address: string;
  host: string;
  checkedOn: string;
  tool: string;
  score: number | null;
  groups: CheckGroup[];
  failed: number;
  places: number;
  passed: number;
  manual: number;
  platform: Platform;
};

export type Problem = 'quota' | 'unreachable' | 'timeout' | 'network' | 'other';

export type Outcome =
  | { ok: true; report: Report }
  | { ok: false; problem: Problem };

// Returns a full web address, or null when the text is not one.
export const cleanAddress = (input: string): string | null => {
  const text = input.trim();
  if (!text || /\s/.test(text)) {
    return null;
  }
  const full = /^https?:\/\//i.test(text) ? text : `https://${text}`;
  try {
    const url = new URL(full);
    const named = /^[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(url.hostname);
    if (!named || url.username || url.password) {
      return null;
    }
    url.hash = '';
    return url.href;
  } catch {
    return null;
  }
};

export const hostOf = (address: string): string => {
  try {
    return new URL(address).hostname.replace(/^www\./, '');
  } catch {
    return address;
  }
};

// The accessibility category gives the score and the checks. The other two
// carry the list of loaded files and of JavaScript libraries, which is where
// the signs of Drupal are.
export const psiUrl = (address: string, key?: string): string => {
  const parts = [
    `url=${encodeURIComponent(address)}`,
    'category=accessibility',
    'category=best-practices',
    'category=performance',
    'strategy=desktop',
  ];
  if (key) {
    parts.push(`key=${encodeURIComponent(key)}`);
  }
  return `${PSI_ENDPOINT}?${parts.join('&')}`;
};

export const problemOf = (status: number, body: unknown): Problem => {
  const error = asObject(asObject(body).error);
  const message = asText(error.message);
  if (status === 429 || asText(error.status) === 'RESOURCE_EXHAUSTED') {
    return 'quota';
  }
  // A wrong or restricted API key also answers 400 or 403. That is not the
  // visitor's address, so it must not say "check the spelling".
  const aboutKey = /api key|referer|referrer/i.test(message);
  if (
    /Lighthouse returned error/i.test(message) ||
    (status === 400 && !aboutKey)
  ) {
    return 'unreachable';
  }
  return 'other';
};

const plain = (text: string): string =>
  text.replace(/`/g, '').replace(/\s+/g, ' ').trim();

const shorten = (text: string, max: number): string =>
  text.length > max ? `${text.slice(0, max - 1)}…` : text;

const itemsOf = (audit: unknown): Json[] =>
  asArray(asObject(asObject(audit).details).items).map(asObject);

const groupOrder = [
  'a11y-names-labels',
  'a11y-color-contrast',
  'a11y-navigation',
  'a11y-aria',
  'a11y-tables-lists',
  'a11y-language',
  'a11y-audio-video',
  'a11y-best-practices',
  'other',
];

const exampleOf = (item: Json): string => {
  const node = asObject(item.node);
  const label = plain(asText(node.nodeLabel));
  const snippet = plain(asText(node.snippet));
  // Lighthouse falls back to a selector such as "a.icon" when the element has
  // no text. The HTML says more than that.
  const selector =
    /^[a-z][a-z0-9]*$/.test(label) ||
    /^[a-z][^\s]*[.#[][^\s]*$/.test(label) ||
    / > /.test(label);
  return shorten((!selector && label) || snippet || label, 120);
};

// --- Platform ---------------------------------------------------------------

const SEVEN_FILE =
  /(^|\/)(misc\/(drupal|jquery|jquery\.once|ajax)\.js|sites\/all\/(modules|themes|libraries)\/|modules\/system\/system\.[a-z-]+\.css)/;
const MODERN_FILE = /\/core\/(misc|assets\/vendor|modules|themes)\//;
const FILES_FOLDER = /\/sites\/[^/]+\/files\//;
// Since Drupal 10.1, combined CSS and JavaScript files have these parameters.
const LAZY_FILE =
  /\/sites\/[^/]+\/files\/(css|js)\/(css|js)_[^/?]+\?[^#]*\b(delta|include)=/;
const WORDPRESS_FILE = /\/wp-(content|includes)\//;
const DRUPAL_ATTRIBUTE = /\sdata-drupal-[a-z-]+=/;

const pathOf = (url: string): string => {
  try {
    return new URL(url).pathname;
  } catch {
    return url;
  }
};

const statusWords: Record<DrupalVersion, [string, boolean | null, string]> = {
  '7': ['Drupal 7', false, 'Support for Drupal 7 ended in January 2025.'],
  '8': ['Drupal 8', false, 'Support for Drupal 8 ended in November 2021.'],
  '8-10': [
    'Drupal 8, 9 or 10',
    false,
    'All three are out of support. Drupal 10 was the last one, on December 11, 2026.',
  ],
  '10': [
    'Drupal 10',
    false,
    'Support for Drupal 10 ended on December 11, 2026.',
  ],
  '10+': [
    'Drupal 10 or newer',
    null,
    'We could not tell which one. Support for Drupal 10 ended on December 11, 2026. Drupal 11 is supported until December 2028.',
  ],
  '11+': [
    'Drupal 11 or newer',
    true,
    'Drupal 11 is supported until December 2028.',
  ],
  '8+': [
    'Drupal 8 or newer',
    null,
    'We could not tell the exact version. Drupal 8, 9 and 10 are out of support. Drupal 11 is supported until December 2028.',
  ],
};

const otherSystems: Record<string, string> = {
  wordpress: 'WordPress',
  joomla: 'Joomla',
  magento: 'Magento',
  wix: 'Wix',
  octobercms: 'October CMS',
};

const readPlatform = (result: Json): Platform => {
  const audits = asObject(result.audits);
  const packs = asArray(result.stackPacks).map((pack) =>
    asText(asObject(pack).id).toLowerCase()
  );
  const libraries = itemsOf(audits['js-libraries']).map((item) => ({
    name: asText(item.name),
    version: asText(item.version),
  }));
  const hasFileList = isObject(audits['network-requests']);
  const paths = itemsOf(audits['network-requests'])
    .map((item) => asText(item.url))
    .filter((url) => /^https?:/.test(url));
  const category = asObject(asObject(result.categories).accessibility);
  const snippets = asArray(category.auditRefs)
    .map((ref) => itemsOf(audits[asText(asObject(ref).id)]))
    .reduce((all, items) => all.concat(items), [] as Json[])
    .map((item) => asText(asObject(item.node).snippet));

  const find = (pattern: RegExp, skip?: RegExp): string | null => {
    const hit = paths.find(
      (url) => pattern.test(url) && !(skip && skip.test(url))
    );
    return hit ? shorten(pathOf(hit), 90) : null;
  };
  const library = (name: string) =>
    libraries.find((item) => item.name.toLowerCase() === name);

  const sevenFile = find(SEVEN_FILE, /\/core\//);
  const modernFile = find(MODERN_FILE);
  const lazyFile = find(LAZY_FILE);
  const filesFolder = find(FILES_FOLDER);
  const attribute = snippets.some((snippet) => DRUPAL_ATTRIBUTE.test(snippet));
  const packSaysDrupal = packs.indexOf('drupal') !== -1;
  const drupalLibrary = library('drupal');
  const jquery = library('jquery');
  const jqueryParts = jquery ? jquery.version.split('.') : [];
  const major = parseInt(jqueryParts[0] || '', 10);
  const minor = parseInt(jqueryParts[1] || '', 10);

  const evidence: string[] = [];
  if (packSaysDrupal || drupalLibrary) {
    evidence.push('Lighthouse found the Drupal script on the page');
  }
  if (sevenFile) {
    evidence.push(`The page loads ${sevenFile}, a Drupal 7 file`);
  }
  if (modernFile) {
    evidence.push(
      `The page loads ${modernFile}, a folder that Drupal has used since version 8`
    );
  }
  if (lazyFile) {
    evidence.push(
      'The combined CSS and JavaScript files have the form that Drupal has used since version 10.1'
    );
  } else if (filesFolder && !sevenFile && !modernFile) {
    evidence.push(`The page loads ${filesFolder}, a Drupal files folder`);
  }
  if (attribute) {
    evidence.push(
      'The HTML has data-drupal attributes, which Drupal has used since version 8'
    );
  }

  const isDrupal =
    packSaysDrupal ||
    Boolean(
      drupalLibrary || sevenFile || modernFile || filesFolder || attribute
    );

  if (!isDrupal) {
    const wordpressFile = find(WORDPRESS_FILE);
    const otherPack = packs.find((id) => otherSystems[id] !== undefined);
    const otherName =
      (otherPack && otherSystems[otherPack]) ||
      (wordpressFile || library('wordpress') ? 'WordPress' : '');
    if (otherName) {
      return {
        kind: 'other',
        version: null,
        name: otherName,
        supported: null,
        status: `This page looks like ${otherName}, not Drupal.`,
        evidence: wordpressFile ? [`The page loads ${wordpressFile}`] : [],
      };
    }
    if (!hasFileList) {
      return {
        kind: 'unknown',
        version: null,
        name: 'Not clear',
        supported: null,
        status:
          'The check did not return the list of files that the page loads, so we could not look for Drupal.',
        evidence: [],
      };
    }
    return {
      kind: 'other',
      version: null,
      name: 'No sign of Drupal',
      supported: null,
      status:
        'We found no sign of Drupal in the files that this page loads. Some sites hide it, so this is not certain.',
      evidence: [],
    };
  }

  const modern = Boolean(modernFile || lazyFile || attribute);
  let version: DrupalVersion | null = null;
  if (sevenFile && !modern) {
    version = '7';
  } else if (major >= 4) {
    version = '11+';
  } else if (major === 3 && (lazyFile || minor >= 7)) {
    version = '10';
  } else if (major === 3) {
    version = '8-10';
  } else if (major === 2 && modern) {
    version = '8';
  } else if (major === 1 && !modern) {
    version = '7';
  } else if (lazyFile) {
    version = '10+';
  } else if (modern) {
    version = '8+';
  }

  if (jquery && jquery.version) {
    let note = '';
    if (version === '7' && major === 1) {
      note = 'Drupal 7 comes with jQuery 1';
    } else if (version === '8' && major === 2) {
      note = 'Drupal 8 started with jQuery 2';
    } else if (version === '10' && minor >= 7) {
      note = 'jQuery 3.7 came with Drupal 10.1';
    } else if ((version === '8-10' || version === '10') && major === 3) {
      note = 'Drupal 8, 9 and 10 come with jQuery 3';
    } else if (version === '11+') {
      note = 'Drupal 11 comes with jQuery 4';
    }
    evidence.push(
      `The page uses jQuery ${jquery.version}${note ? `. ${note}` : ''}`
    );
  }

  if (!version) {
    return {
      kind: 'drupal',
      version: null,
      name: 'Drupal, version not clear',
      supported: null,
      status:
        'We could not tell the version from this page. Drupal 7, 8, 9 and 10 are out of support. Drupal 11 is supported until December 2028.',
      evidence,
    };
  }
  const [name, supported, status] = statusWords[version];
  return { kind: 'drupal', version, name, supported, status, evidence };
};

// --- Report -----------------------------------------------------------------

const dateWords = (iso: string): string => {
  const date = iso ? new Date(iso) : new Date();
  const safe = Number.isNaN(date.getTime()) ? new Date() : date;
  return safe.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const readReport = (body: unknown, address: string): Outcome => {
  const top = asObject(body);
  if (isObject(top.error)) {
    return { ok: false, problem: problemOf(0, top) };
  }
  const result = asObject(top.lighthouseResult);
  const runtimeError = asText(asObject(result.runtimeError).code);
  if (runtimeError && runtimeError !== 'NO_ERROR') {
    return { ok: false, problem: 'unreachable' };
  }
  const audits = asObject(result.audits);
  const category = asObject(asObject(result.categories).accessibility);
  const refs = asArray(category.auditRefs).map(asObject);
  if (refs.length === 0) {
    return { ok: false, problem: 'other' };
  }

  const groups: CheckGroup[] = [];
  let failed = 0;
  let places = 0;
  let passed = 0;
  let manual = 0;

  refs.forEach((ref) => {
    const id = asText(ref.id);
    const audit = asObject(audits[id]);
    const mode = asText(audit.scoreDisplayMode);
    const score = typeof audit.score === 'number' ? audit.score : null;
    if (mode === 'manual') {
      manual += 1;
      return;
    }
    if (mode !== 'binary' && mode !== 'numeric') {
      return;
    }
    if (score === null) {
      return;
    }
    if (score >= 1) {
      passed += 1;
      return;
    }
    const items = itemsOf(audit);
    const words = auditWords[id];
    const check: FailedCheck = {
      id,
      title: words ? words[0] : plain(asText(audit.title)) || id,
      why: words ? words[1] : '',
      count: items.length,
      weight: typeof ref.weight === 'number' ? ref.weight : 0,
      examples: items
        .slice(0, 3)
        .map(exampleOf)
        .filter((text) => text !== ''),
    };
    failed += 1;
    places += Math.max(items.length, 1);

    const refGroup = asText(ref.group);
    const groupId = groupWords[refGroup] ? refGroup : 'other';
    let group = groups.find((entry) => entry.id === groupId);
    if (!group) {
      const [title, why] = groupWords[groupId] || OTHER_GROUP;
      group = { id: groupId, title, why, checks: [] };
      groups.push(group);
    }
    group.checks.push(check);
  });

  groups.sort((a, b) => groupOrder.indexOf(a.id) - groupOrder.indexOf(b.id));
  groups.forEach((group) =>
    group.checks.sort((a, b) => b.weight - a.weight || b.count - a.count)
  );

  const version = asText(result.lighthouseVersion);
  const finalAddress =
    asText(result.finalDisplayedUrl) || asText(result.finalUrl) || address;

  return {
    ok: true,
    report: {
      address: finalAddress,
      host: hostOf(finalAddress),
      checkedOn: dateWords(asText(result.fetchTime)),
      tool: version ? `Google Lighthouse ${version}` : 'Google Lighthouse',
      score:
        typeof category.score === 'number'
          ? Math.round(category.score * 100)
          : null,
      groups,
      failed,
      places,
      passed,
      manual,
      platform: readPlatform(result),
    },
  };
};

// --- Text of the report, for the email ---------------------------------------

export const scopeLine = (report: Report): string =>
  `Automated check of one page, ${report.address}, on ${report.checkedOn}, with ${report.tool} at desktop size.`;

export const countWords = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`;

export const reportLines = (report: Report): string[] => {
  const lines = [scopeLine(report)];
  if (report.score !== null) {
    lines.push(`Accessibility score: ${report.score} out of 100.`);
  }
  if (report.failed === 0) {
    lines.push('Failed checks: none.');
  } else {
    lines.push(
      `Failed checks: ${report.failed}, in ${countWords(
        report.places,
        'place',
        'places'
      )}.`
    );
    const checks = report.groups
      .reduce((all, group) => all.concat(group.checks), [] as FailedCheck[])
      .slice(0, 8);
    checks.forEach((check) => {
      lines.push(`- ${check.title}: ${Math.max(check.count, 1)}`);
    });
    if (report.failed > checks.length) {
      lines.push(`- and ${report.failed - checks.length} more`);
    }
  }
  lines.push(
    report.platform.kind === 'drupal'
      ? `Platform: looks like ${report.platform.name}. ${report.platform.status}`
      : `Platform: ${report.platform.status}`
  );
  lines.push('An automated check finds only part of accessibility problems.');
  return lines;
};

// Mail apps cut off long links, so the text of the email stays short.
export const mailtoLink = (to: string, subject: string, lines: string[]) => {
  const body = shorten(lines.join('\r\n'), 1400);
  return `mailto:${to}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
};
