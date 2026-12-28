// The prices, in one place. Change a number here and every page that shows it follows.
// public/llms.txt is a plain text file and repeats the prices by hand: change it too.

export type Price = {
  name: string;
  before: string;
  amount: string;
  after: string;
  covers: string;
};

export const prices = {
  check: {
    name: 'Accessibility check with a written report',
    before: '',
    amount: '$1,500',
    after: '',
    covers: 'Up to 25 pages.',
  },
  fix: {
    name: 'Accessibility fix for one Drupal site',
    before: 'from',
    amount: '$4,500',
    after: '',
    covers:
      'The fix in the theme and templates, a before and after report and one re-check.',
  },
  texas: {
    name: 'Texas public Drupal site package',
    before: '',
    amount: '$5,900',
    after: '',
    covers:
      'The fix in the theme and templates, a before and after report, one re-check and the write-up against the state checklist.',
  },
  care: {
    name: 'Drupal 11 care plan',
    before: '',
    amount: '$9,600',
    after: 'a year',
    covers:
      'Yearly support for most sites: security updates and fixes when something breaks.',
  },
};

// "from $4,500", "$9,600 a year"
export const priceWords = (price: Price) =>
  [price.before, price.amount, price.after].filter(Boolean).join(' ');

// What each price covers, and what it does not. The pages show these lists as they are,
// so a page never promises more than the price pays for.
export const checkCovers = [
  'The automated WCAG A and AA rules, on up to 25 pages',
  'A keyboard walk through the menus, links, buttons and forms',
  'A written report of what was found',
];

export const fixCovers = [
  'The theme and templates of one Drupal site',
  'The issues that an automated check and a keyboard walk find in the shared templates',
  'A before and after report',
  'One re-check',
];

export const texasAdds =
  'A write-up that matches each fix to a line of the state checklist';

export const quotedSeparately = [
  'Documents, such as PDF files',
  'Captions for video',
  'Content written by your editors',
  'Third-party embeds, such as a map or a calendar from another company',
  'A screen-reader pass with real users',
];
