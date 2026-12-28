import { ChangeEvent, FormEvent, useState } from 'react';

import { mailtoLink } from '../utils/siteCheck';
import { CopyButton } from './CopyButton';
import { buttonClass, EMAIL, linkClass } from './Shell';

type ReportFormProps = {
  subject: string;
  ask: string;
  lines: string[];
  button: string;
  organization?: string;
};

const fieldClass =
  'mt-1 block w-full rounded border border-slate-500 bg-white px-3 py-2 text-slate-900';

// The site has no server, so the form writes an email in the visitor's own
// mail app. Nothing is stored and nothing is sent from this page.
export const ReportForm = ({
  subject,
  ask,
  lines,
  button,
  organization = '',
}: ReportFormProps) => {
  const [fields, setFields] = useState({
    name: '',
    role: '',
    organization,
    email: '',
  });
  const [link, setLink] = useState('');

  const change = (event: ChangeEvent<HTMLInputElement>) => {
    setFields({ ...fields, [event.target.name]: event.target.value });
  };

  const text = [
    ask,
    '',
    `Name: ${fields.name}`,
    `Role: ${fields.role}`,
    `Organization: ${fields.organization}`,
    `Email: ${fields.email}`,
    '',
    ...lines,
  ];

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const href = mailtoLink(EMAIL, subject, text);
    setLink(href);
    window.location.href = href;
  };

  return (
    <form onSubmit={submit} className="mt-4 max-w-2xl">
      <div className="grid gap-4 sm:grid-cols-2">
        <label htmlFor="report-name" className="block text-slate-900">
          Your name
          <input
            id="report-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={fields.name}
            onChange={change}
            className={fieldClass}
          />
        </label>
        <label htmlFor="report-email" className="block text-slate-900">
          Your work email
          <input
            id="report-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={fields.email}
            onChange={change}
            className={fieldClass}
          />
        </label>
        <label htmlFor="report-role" className="block text-slate-900">
          Your role <span className="text-slate-600">(optional)</span>
          <input
            id="report-role"
            name="role"
            type="text"
            autoComplete="organization-title"
            value={fields.role}
            onChange={change}
            className={fieldClass}
          />
        </label>
        <label htmlFor="report-organization" className="block text-slate-900">
          Organization <span className="text-slate-600">(optional)</span>
          <input
            id="report-organization"
            name="organization"
            type="text"
            autoComplete="organization"
            value={fields.organization}
            onChange={change}
            className={fieldClass}
          />
        </label>
      </div>

      <details className="mt-4 text-slate-700">
        <summary className="cursor-pointer py-1 font-medium text-slate-900">
          See what the email says
        </summary>
        <pre className="mt-2 whitespace-pre-wrap break-words rounded border border-slate-200 bg-white p-4 font-sans text-sm">
          {text.join('\n')}
        </pre>
      </details>

      <div className="mt-4 flex flex-wrap gap-3">
        <button type="submit" className={buttonClass}>
          {button}
        </button>
      </div>
      <p className="mt-3 text-sm text-slate-600">
        The button opens your own mail app with the email written. You press
        send there. This page stores nothing.
      </p>

      <div role="status" className="mt-4">
        {link && (
          <div className="rounded border border-slate-300 bg-white p-4 text-slate-700">
            <p className="font-semibold text-slate-900">
              Your mail app should open now. Press send there.
            </p>
            <p className="mt-2">
              Nothing opened?{' '}
              <a href={link} className={linkClass}>
                Open the email again
              </a>
              , or copy the text and send it to{' '}
              <span className="break-all font-medium text-slate-900">
                {EMAIL}
              </span>
              .
            </p>
          </div>
        )}
      </div>
      {link && (
        <div className="mt-3 flex flex-wrap gap-3">
          <CopyButton text={text.join('\n')} label="Copy the text" />
        </div>
      )}
    </form>
  );
};
