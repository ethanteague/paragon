import {
  Block,
  Bullets,
  EMAIL,
  Heading,
  PHONE,
  PHONE_HREF,
  Shell,
} from '../components/Shell';

const tests = [
  'The automated WCAG 2.2 A and AA rules, on desktop and phone sizes',
  'Every link and button with the keyboard only',
  'A 320 pixel wide screen, the same as 400% zoom',
  'Wider text spacing, high contrast colors and reduced motion',
];

const Accessibility = () => (
  <Shell
    title="Accessibility | Paragon Software Solutions"
    description="How we test this website for accessibility, and how to tell us about a problem."
  >
    <Block className="pt-20 pb-16">
      <h1 className="max-w-3xl text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
        Accessibility
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed">
        Everyone should be able to use this site. If something doesn&apos;t work
        for you, tell us and we&apos;ll fix it.
      </p>
    </Block>

    <Block
      className="bg-slate-50 border-t border-slate-200"
      label="Tests and contact"
    >
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <Heading>What we test on every page</Heading>
          <Bullets items={tests} />
          <p className="mt-4 text-slate-700">
            Our goal is WCAG 2.2 AA. Tests don&apos;t find everything, so we
            want to hear from you.
          </p>
          <p className="mt-4 text-slate-700">Last test: December 16, 2026.</p>
        </div>
        <div>
          <Heading>Tell us about a problem</Heading>
          <p className="mt-4 text-slate-700">
            Send the page address and what went wrong. If you use a screen
            reader or another tool, tell us which one.
          </p>
          <p className="mt-4 text-slate-700">
            <a
              href={`mailto:${EMAIL}`}
              className="break-all font-medium text-primary-700 underline underline-offset-4"
            >
              {EMAIL}
            </a>
          </p>
          <p className="mt-2 text-slate-700">
            <a
              href={PHONE_HREF}
              className="font-medium text-primary-700 underline underline-offset-4"
            >
              {PHONE}
            </a>
          </p>
        </div>
      </div>
    </Block>
  </Shell>
);

export default Accessibility;
