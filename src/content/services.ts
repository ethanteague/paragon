export type ServiceGroup = { title: string; items: string[] };

export const serviceGroups: ServiceGroup[] = [
  {
    title: 'AI',
    items: [
      'Help assistants that answer only from your own content',
      'Search that understands the question, not only the words',
      'Text from large PDF libraries, made searchable',
      'Agents that take over repeat work for your staff',
      'Private models that run on your own server',
    ],
  },
  {
    title: 'New sites and custom work',
    items: [
      'New Drupal 11 sites',
      'Page components that editors use without code',
      'Content types, review steps and editor tools',
      'Platforms where many sites share one codebase',
      'Separate front ends with React, GraphQL or JSON:API',
    ],
  },
  {
    title: 'Upgrades to Drupal 11',
    items: [
      'Moves from any older Drupal version',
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
    title: 'Migrations and data',
    items: [
      'Moves from Drupal, WordPress, SharePoint, .NET and plain HTML',
      'Checks that compare the old and new content',
      'Redirects, so old links keep working',
      'Scheduled imports from data feeds and CSV files',
    ],
  },
  {
    title: 'Connections to other systems',
    items: [
      'Single sign-on with Okta, Auth0 and Microsoft',
      'Online stores, card payments and accounting systems',
      'APIs that share your content with other sites and apps',
    ],
  },
  {
    title: 'Accessibility',
    items: [
      'WCAG AA reviews of templates and content',
      'Fixes in themes, menus, components and content',
      'Fillable PDF forms that work with screen readers',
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
  [
    'AI',
    'Drupal AI modules and agents, Azure OpenAI, Claude, Llama, Ollama, Milvus, Docling',
  ],
  [
    'Drupal',
    'Drupal 11, Layout Builder, Single Directory Components, Paragraphs, Commerce, Site Studio',
  ],
  ['Front end', 'React, TypeScript, Next.js, Vite, Tailwind CSS, Storybook'],
  ['Back end', 'PHP 8, Symfony, Python, Node.js, GraphQL, JSON:API'],
  ['Search', 'Solr, Elasticsearch, vector search'],
  ['Sign-on', 'SAML, OpenID Connect, Okta, Auth0, Microsoft Entra ID'],
  ['Hosting', 'Acquia, Pantheon, AWS, Vercel, Docker'],
  ['Releases', 'GitHub Actions, GitLab CI, Tugboat, DDEV'],
  ['Tests', 'Playwright, PHPUnit, axe, PHPStan, Rector'],
];
