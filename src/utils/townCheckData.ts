// Reads the town check data at build time. Only getStaticProps and
// getStaticPaths may use this file: it needs the file system.

import fs from 'fs';
import path from 'path';

import { LookupRow, slugOf, StateFile, Summary, TownSite } from './townCheck';

const folder = path.join(process.cwd(), 'src', 'content', 'town-check');

const read = <T>(name: string): T =>
  JSON.parse(fs.readFileSync(path.join(folder, name), 'utf8')) as T;

let summary: Summary | null = null;
let lookup: LookupRow[] | null = null;
let stateOfSlug: Record<string, string> | null = null;
const states: Record<string, StateFile> = {};

export const loadSummary = (): Summary => {
  if (!summary) {
    summary = read<Summary>('summary.json');
  }
  return summary;
};

export const loadLookup = (): LookupRow[] => {
  if (!lookup) {
    lookup = read<LookupRow[]>('lookup.json');
  }
  return lookup;
};

export const loadState = (code: string): StateFile | null => {
  if (!/^[a-z]{2}$/.test(code)) {
    return null;
  }
  if (!states[code]) {
    try {
      states[code] = read<StateFile>(`states/${code}.json`);
    } catch {
      return null;
    }
  }
  return states[code] || null;
};

export const loadTown = (
  slug: string
): { site: TownSite; state: StateFile } | null => {
  if (!stateOfSlug) {
    const map: Record<string, string> = {};
    loadLookup().forEach(([, domain, code]) => {
      map[slugOf(domain)] = code;
    });
    stateOfSlug = map;
  }
  const code = stateOfSlug[slug];
  const state = code ? loadState(code) : null;
  const site = state ? state.sites.find((entry) => entry.slug === slug) : null;
  return state && site ? { site, state } : null;
};
