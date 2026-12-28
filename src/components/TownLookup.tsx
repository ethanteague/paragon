import { useEffect, useMemo, useState } from 'react';

import Link from 'next/link';

import { LookupRow, townPath } from '../utils/townCheck';
import { linkClass } from './Shell';

type TownLookupProps = {
  stateNames: Record<string, string>;
};

const MOST = 50;

// The search box of /town-check. The list of checked sites loads as its own
// file after the page, so the page itself stays small.
export const TownLookup = ({ stateNames }: TownLookupProps) => {
  const [rows, setRows] = useState<LookupRow[] | null>(null);
  const [text, setText] = useState('');
  const [broken, setBroken] = useState(false);

  useEffect(() => {
    let live = true;
    import('../content/town-check/lookup.json')
      .then((file) => {
        if (live) {
          setRows(file.default as unknown as LookupRow[]);
        }
      })
      .catch(() => {
        if (live) {
          setBroken(true);
        }
      });
    return () => {
      live = false;
    };
  }, []);

  const searchable = useMemo(
    () =>
      (rows || []).map((row) =>
        `${row[0]} ${row[1]} ${stateNames[row[2]] || ''}`.toLowerCase()
      ),
    [rows, stateNames]
  );

  const words = text
    .toLowerCase()
    .trim()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/^(\S+?\.[a-z]{2,})\/\S*$/, '$1')
    .split(/[\s,]+/)
    .filter(Boolean);

  const hits =
    rows && words.length > 0
      ? rows.filter((_, index) => {
          const entry = searchable[index] || '';
          return words.every((word) => entry.indexOf(word) !== -1);
        })
      : [];

  let status = '';
  if (words.length > 0) {
    if (broken) {
      status =
        'The list of checked sites did not load. Use the list by state below.';
    } else if (!rows) {
      status = 'Loading the list of checked sites.';
    } else if (hits.length === 0) {
      status = 'No checked site matches. It may not have been checked yet.';
    } else {
      status = `${hits.length.toLocaleString('en-US')} ${
        hits.length === 1 ? 'site' : 'sites'
      }${hits.length > MOST ? `, first ${MOST} shown` : ''}`;
    }
  }

  return (
    <div className="mt-8 max-w-2xl">
      <form role="search" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="town-search" className="font-medium text-slate-900">
          Town, county or web address
        </label>
        <input
          id="town-search"
          type="search"
          autoComplete="off"
          spellCheck={false}
          value={text}
          onChange={(event) => setText(event.target.value)}
          className="mt-1 block w-full rounded border border-slate-500 bg-white px-3 py-3 text-slate-900"
        />
      </form>
      <noscript>
        <p className="mt-2 text-slate-700">
          The search box needs JavaScript. The list by state below works without
          it.
        </p>
      </noscript>
      <p role="status" className="mt-3 font-medium text-slate-900">
        {status}
      </p>
      {hits.length > 0 && (
        <ul className="mt-2 divide-y divide-slate-200 border-y border-slate-200">
          {hits.slice(0, MOST).map(([name, domain, state]) => (
            <li key={domain} className="py-3">
              <Link href={townPath(domain)}>
                <a className={linkClass}>{name}</a>
              </Link>
              <span className="block break-words text-sm text-slate-600">
                {stateNames[state] ? `${stateNames[state]}, ` : ''}
                {domain}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
