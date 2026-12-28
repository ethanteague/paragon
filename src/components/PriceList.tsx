import { Price, priceWords } from '../content/prices';

// The prices come from src/content/prices.ts.
export const PriceList = ({ items }: { items: Price[] }) => (
  <dl className="mt-4 max-w-2xl divide-y divide-slate-200 border-y border-slate-200">
    {items.map((price) => (
      <div
        key={price.name}
        className="py-4 sm:grid sm:grid-cols-3 sm:items-baseline sm:gap-x-6"
      >
        <dt className="font-semibold text-slate-900 sm:col-span-2">
          {price.name}
        </dt>
        <dd className="text-xl font-semibold text-slate-900 sm:text-right">
          {priceWords(price)}
        </dd>
        <dd className="mt-1 text-slate-700 sm:col-span-3">{price.covers}</dd>
      </div>
    ))}
  </dl>
);
