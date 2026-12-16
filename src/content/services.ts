export type ServiceGroup = { title: string; items: string[] };

export const serviceGroups: ServiceGroup[] = [
  {
    title: 'Upgrades to Drupal 11',
    items: [
      'Drupal 8, 9 and 10 to Drupal 11',
      'Drupal 7 rebuilds on Drupal 11',
      'Custom modules and themes made ready for Drupal 11',
      'The PHP and hosting changes that go with it',
    ],
  },
  {
    title: 'Yearly support',
    items: [
      'Security updates for Drupal core and modules',
      'Fixes when something breaks',
      'Updates tested on a copy before they go live',
    ],
  },
  {
    title: 'New sites and custom work',
    items: [
      'New Drupal 11 sites',
      'Content types, review steps and editor tools',
      'Page components that editors use without code',
      'Platforms where many sites share one codebase',
      'Separate front ends with React, GraphQL or JSON:API',
    ],
  },
  {
    title: 'Migrations and data',
    items: [
      'Moves from Drupal, WordPress, SharePoint, HTML and custom systems',
      'Checks that compare the old and new content',
      'Redirects, so old links keep working',
      'Scheduled imports from data feeds and CSV files',
    ],
  },
  {
    title: 'Connections to other systems',
    items: [
      'Single sign-on with SAML and Okta',
      'Online stores with Drupal Commerce',
      'Payment and accounting systems',
      'APIs that share your content with other sites and apps',
    ],
  },
  {
    title: 'Accessibility',
    items: [
      'WCAG 2.1 AA reviews of templates and content',
      'Fixes in themes, menus, components and content',
      'Fillable PDF forms that work with screen readers',
    ],
  },
  {
    title: 'Search and help assistants',
    items: [
      'Site search that finds pages and documents',
      'Help assistants that answer only from your own content',
      'Text from large PDF libraries, made searchable',
    ],
  },
  {
    title: 'Hosting and releases',
    items: [
      'Acquia, Pantheon, AWS and standard Linux hosting',
      'Automatic tests and deploys',
      'A preview site for each change',
      'A local setup that any Drupal developer can take over',
    ],
  },
];

export const tools: [string, string][] = [
  ['Drupal', '7, 8, 9, 10 and 11, Layout Builder, Paragraphs, Site Studio'],
  ['Code', 'PHP, Symfony, JavaScript, React, GraphQL, Python'],
  ['Hosting', 'Acquia, Pantheon, AWS, cPanel'],
  ['Releases', 'GitHub Actions, GitLab CI, Jenkins, Tugboat'],
  ['Tests', 'PHPUnit, Behat, Cypress, Playwright'],
  ['Local work', 'DDEV, Docker'],
];
