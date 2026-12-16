import { Heading } from './Shell';

export const Questions = ({ items }: { items: [string, string][] }) => (
  <>
    <Heading>Questions people ask</Heading>
    <dl className="mt-6 max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
      {items.map(([question, answer]) => (
        <div key={question} className="py-5">
          <dt className="font-semibold text-slate-900">{question}</dt>
          <dd className="mt-1 text-slate-700 leading-relaxed">{answer}</dd>
        </div>
      ))}
    </dl>
  </>
);
