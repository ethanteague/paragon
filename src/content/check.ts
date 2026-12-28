// Words and dates for the free site check and the pages that link to it.
// Keep every date the same as on /drupal-10, /drupal-7 and /pdf-forms.

export const ADA_LARGE_DATE = 'April 26, 2027';
export const ADA_SMALL_DATE = 'April 26, 2028';

export const adaDates: [string, string][] = [
  [ADA_LARGE_DATE, 'Governments that serve 50,000 people or more'],
  [ADA_SMALL_DATE, 'Smaller governments and special districts'],
];

export const supportDates: [string, string][] = [
  ['Drupal 7', 'Ended in January 2025'],
  ['Drupal 8', 'Ended in November 2021'],
  ['Drupal 9', 'Ended in November 2023'],
  ['Drupal 10', 'Ended on December 11, 2026'],
  ['Drupal 11', 'Supported until December 2028'],
];

export const checkScope = [
  'One page: the address you type, most often your home page',
  'The automated accessibility checks of Google Lighthouse, at desktop size',
  'Signs of Drupal and its version in the files that the page loads',
];

export const checkLimits = [
  'Other pages, PDF files and forms behind a login',
  'Keyboard use, screen readers and zoom, which a person has to test',
  'Whether your site meets the ADA rule or any other rule',
];

// Lighthouse sorts its accessibility checks into these groups.
export const groupWords: Record<string, [string, string]> = {
  'a11y-names-labels': [
    'Names and labels',
    'A screen reader reads a name for each button, link, image and form field. Without a name, the person hears only "button" or "link".',
  ],
  'a11y-color-contrast': [
    'Color contrast',
    'Pale text on a pale background is hard to read for people with low vision, and for everyone in bright light.',
  ],
  'a11y-navigation': [
    'Moving around the page',
    'Headings, landmarks and a sensible tab order let keyboard and screen reader users jump to the part they need.',
  ],
  'a11y-aria': [
    'Hidden code for screen readers',
    'ARIA is extra code that tells a screen reader what a menu, tab or pop-up is. When it is wrong, the screen reader says the wrong thing or nothing.',
  ],
  'a11y-tables-lists': [
    'Tables and lists',
    'Tables and lists need the right structure, so a screen reader can say which row, column or item the person is on.',
  ],
  'a11y-language': [
    'Language',
    'The page has to say which language it is in, so a screen reader uses the right voice.',
  ],
  'a11y-audio-video': [
    'Audio and video',
    'Video needs captions for people who are deaf or hard of hearing.',
  ],
  'a11y-best-practices': [
    'Other checks',
    'Smaller problems that still get in the way, such as a page that blocks zoom.',
  ],
};

export const OTHER_GROUP: [string, string] = [
  'Other checks',
  'Checks that Lighthouse does not put in a group.',
];

// Plain names for the Lighthouse checks that fail most often.
// A check that is not in this list shows the title that Lighthouse gives it.
export const auditWords: Record<string, [string, string]> = {
  'color-contrast': [
    'Text that is hard to read against its background',
    'The text and background colors are too close. WCAG asks for a contrast of 4.5 to 1 for normal text.',
  ],
  'image-alt': [
    'Images with no text description',
    'A screen reader has nothing to say for these images, so the person does not know what they show.',
  ],
  'link-name': [
    'Links with no name',
    'These links have no text, often because they hold only an icon or an image with no description.',
  ],
  'button-name': [
    'Buttons with no name',
    'A screen reader says only "button", so the person cannot tell what it does.',
  ],
  label: [
    'Form fields with no label',
    'A screen reader cannot say what to type in these fields.',
  ],
  'select-name': [
    'Drop-down lists with no label',
    'A screen reader cannot say what the list is for.',
  ],
  'input-image-alt': [
    'Image buttons with no text description',
    'A screen reader cannot say what these buttons do.',
  ],
  'input-button-name': [
    'Form buttons with no name',
    'A screen reader cannot say what these buttons do.',
  ],
  'frame-title': [
    'Embedded frames with no title',
    'Maps, videos and other embedded content need a title, so the person knows what is in the frame.',
  ],
  'document-title': [
    'The page has no title',
    'The title is the first thing a screen reader says, and it names the browser tab.',
  ],
  'html-has-lang': [
    'The page does not say which language it is in',
    'A screen reader may read the page with the wrong voice.',
  ],
  'html-lang-valid': [
    'The language code of the page is not valid',
    'A screen reader may read the page with the wrong voice.',
  ],
  'valid-lang': [
    'Parts of the page have a language code that is not valid',
    'A screen reader may read those parts with the wrong voice.',
  ],
  'heading-order': [
    'Headings that skip a level',
    'Screen reader users move through a page by its headings. A skipped level makes the outline hard to follow.',
  ],
  'empty-heading': [
    'Headings with no text',
    'A screen reader announces a heading and then says nothing.',
  ],
  bypass: [
    'No way to skip to the main content',
    'Keyboard users have to tab through the whole menu on every page.',
  ],
  'skip-link': [
    'A skip link that does not work',
    'The link that should jump to the main content has no target.',
  ],
  'landmark-one-main': [
    'The page does not mark its main content',
    'Screen reader users cannot jump straight to the main part of the page.',
  ],
  tabindex: [
    'A forced tab order',
    'Some elements set their own place in the tab order, so the keyboard focus jumps around the page.',
  ],
  'meta-viewport': [
    'The page blocks or limits zoom',
    'People with low vision cannot make the page bigger on a phone.',
  ],
  'meta-refresh': [
    'The page reloads by itself',
    'A timed reload moves the person back to the top without warning.',
  ],
  'target-size': [
    'Links and buttons that are too small or too close together',
    'They are hard to hit for people with a tremor and for everyone on a phone.',
  ],
  'link-in-text-block': [
    'Links that only color sets apart from the text',
    'People who cannot see the color difference cannot find these links.',
  ],
  'label-content-name-mismatch': [
    'Visible text that does not match the hidden name',
    'People who use voice control say what they see, and the control does not answer.',
  ],
  'identical-links-same-purpose': [
    'Links with the same text that go to different places',
    'In a list of links, a screen reader user cannot tell them apart.',
  ],
  'image-redundant-alt': [
    'Images that repeat the text next to them',
    'A screen reader says the same words twice.',
  ],
  list: [
    'Lists with the wrong structure',
    'A screen reader cannot say how many items the list has.',
  ],
  listitem: [
    'List items outside a list',
    'A screen reader cannot say that these items belong together.',
  ],
  'definition-list': [
    'Term lists with the wrong structure',
    'A screen reader cannot match each term with its description.',
  ],
  dlitem: [
    'Terms and descriptions outside a term list',
    'A screen reader cannot match each term with its description.',
  ],
  'td-headers-attr': [
    'Table cells that point to a missing header',
    'A screen reader cannot say which column or row a cell belongs to.',
  ],
  'th-has-data-cells': [
    'Table headers with no cells',
    'A screen reader announces headers that describe nothing.',
  ],
  'td-has-header': [
    'Large tables with cells that have no header',
    'A screen reader cannot say which column or row a cell belongs to.',
  ],
  'table-fake-caption': [
    'Tables with a caption made from a table cell',
    'A screen reader does not read it as the name of the table.',
  ],
  'video-caption': [
    'Video with no captions',
    'People who are deaf or hard of hearing miss what is said.',
  ],
  'object-alt': [
    'Embedded objects with no text description',
    'A screen reader has nothing to say for them.',
  ],
  accesskeys: [
    'Keyboard shortcuts that are used twice',
    'The same shortcut key is set on more than one element.',
  ],
  'duplicate-id-aria': [
    'Two elements with the same hidden ID',
    'A label can point to the wrong element, so a screen reader reads the wrong name.',
  ],
  'form-field-multiple-labels': [
    'Form fields with more than one label',
    'A screen reader may read only one of them.',
  ],
  'aria-hidden-focus': [
    'Hidden elements that still take keyboard focus',
    'The keyboard stops on something that a screen reader does not announce.',
  ],
  'aria-hidden-body': [
    'The whole page is hidden from screen readers',
    'A screen reader reads nothing at all.',
  ],
  'aria-allowed-attr': [
    'Screen reader code that does not fit its element',
    'Some ARIA settings are not allowed on the element that has them.',
  ],
  'aria-required-attr': [
    'Screen reader code with a missing part',
    'An ARIA role needs a setting that is not there.',
  ],
  'aria-required-children': [
    'Menus or lists with missing parts',
    'An ARIA role needs child elements that are not there.',
  ],
  'aria-required-parent': [
    'Menu or list items outside their container',
    'An ARIA role needs a parent element that is not there.',
  ],
  'aria-roles': [
    'Screen reader roles that do not exist',
    'The element has an ARIA role with a name that is not valid.',
  ],
  'aria-valid-attr': [
    'Screen reader settings that do not exist',
    'An ARIA setting is misspelled or not valid.',
  ],
  'aria-valid-attr-value': [
    'Screen reader settings with a wrong value',
    'An ARIA setting has a value that is not valid, often a pointer to an element that is not on the page.',
  ],
  'aria-allowed-role': [
    'Screen reader roles on the wrong kind of element',
    'The ARIA role does not fit the element that has it.',
  ],
  'aria-command-name': [
    'Custom buttons or links with no name',
    'A screen reader cannot say what they do.',
  ],
  'aria-input-field-name': [
    'Custom form fields with no name',
    'A screen reader cannot say what to type in them.',
  ],
  'aria-toggle-field-name': [
    'Custom checkboxes or switches with no name',
    'A screen reader cannot say what they turn on or off.',
  ],
  'aria-dialog-name': [
    'Pop-up windows with no name',
    'A screen reader cannot say what the pop-up is for.',
  ],
  'aria-prohibited-attr': [
    'Names on elements that cannot have a name',
    'A screen reader ignores the name, so the person does not hear it.',
  ],
};
