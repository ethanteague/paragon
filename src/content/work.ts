export type CaseStudy = {
  slug: string;
  name: string;
  kind: string;
  title: string;
  problem: string;
  work: string[];
  result: string;
  more?: { href: string; label: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'public-health',
    name: 'A public health program',
    kind: 'University and state health agency',
    title: 'From plain HTML to Drupal 11, with support since then',
    problem:
      'The program had a plain HTML site that was hard for staff to update.',
    work: [
      'Built a new Drupal site and moved the old content into it',
      'Install security updates and fix problems as they come up',
      'Moved the site from Drupal 10 to Drupal 11 as part of normal support',
    ],
    result:
      'The program has a site that staff can edit, and it was on Drupal 11 before Drupal 10 lost support.',
  },
  {
    slug: 'va-gov',
    name: 'VA.gov',
    kind: 'U.S. Department of Veterans Affairs',
    title: 'The content system behind a national site for veterans',
    problem:
      'VA offices across the country write in one Drupal system, and a separate build makes the public pages. Editors needed a way to check a page first and then release it.',
    work: [
      'Built the first button that let editors release content',
      'Built the preview that shows a page the way the public will see it',
      'Built the first link that fills in facility addresses, hours and phone numbers',
    ],
    result:
      'The team later added schedules and automatic releases on top of that first button. Ethan did this work from 2018 to 2022, before he started Paragon.',
    more: { href: '/work/va-gov', label: 'Read the full VA.gov case study' },
  },
  {
    slug: 'court-forms',
    name: 'Court PDF forms',
    kind: 'Our own study, with AI',
    title: '7,489 court PDFs checked, and ten forms repaired as a test',
    problem:
      'Courts post thousands of forms that people must fill in. A screen reader can only say what to type if each field has a name.',
    work: [
      'Checked 7,489 public PDFs of 14 courts with our own scripts',
      'Found 4,252 forms with at least one unnamed field, out of 5,157 fillable forms',
      'Repaired ten forms as a test, and AI drafted the field names',
    ],
    result:
      'All ten forms pass the PDF/UA-1 accessibility check, blank and filled in. They look the same as before.',
    more: { href: '/pdf-forms', label: 'See how we repair forms' },
  },
  {
    slug: 'state-courts',
    name: 'A state court system',
    kind: 'State government',
    title: 'One public site for news, notices, forms and self-help',
    problem:
      'Court staff publish every day on one large Drupal site. It has to stay up, stay current and work for everyone.',
    work: [
      'Develop and support the site on Drupal 11',
      'Build custom modules for court staff and editors',
      'Fix accessibility problems in templates and content',
    ],
    result:
      'Staff keep publishing while updates go out in small, regular releases.',
  },
  {
    slug: 'state-parks',
    name: 'A state parks system',
    kind: 'State government',
    title: 'Three old sources moved into one Drupal site',
    problem:
      'Park pages lived in an old .NET system, a WordPress blog and a PDF archive.',
    work: [
      'Wrote the migration plan and matched every old field to a new one',
      'Built automatic migrations for all three sources',
      'Compared the moved content with the old site and the mobile app',
    ],
    result:
      'Parks, historic sites, campgrounds, golf courses and marinas now share one content model.',
  },
  {
    slug: 'state-agencies',
    name: 'State agency websites',
    kind: 'State government',
    title: 'Old Drupal 7 sites moved to one shared platform',
    problem:
      'Each agency ran its own Drupal 7 site, and Drupal 7 was at the end of its life.',
    work: [
      'Moved pages, files, menus and redirects to the shared platform',
      'Compared the old and new content to find what was missing',
      'Helped move the shared platform toward Drupal 11',
    ],
    result:
      'The agencies now share one codebase, so a fix for one site helps the others.',
  },
  {
    slug: 'medical-products',
    name: 'A medical products company',
    kind: 'Healthcare',
    title: 'A compliance portal and an online store on Drupal 11',
    problem:
      'The company needed records that it can keep for years, and a store where its customers order online.',
    work: [
      'Built the compliance portal from nothing in four months',
      'Support the store, with card payments, accounting and single sign-on',
      'Added automatic browser tests to the releases',
    ],
    result:
      'The portal has charts, bulk CSV imports and a manual inside the app.',
  },
  {
    slug: 'research-labs',
    name: 'University research labs',
    kind: 'Higher education',
    title: 'Lab websites that the labs update themselves',
    problem: 'Research labs needed their own web pages without a developer.',
    work: [
      'Built page components that lab staff combine without code',
      'Added features such as data feeds and better media tools',
      'Fixed accessibility problems in many rounds of review',
    ],
    result: 'Labs keep their own pages current on one shared design.',
  },
];
