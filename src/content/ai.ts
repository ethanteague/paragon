export const aiServices: [string, string][] = [
  [
    'Help assistants',
    'Visitors ask a question in their own words. The assistant answers only from your pages and documents, and links to them.',
  ],
  [
    'Search by meaning',
    'People find the right page even when they use other words than you do.',
  ],
  [
    'Document reading',
    'PDFs, scans and Word files become clean text that people can search.',
  ],
  [
    'Help for editors',
    'Drafts of summaries, tags, alt text, plain language and translations, inside Drupal. An editor approves each one.',
  ],
  [
    'Content checks',
    'AI reads every page and file, then lists what looks old, missing or wrong. Your staff gets a short list, not the whole site.',
  ],
  [
    'Form repair',
    'AI drafts the name of each field in a PDF form, so a screen reader can read it. A standard check then tests the file.',
  ],
  [
    'Agents for repeat work',
    'An agent sorts requests, fills in records or writes the weekly report. It asks a person before it changes anything important.',
  ],
  [
    'Private AI',
    'A model that runs on your own server, for content that has to stay inside your network.',
  ],
  [
    'Setup and support',
    'We help you pick a model, estimate the monthly cost and write rules for staff. Then we keep it updated.',
  ],
];

export const aiSafety: string[] = [
  'Answers use only your content, with a link to the source',
  'When your content has no answer, it says so and points to a person',
  'Hourly and daily limits keep the cost under control',
  'Personal data gets filtered before a question reaches the model',
  'Filters catch attempts to trick the assistant',
  'You can read a log of the questions and answers',
  'AI still makes mistakes, so a fixed list of test questions runs before each release',
];

export const aiSteps: string[][] = [
  [
    'Pick one job',
    'We choose one topic or one task that takes a lot of staff time.',
  ],
  [
    'Test it on your content',
    'We load your real pages and files, and we ask it real questions.',
  ],
  [
    'Your staff checks the answers',
    "We fix what is wrong. If it still isn't good enough, we tell you and stop.",
  ],
  [
    'Launch with limits',
    'It goes live with a cost limit and a log. We keep the model and the content current.',
  ],
];
