import { ReactNode } from 'react';

import Link from 'next/link';
import { useRouter } from 'next/router';

import { Meta } from '../layout/Meta';
import { Logo } from './Logo';

export const EMAIL = 'ethan.teague@paragonsoftwareservice.com';
export const PHONE = '(941) 915-1811';
export const PHONE_HREF = 'tel:9419151811';

const nav = [
  { href: '/drupal-10', label: 'Drupal 10 to 11' },
  { href: '/check', label: 'Free site check' },
  { href: '/ai', label: 'AI' },
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/pdf-forms', label: 'PDF forms' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

type ShellProps = {
  title: string;
  description: string;
  children: ReactNode;
  schema?: object[];
  noindex?: boolean;
};

export const Shell = ({
  title,
  description,
  children,
  schema,
  noindex,
}: ShellProps) => {
  const { pathname } = useRouter();

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 antialiased">
      <Meta
        title={title}
        description={description}
        schema={schema}
        noindex={noindex}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-white px-3 py-2 border border-slate-900"
      >
        Skip to content
      </a>
      <header className="border-b border-slate-200">
        <div className="mx-auto max-w-5xl px-6 py-5 flex flex-wrap items-center justify-between gap-4">
          <Link href="/">
            <a>
              <Logo />
            </a>
          </Link>
          <nav aria-label="Main">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>
                    <a
                      aria-current={pathname === item.href ? 'page' : undefined}
                      className={
                        pathname.startsWith(item.href)
                          ? 'text-slate-900 font-medium underline underline-offset-4'
                          : 'text-slate-600 hover:text-slate-900'
                      }
                    >
                      {item.label}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-slate-200 bg-slate-50 text-sm text-slate-600">
        <div className="mx-auto max-w-5xl px-6 py-10 grid gap-8 sm:grid-cols-3">
          <div>
            <p className="font-medium text-slate-900">
              Paragon Software Solutions, LLC
            </p>
            <p>Sarasota, Florida</p>
            <p>
              <Link href="/accessibility">
                <a className="inline-block py-1 hover:underline">
                  Accessibility
                </a>
              </Link>
            </p>
            <p>
              <Link href="/town-check">
                <a className="inline-block py-1 hover:underline">
                  Town website check
                </a>
              </Link>
            </p>
          </div>
          <div>
            <p>
              <a
                href={PHONE_HREF}
                className="inline-block py-1 hover:underline"
              >
                {PHONE}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-block py-1 hover:underline break-all"
              >
                {EMAIL}
              </a>
            </p>
          </div>
          <div>
            <p>UEI QB7ANQTT7Y57</p>
            <p>CAGE 9BN04</p>
            <p>Registered in SAM.gov</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

type SectionProps = {
  children: ReactNode;
  className?: string;
  label?: string;
};

export const Block = ({ children, className = '', label }: SectionProps) => (
  <section aria-label={label} className={`py-16 ${className}`}>
    <div className="mx-auto max-w-5xl px-6">{children}</div>
  </section>
);

export const Heading = ({ children }: { children: ReactNode }) => (
  <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
    {children}
  </h2>
);

export const Bullets = ({ items }: { items: string[] }) => (
  <ul className="mt-4 list-disc space-y-1 pl-5 text-slate-700 marker:text-slate-400">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

export const Steps = ({ items }: { items: string[][] }) => (
  <ol className="mt-6 max-w-2xl list-decimal space-y-4 pl-6 text-slate-700 marker:font-semibold marker:text-slate-900">
    {items.map(([title, text]) => (
      <li key={title} className="pl-2">
        <p className="font-semibold text-slate-900">{title}</p>
        <p>{text}</p>
      </li>
    ))}
  </ol>
);

export const linkClass =
  'font-medium text-primary-700 underline underline-offset-4';

export const buttonClass =
  'inline-block rounded border border-transparent bg-slate-900 px-5 py-3 font-medium text-white hover:bg-slate-700';

export const CheckButton = ({
  label = 'Check your site free',
}: {
  label?: string;
}) => (
  <Link href="/check">
    <a className={buttonClass}>{label}</a>
  </Link>
);

export const ContactBand = ({ heading }: { heading: string }) => (
  <Block className="bg-slate-900 text-slate-100" label="Contact">
    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
      <h2 className="text-2xl font-semibold tracking-tight text-white max-w-xl">
        {heading}
      </h2>
      <div className="flex flex-wrap gap-3">
        <Link href="/contact">
          <a className="inline-block rounded border border-transparent bg-white px-5 py-3 font-medium text-slate-900 hover:bg-slate-200">
            Contact Ethan
          </a>
        </Link>
        <a
          href={PHONE_HREF}
          className="inline-block rounded border border-slate-500 px-5 py-3 font-medium text-white hover:border-white"
        >
          {PHONE}
        </a>
      </div>
    </div>
  </Block>
);
