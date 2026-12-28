import { prices } from './prices';

export const drupalQuestions: [string, string][] = [
  [
    'Is Drupal 10 still supported?',
    'No. Support ended on December 11, 2026. Drupal put out one last security update on December 16, version 10.6.24. Your site keeps running, but new security holes stay open.',
  ],
  [
    'What does a move from Drupal 10 to Drupal 11 cost?',
    `For most sites we charge ${prices.care.amount} a year. That includes the move and the support for that year. A site with a lot of custom code can cost more.`,
  ],
  [
    'Do we have to change our hosting?',
    'No, you keep your hosting. Drupal 11 needs PHP 8.3 or newer, so we check that your host has it.',
  ],
  [
    'Will our site look different after the move?',
    'No. The move keeps your design, your content and your web addresses.',
  ],
  [
    'Can you move a Drupal 7 site?',
    'Yes. It needs a rebuild on Drupal 11, because Drupal 7 works in a different way. So it has its own price.',
  ],
];

export const drupalSevenQuestions: [string, string][] = [
  [
    'Will our site stop working on January 5?',
    'No. It keeps running. Only the promise of free security updates ends, unless Pantheon extends it.',
  ],
  [
    'Can you finish the move before January 5?',
    'Not for most sites, because a move needs time for tests. You get the dates with the price, and we tell you what to do until then.',
  ],
  [
    "Our Drupal 7 site isn't at Pantheon. What about us?",
    'Support from Drupal itself ended on January 5, 2025. Ask your host if someone still sends you security updates. The move is the same.',
  ],
  [
    'Why not go straight to Drupal 12?',
    "Drupal 12 can't import a Drupal 7 site. Drupal 11 can. The later step from Drupal 11 to Drupal 12 is a normal upgrade.",
  ],
  [
    'Do we have to leave Pantheon?',
    'No. Pantheon runs Drupal 11 too, so you can stay where you are.',
  ],
];

export const webCompanyQuestions: [string, string][] = [
  [
    'Which versions do you take?',
    'Drupal 7, 8, 9 and 10. A move from Drupal 7 is a rebuild, so it costs more than the others.',
  ],
  [
    'Do our clients find out about you?',
    "Not from us. We don't write to them, and we work under your name.",
  ],
  [
    'Can you work on our servers?',
    "Yes. Drupal 11 needs PHP 8.3 or newer, so we check that first. If your server can't run it, you know before you get a price.",
  ],
  [
    'Who does the work?',
    'Ethan Teague leads it. He has worked with Drupal for 18 years, four of them on VA.gov.',
  ],
];

export const aiQuestions: [string, string][] = [
  [
    'Can an AI assistant answer only from our own website?',
    'Yes. It searches your pages and documents first. Then it writes the answer from what it found, with links to the source.',
  ],
  [
    'Can it run without sending our data to a cloud company?',
    'Yes. A model can run on your own server. It needs stronger hardware, and the answers can be simpler.',
  ],
  [
    'What does it cost each month?',
    'That depends on the model and the number of questions. We estimate it before we start, and we set a limit.',
  ],
  [
    'Does our website have to run Drupal?',
    'No. An assistant can read any public website. On a Drupal site, your editors can also use AI inside the site.',
  ],
];

export const pdfQuestions: [string, string][] = [
  [
    'How can we check a form ourselves?',
    'Open the form in Acrobat Reader and hold the mouse over a field. If no label shows up, a screen reader has no proper name to read.',
  ],
  [
    'Will our forms look different?',
    'No. The page, the fields and the scripts stay the same. Only the hidden parts change.',
  ],
  [
    'Do you need the original Word file?',
    'No. We work on the PDF file itself.',
  ],
];

export const adaQuestions: [string, string][] = [
  [
    'Does the ADA web rule cover us?',
    'It covers state and local governments. That includes counties, cities, towns, school districts, public colleges, courts and special districts. We are developers, not lawyers, so ask your counsel what applies to you.',
  ],
  [
    'Which standard does the rule use?',
    'WCAG 2.1 level AA, for websites and mobile apps.',
  ],
  [
    'Which date applies to us?',
    'April 26, 2027 for governments that serve 50,000 people or more. April 26, 2028 for smaller governments and for special districts. In April 2026 the Justice Department moved both dates back by one year.',
  ],
  [
    'Does a free check show that we meet the rule?',
    'No. An automated check of one page finds only part of the problems. It shows where to start.',
  ],
  [
    'Do PDF files count?',
    'Yes, with some exceptions, for example archived files. Forms that people use today to apply for a service are covered.',
  ],
  [
    'Do you add an accessibility widget to the site?',
    "No. The fixes go into your site's own theme and templates.",
  ],
];

export const texasQuestions: [string, string][] = [
  [
    'Which Texas rules cover websites?',
    'Title 1 of the Texas Administrative Code has chapter 206 for state websites and chapter 213 for electronic and information resources. They apply to state agencies and public universities.',
  ],
  [
    'Does the federal ADA web rule apply too?',
    'Yes. It covers state and local governments. Its first date is April 26, 2027, for governments that serve 50,000 people or more.',
  ],
  [
    'Which standard do you test against?',
    "WCAG 2.1 level AA, the level in the federal rule. If your agency uses its own checklist, we match each line of it to what we tested. Your accessibility coordinator decides what your agency's rules require.",
  ],
  [
    'Our site is in English and Spanish. Do you check both?',
    'Yes, when the pages of the check include both. A page has to say which language each part is in, so a screen reader uses the right voice.',
  ],
  [
    'Do you work on sites that are not Drupal?',
    'This package is for Drupal sites. Fillable PDF forms are $10 a page on any kind of site.',
  ],
];
