import { FormEvent, useEffect, useRef, useState } from 'react';

import Link from 'next/link';

import { ADA_LARGE_DATE, ADA_SMALL_DATE } from '../content/check';
import { prices, priceWords } from '../content/prices';
import {
  cleanAddress,
  countWords,
  hostOf,
  Outcome,
  Problem,
  problemOf,
  psiUrl,
  readReport,
  Report,
  reportLines,
  scopeLine,
} from '../utils/siteCheck';
import { ReportForm } from './ReportForm';
import { Block, buttonClass, linkClass } from './Shell';

// Optional. Without a key the page uses Google's shared free quota.
const KEY = process.env.NEXT_PUBLIC_PSI_KEY;
const TIME_LIMIT = 90000;

type State =
  | { phase: 'idle' }
  | { phase: 'running'; address: string }
  | { phase: 'done'; report: Report }
  | { phase: 'failed'; address: string; problem: Problem };

type NextStep = {
  heading: string;
  price?: [string, string];
  text: string[];
  href: string;
  link: string;
};

const problemWords: Record<Problem, string> = {
  quota:
    "Google's free testing tool is not taking checks right now, so the check did not run.",
  unreachable:
    "Google's testing tool could not load that address. Check the spelling. Some sites also block automated visitors.",
  timeout: 'The check took too long, so we stopped it.',
  network:
    "Your browser could not reach Google's testing tool. A firewall or an ad blocker can cause this.",
  other: "Google's testing tool gave an answer that we could not read.",
};

const nextStepFor = (report: Report): NextStep => {
  const { platform, failed } = report;
  const clean = failed === 0;

  if (platform.kind === 'drupal' && platform.version === '7') {
    return {
      heading: 'Next step: one flat price for the move to Drupal 11',
      text: [
        "Drupal 7 can't be upgraded in place. The site is rebuilt on Drupal 11 with your content, your files and your web addresses. The move has one flat price, and you get it in writing after a free look at the site.",
        `After the move, support is ${prices.care.amount} a year for most sites.`,
      ],
      href: '/drupal-7',
      link: 'Read about the Drupal 7 move',
    };
  }
  if (platform.kind === 'drupal' && platform.supported === false) {
    return {
      heading: 'Next step: move to Drupal 11 and stay supported',
      price: [prices.care.amount, prices.care.after],
      text: [
        "That's a flat price for most sites. It includes the move to Drupal 11, then security updates and fixes for the year. A site with a lot of custom code can cost more, and you get the price in writing before you decide.",
        clean
          ? ''
          : 'The failed checks on this report can be fixed after the move, for their own fixed price.',
      ],
      href: '/drupal-10',
      link: 'See what the price includes',
    };
  }
  if (platform.kind === 'drupal' && platform.supported === null) {
    return {
      heading: 'Next step: find out which Drupal version you run',
      text: [
        'Send this report and Ethan checks the version by hand. That look is free.',
        `If the site runs Drupal 10 or older, the move to Drupal 11 with a year of support is ${prices.care.amount} for most sites.`,
      ],
      href: '/drupal-10',
      link: 'Read about the move to Drupal 11',
    };
  }
  if (clean) {
    return {
      heading: 'Nothing to fix from this check',
      text: [
        'The automated checks passed on this page. That is a good sign, but it is not a pass. A person still has to test the keyboard, a screen reader, your other pages and your PDF files.',
        platform.kind === 'drupal'
          ? `Your Drupal version is supported. Yearly support is ${prices.care.amount} for most sites, if you want someone to keep it updated.`
          : '',
      ],
      href: '/ada-title-ii',
      link: 'See what a full check covers',
    };
  }
  if (platform.kind === 'drupal') {
    return {
      heading: 'Next step: one fixed price to fix these problems',
      text: [
        `Your Drupal version is supported. The failed checks that sit in the theme and templates can be fixed for a fixed price, ${priceWords(
          prices.fix
        )}. You get the exact price in writing after a free look at the site.`,
        `Fillable PDF forms are $10 a page. Yearly support is ${prices.care.amount} for most sites.`,
      ],
      href: '/ada-title-ii',
      link: 'See what we check and fix',
    };
  }
  if (platform.kind === 'unknown') {
    return {
      heading: 'Next step: let a person look',
      text: [
        'We could not tell what the site runs on. Send this report and Ethan looks by hand. That look is free.',
        `For a Drupal site, the failed checks that sit in the theme and templates can be fixed for a fixed price, ${priceWords(
          prices.fix
        )}, which you get in writing first. Fillable PDF forms are $10 a page on any kind of site.`,
      ],
      href: '/ada-title-ii',
      link: 'See what we check and fix',
    };
  }
  return {
    heading: 'Next step: ask if we can help',
    text: [
      'Our fixed-price accessibility fix is for Drupal sites, and this page does not look like Drupal. Send the report anyway. Ethan tells you plainly if he can help, and what to ask your web company if he cannot.',
      'Fillable PDF forms are $10 a page on any kind of site.',
    ],
    href: '/ada-title-ii',
    link: 'See what we check and fix',
  };
};

const placesOf = (count: number) =>
  count === 0 ? 'the whole page' : countWords(count, 'place', 'places');

const Dates = () => (
  <p className="mt-3 text-slate-700">
    The federal ADA web rule starts on {ADA_LARGE_DATE} for governments that
    serve 50,000 people or more, and on {ADA_SMALL_DATE} for smaller ones.{' '}
    <Link href="/ada-title-ii">
      <a className={linkClass}>Read about the rule</a>
    </Link>
  </p>
);

const Result = ({ report }: { report: Report }) => {
  const step = nextStepFor(report);
  const { platform } = report;

  return (
    <>
      <p className="mt-3 max-w-3xl text-slate-700">{scopeLine(report)}</p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="min-w-0 rounded border border-slate-300 bg-white p-6">
          <h3 className="font-semibold text-slate-900">Accessibility score</h3>
          {report.score !== null ? (
            <>
              <p className="mt-2 text-5xl font-semibold text-slate-900">
                {report.score}{' '}
                <span className="text-lg font-normal text-slate-600">
                  out of 100
                </span>
              </p>
              <div className="mt-3 h-2 rounded bg-slate-200" aria-hidden="true">
                <div
                  className="h-2 rounded bg-slate-900"
                  style={{ width: `${report.score}%` }}
                />
              </div>
            </>
          ) : (
            <p className="mt-2 text-slate-700">Lighthouse gave no score.</p>
          )}
          <p className="mt-4 text-slate-700">
            {report.failed === 0
              ? 'No automated check failed on this page.'
              : `${countWords(
                  report.failed,
                  'check',
                  'checks'
                )} failed, in ${countWords(
                  report.places,
                  'place',
                  'places'
                )}.`}{' '}
            {countWords(report.passed, 'check', 'checks')} passed.
          </p>
          <p className="mt-3 text-slate-700">
            An automated check finds only part of accessibility problems, so a
            high score is not a pass.
            {report.manual > 0 &&
              ` Lighthouse lists ${report.manual} more checks that only a person can do.`}
          </p>
        </div>

        <div className="min-w-0 rounded border border-slate-300 bg-white p-6">
          <h3 className="font-semibold text-slate-900">
            What the site runs on
          </h3>
          <p className="mt-2 text-3xl font-semibold text-slate-900">
            {platform.kind === 'drupal'
              ? `Looks like ${platform.name}`
              : platform.name}
          </p>
          <p className="mt-3 text-slate-700">{platform.status}</p>
          {platform.evidence.length > 0 && (
            <>
              <p className="mt-4 font-medium text-slate-900">
                How we could tell
              </p>
              <ul className="mt-1 list-disc space-y-1 break-words pl-5 text-slate-700 marker:text-slate-400">
                {platform.evidence.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-slate-600">
                This comes from public files only, so it is not certain.
              </p>
            </>
          )}
        </div>
      </div>

      {report.groups.length > 0 && (
        <div className="mt-10">
          <h3 className="text-xl font-semibold text-slate-900">
            Checks that failed
          </h3>
          <div className="mt-4 grid gap-6 md:grid-cols-2">
            {report.groups.map((group) => (
              <div
                key={group.id}
                className="min-w-0 rounded border border-slate-300 bg-white p-6"
              >
                <h4 className="font-semibold text-slate-900">{group.title}</h4>
                <p className="mt-1 text-sm text-slate-600">{group.why}</p>
                <ul className="mt-4 space-y-4">
                  {group.checks.map((check) => (
                    <li key={check.id}>
                      <p className="font-medium text-slate-900">
                        {check.title}
                        <span className="font-normal text-slate-600">
                          {' '}
                          ({placesOf(check.count)})
                        </span>
                      </p>
                      {check.why && (
                        <p className="text-slate-700">{check.why}</p>
                      )}
                      {check.examples.length > 0 && (
                        <details className="mt-1 text-sm text-slate-700">
                          <summary className="cursor-pointer py-1">
                            Examples from the page
                          </summary>
                          <ul className="mt-1 list-disc space-y-1 break-words pl-5">
                            {check.examples.map((example, index) => (
                              // eslint-disable-next-line react/no-array-index-key
                              <li key={index}>{example}</li>
                            ))}
                          </ul>
                        </details>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-10 rounded border border-slate-900 bg-white p-6">
        <h3 className="text-xl font-semibold text-slate-900">{step.heading}</h3>
        {step.price && (
          <p className="mt-3 text-4xl font-semibold text-slate-900">
            {step.price[0]}{' '}
            <span className="text-lg font-normal text-slate-600">
              {step.price[1]}
            </span>
          </p>
        )}
        {step.text
          .filter((line) => line !== '')
          .map((line) => (
            <p key={line} className="mt-3 max-w-2xl text-slate-700">
              {line}
            </p>
          ))}
        <p className="mt-3">
          <Link href={step.href}>
            <a className={linkClass}>{step.link}</a>
          </Link>
        </p>
        <Dates />

        <h4 className="mt-8 font-semibold text-slate-900">
          Send this report to Ethan
        </h4>
        <p className="mt-1 max-w-2xl text-slate-700">
          He reads it and answers by email, with a copy of the report for your
          records. You decide if you want a price.
        </p>
        <ReportForm
          subject={`Site check report: ${report.host}`}
          ask="Please send me a copy of this report and tell me what you would do first."
          lines={reportLines(report)}
          button="Write the email"
        />
      </div>
    </>
  );
};

export const SiteCheck = () => {
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [state, setState] = useState<State>({ phase: 'idle' });
  const input = useRef<HTMLInputElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const request = useRef<AbortController | null>(null);

  // A link such as /check/?url=www.example.gov fills in the field.
  useEffect(() => {
    const given = new URLSearchParams(window.location.search).get('url');
    if (given) {
      setText(given);
    }
    return () => {
      if (request.current) {
        request.current.abort();
      }
    };
  }, []);

  useEffect(() => {
    if (state.phase === 'done' || state.phase === 'failed') {
      if (heading.current) {
        heading.current.focus();
      }
    }
  }, [state]);

  const run = async (address: string) => {
    const controller = new AbortController();
    request.current = controller;
    let late = false;
    const timer = window.setTimeout(() => {
      late = true;
      controller.abort();
    }, TIME_LIMIT);
    setState({ phase: 'running', address });

    let outcome: Outcome;
    try {
      const response = await fetch(psiUrl(address, KEY), {
        signal: controller.signal,
      });
      let body: unknown = null;
      try {
        body = await response.json();
      } catch {
        body = null;
      }
      outcome = response.ok
        ? readReport(body, address)
        : { ok: false, problem: problemOf(response.status, body) };
    } catch {
      outcome = { ok: false, problem: late ? 'timeout' : 'network' };
    }
    window.clearTimeout(timer);
    if (
      request.current !== controller ||
      (controller.signal.aborted && !late)
    ) {
      return;
    }
    setState(
      outcome.ok
        ? { phase: 'done', report: outcome.report }
        : { phase: 'failed', address, problem: outcome.problem }
    );
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (state.phase === 'running') {
      return;
    }
    const address = cleanAddress(text);
    if (!address) {
      setError('Type a web address, for example www.yourcity.gov');
      if (input.current) {
        input.current.focus();
      }
      return;
    }
    setError('');
    run(address);
  };

  const running = state.phase === 'running';

  return (
    <>
      <Block className="pt-20 pb-12">
        <h1 className="max-w-3xl text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
          Check your site free
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed">
          Type the address of a public website. In about a minute you see its
          accessibility score, the checks that failed, and if it runs a Drupal
          version that is out of support.
        </p>

        <form onSubmit={submit} noValidate className="mt-8 max-w-2xl">
          <label htmlFor="check-address" className="font-medium text-slate-900">
            Web address
          </label>
          <div className="mt-1 flex flex-col gap-3 sm:flex-row">
            <input
              ref={input}
              id="check-address"
              name="url"
              type="text"
              inputMode="url"
              autoComplete="url"
              autoCapitalize="none"
              spellCheck={false}
              value={text}
              onChange={(event) => setText(event.target.value)}
              aria-describedby="check-hint check-error"
              aria-invalid={error ? true : undefined}
              className="block w-full min-w-0 flex-1 rounded border border-slate-500 bg-white px-3 py-3 text-slate-900"
            />
            <button
              type="submit"
              aria-disabled={running || undefined}
              className={`${buttonClass} ${running ? 'opacity-60' : ''}`}
            >
              Check this site
            </button>
          </div>
          <p id="check-error" className="mt-2 font-medium text-red-800">
            {error}
          </p>
          <p id="check-hint" className="text-sm text-slate-600">
            For example www.yourcity.gov. Your browser sends the address to
            Google&apos;s PageSpeed Insights tool, which loads the page and
            tests it. Nothing is sent to us.
          </p>
        </form>

        <p role="status" className="mt-6 font-medium text-slate-900">
          {running &&
            `Checking ${hostOf(
              state.phase === 'running' ? state.address : ''
            )}. This can take a minute.`}
        </p>
      </Block>

      {state.phase === 'done' && (
        <Block className="bg-slate-50 border-y border-slate-200" label="Result">
          <h2
            ref={heading}
            tabIndex={-1}
            className="text-2xl font-semibold tracking-tight text-slate-900"
          >
            Result for {state.report.host}
          </h2>
          <Result report={state.report} />
        </Block>
      )}

      {state.phase === 'failed' && (
        <Block className="bg-slate-50 border-y border-slate-200" label="Result">
          <h2
            ref={heading}
            tabIndex={-1}
            className="text-2xl font-semibold tracking-tight text-slate-900"
          >
            The check did not run for {hostOf(state.address)}
          </h2>
          <p className="mt-3 max-w-2xl text-slate-700">
            {problemWords[state.problem]}
          </p>
          <div className="mt-8 rounded border border-slate-900 bg-white p-6">
            <h3 className="text-xl font-semibold text-slate-900">
              Ask Ethan to run it for you
            </h3>
            <p className="mt-3 max-w-2xl text-slate-700">
              Send the address. Ethan runs the same check by hand and emails you
              the result. It is free, and you decide what happens next.
            </p>
            <Dates />
            <ReportForm
              subject={`Site check request: ${hostOf(state.address)}`}
              ask="Please run the free site check for this address and send me the result."
              lines={[
                `Site to check: ${state.address}`,
                'The automatic check on the website did not run.',
              ]}
              button="Write the email"
            />
          </div>
        </Block>
      )}
    </>
  );
};
