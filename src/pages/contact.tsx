import { CopyButton } from '../components/CopyButton';
import {
  Block,
  EMAIL,
  Heading,
  PHONE,
  PHONE_HREF,
  Shell,
} from '../components/Shell';

const send = [
  ['A website', 'Your web address, who hosts it and what you need.'],
  ['PDF forms', 'A link to the page that has your forms.'],
  ['A bid or a quote', 'The scope, the due date and where to send the answer.'],
];

const Contact = () => (
  <Shell
    title="Contact | Paragon Software Solutions"
    description="Email or call Paragon Software Solutions about a Drupal website or fillable PDF forms."
  >
    <Block className="pt-20 pb-16">
      <h1 className="max-w-3xl text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 leading-tight">
        Contact
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed">
        Send a link and a short note. Your email goes straight to Ethan Teague.
      </p>

      <p className="mt-10 text-base sm:text-xl md:text-2xl font-medium text-slate-900 break-all">
        {EMAIL}
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <CopyButton text={EMAIL} label="Copy the address" />
      </div>
      <p className="mt-6 text-slate-700">
        You can also{' '}
        <a
          href={`mailto:${EMAIL}`}
          className="font-medium text-primary-700 underline underline-offset-4"
        >
          open your mail app
        </a>{' '}
        or call{' '}
        <a
          href={PHONE_HREF}
          className="whitespace-nowrap font-medium text-primary-700 underline underline-offset-4"
        >
          {PHONE}
        </a>
        .
      </p>
    </Block>

    <Block
      className="bg-slate-50 border-t border-slate-200"
      label="What to send"
    >
      <Heading>What to send</Heading>
      <dl className="mt-6 max-w-2xl divide-y divide-slate-200 border-y border-slate-200">
        {send.map(([name, text]) => (
          <div key={name} className="py-4 grid gap-1 sm:grid-cols-3 sm:gap-4">
            <dt className="font-medium text-slate-900">{name}</dt>
            <dd className="sm:col-span-2 text-slate-700">{text}</dd>
          </div>
        ))}
      </dl>
    </Block>
  </Shell>
);

export default Contact;
