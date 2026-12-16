import Link from 'next/link';

import { Block, Shell } from '../components/Shell';

const NotFound = () => (
  <Shell
    title="Page not found | Paragon Software Solutions"
    description="This page doesn't exist."
    noindex
  >
    <Block className="pt-20 pb-24">
      <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-900">
        This page doesn&apos;t exist
      </h1>
      <p className="mt-6 text-lg text-slate-600">
        The address may have changed. Start on the{' '}
        <Link href="/">
          <a className="font-medium text-primary-700 underline underline-offset-4">
            home page
          </a>
        </Link>
        .
      </p>
    </Block>
  </Shell>
);

export default NotFound;
