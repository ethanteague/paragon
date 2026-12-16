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
