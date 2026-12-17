export const drupalQuestions: [string, string][] = [
  [
    'Is Drupal 10 still supported?',
    'No. Support ended on December 11, 2026. Drupal put out one last security update on December 16, version 10.6.24. Your site keeps running, but new security holes stay open.',
  ],
  [
    'What does a move from Drupal 10 to Drupal 11 cost?',
    'For most sites we charge $9,600 a year. That includes the move and the support for that year. A site with a lot of custom code can cost more.',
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
