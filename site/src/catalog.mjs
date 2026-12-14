export const styles = /** @type {const} */ (['kinetic', 'drawn', 'matrix', 'comic', 'materia']);

// Use-case groups, in sidebar order. Every category and style-specific section names one.
export const groups = [
  { name: 'Actions', blurb: 'Buttons, links and toggles that do something.' },
  { name: 'Forms', blurb: 'Fields people type into, or attach files to.' },
  { name: 'Selection', blurb: 'Pick one or many from a set of choices.' },
  { name: 'Navigation', blurb: 'Move between pages, steps and commands.' },
  { name: 'Feedback', blurb: 'Say what happened, what is loading, or ask first.' },
  { name: 'Data & layout', blurb: 'Show records, cards and content that folds or slides.' },
];

// Parity categories (src/docs/Parity.mdx): every style covers each one, on a page of the same slug.
// keywords only where the name and blurbs miss an obvious search.
export const categories = [
  { name: 'Button', group: 'Actions' },
  { name: 'IconButton', group: 'Actions' },
  { name: 'Link', group: 'Actions' },
  { name: 'ThemeToggle', group: 'Actions', keywords: 'dark mode light' },
  { name: 'ActionMenu', group: 'Actions', keywords: 'dropdown menu' },
  { name: 'SplitButton', group: 'Actions', keywords: 'dropdown menu' },
  { name: 'TextField', group: 'Forms', keywords: 'input' },
  { name: 'Textarea', group: 'Forms', keywords: 'multiline' },
  { name: 'DatePicker', group: 'Forms', keywords: 'calendar time' },
  { name: 'OtpInput', group: 'Forms', keywords: 'code pin 2fa' },
  { name: 'FileUpload', group: 'Forms', keywords: 'attachment drop' },
  { name: 'MarkdownEditor', group: 'Forms', keywords: 'rich text preview' },
  { name: 'Select', group: 'Selection', keywords: 'dropdown combobox' },
  { name: 'MultiSelect', group: 'Selection', keywords: 'dropdown tags' },
  { name: 'Checkbox', group: 'Selection' },
  { name: 'Radio', group: 'Selection' },
  { name: 'Switch', group: 'Selection', keywords: 'toggle' },
  { name: 'Slider', group: 'Selection', keywords: 'range' },
  { name: 'SegmentedControl', group: 'Selection', keywords: 'toggle group' },
  { name: 'Chips', group: 'Selection', keywords: 'tags filter' },
  { name: 'Nav', group: 'Navigation', keywords: 'sidebar menu' },
  { name: 'Tabs', group: 'Navigation' },
  { name: 'MenuButton', group: 'Navigation', keywords: 'hamburger burger' },
  { name: 'Stepper', group: 'Navigation', keywords: 'wizard steps' },
  { name: 'CommandMenu', group: 'Navigation', keywords: 'palette shortcut' },
  { name: 'Toast', group: 'Feedback', keywords: 'notification snackbar alert' },
  { name: 'Confirm', group: 'Feedback', keywords: 'delete' },
  { name: 'Dialog', group: 'Feedback', keywords: 'modal popup' },
  { name: 'NotificationList', group: 'Feedback', keywords: 'bell inbox alerts' },
  { name: 'Badge', group: 'Feedback', keywords: 'status tag label pill' },
  { name: 'Progress', group: 'Feedback', keywords: 'loading bar' },
  { name: 'Tooltip', group: 'Feedback', keywords: 'hint popover' },
  { name: 'Table', group: 'Data & layout', keywords: 'grid columns' },
  { name: 'Card', group: 'Data & layout', keywords: 'panel' },
  { name: 'Accordion', group: 'Data & layout', keywords: 'collapse disclosure' },
  { name: 'Carousel', group: 'Data & layout', keywords: 'slides' },
  { name: 'Splitter', group: 'Data & layout', keywords: 'resize pane divider' },
  { name: 'Markdown', group: 'Data & layout', keywords: 'prose commonmark' },
];

// Every runtime export of a style's entry must be claimed by exactly one section;
// scripts/check-site.mjs enforces it against the built package. category null = style-specific.
export const catalog = {
  drawn: [
    {
      id: 'button',
      category: 'Button',
      title: 'Button',
      symbols: ['Button', 'buttonClassName'],
      demo: 'Button',
      blurb:
        'Pencil outlines that boil and hatch on hover. Ghost draws a line under the label; links borrow the look. Medium is --motiv-field-height, the height of Select and TextField, and small is --motiv-control-height, so data-density="compact" shrinks them.',
    },
    {
      id: 'ink-splatter-button',
      category: null,
      group: 'Actions',
      title: 'InkSplatterButton',
      symbols: ['InkSplatterButton'],
      demo: 'InkSplatterButton',
      blurb:
        'A button that splashes ink when pressed, with an optional success label for a moment.',
    },
    {
      id: 'hold-to-confirm-button',
      category: null,
      group: 'Actions',
      title: 'HoldToConfirmButton',
      symbols: ['HoldToConfirmButton'],
      demo: 'HoldToConfirmButton',
      blurb:
        'For things that are hard to undo: hold with pointer, Space or Enter until the ink fills; a screen-reader click confirms directly.',
    },
    {
      id: 'card',
      category: 'Card',
      title: 'Card',
      symbols: ['Card', 'CardHeader', 'CardBody', 'CardFooter'],
      demo: 'Card',
      blurb:
        'A hand-cut sheet with a heading, words and actions. Use titleAs for the right heading level, including h1. Header actions wrap under the heading in a narrow card.',
    },
    {
      id: 'text-field',
      category: 'TextField',
      title: 'TextField',
      symbols: ['TextField'],
      demo: 'TextField',
      blurb:
        'A pencil line to write on. Focus draws it in ink, the label floats, the hint stays put. A long label wraps above the value. labelPosition="above" puts the label over a box as high as Select and a medium Button; "hidden" keeps it for screen readers in a row-height box. type="color" shows a pencil-outlined swatch.',
    },
    {
      id: 'textarea',
      category: 'Textarea',
      title: 'Textarea',
      symbols: ['Textarea'],
      demo: 'Textarea',
      blurb:
        'A pencil line under text that grows up to maxRows, then scrolls. Same props as the kinetic Textarea.',
    },
    {
      id: 'checkbox',
      category: 'Checkbox',
      title: 'Checkbox',
      symbols: ['Checkbox'],
      demo: 'Checkbox',
      blurb: 'A native checkbox, ticked by hand; an indeterminate input shows a pencil dash.',
    },
    {
      id: 'switch',
      category: 'Switch',
      title: 'Switch',
      symbols: ['Switch'],
      demo: 'Switch',
      blurb: 'An on/off switch: a pencil pill that hatches in and rolls its scribbled knob across.',
    },
    {
      id: 'slider',
      category: 'Slider',
      title: 'Slider',
      symbols: ['Slider'],
      demo: 'Slider',
      blurb:
        'A native range over a pencil line that fills with ink up to the thumb. Same props as MomentumSlider.',
    },
    {
      id: 'radio',
      category: 'Radio',
      title: 'Radio & RadioGroup',
      symbols: ['Radio', 'RadioGroup'],
      demo: 'Radio',
      blurb: 'One choice out of a few. RadioGroup wraps the fieldset and legend for you.',
    },
    {
      id: 'select',
      category: 'Select',
      title: 'Select',
      symbols: ['Select'],
      demo: 'Select',
      blurb: 'A listbox with codes and hints. Use clearable to add a clear option.',
    },
    {
      id: 'segmented-control',
      category: 'SegmentedControl',
      title: 'SegmentedControl',
      symbols: ['SegmentedControl'],
      demo: 'SegmentedControl',
      blurb:
        'Two to four mutually exclusive views, side by side. The blob swings over, and a hint can be penned in underneath.',
    },
    {
      id: 'tabs',
      category: 'Tabs',
      title: 'Tabs',
      symbols: ['Tabs'],
      demo: 'Tabs',
      blurb:
        'Panels behind labels, with arrow-key navigation. With fill it stretches to a sized parent and scrolls the open panel.',
    },
    {
      id: 'chips',
      category: 'Chips',
      title: 'Chips',
      symbols: ['Chips'],
      demo: 'Chips',
      blurb:
        'Toggle chips for filtering a list. Pressed chips get pencil hatching and a check inked in; a summary with a Clear button sits below.',
    },
    {
      id: 'otp-input',
      category: 'OtpInput',
      title: 'OtpInput',
      symbols: ['OtpInput'],
      demo: 'OtpInput',
      blurb:
        'One pencil-ruled box per digit. Focus hops forward, paste fills them all; a right code makes the digits hop, a wrong one scribbles the row.',
    },
    {
      id: 'command-menu',
      category: 'CommandMenu',
      title: 'CommandMenu',
      symbols: ['CommandMenu'],
      demo: 'CommandMenu',
      blurb:
        'A launcher that tips open a paper sheet of commands, each with an arrow inked in on focus. Arrow keys move, Escape closes, ⌘K / Ctrl K if you ask for it. Pass open and onOpenChange to control it; every controlled opening focuses the first command. A disabled command stays visible with its disabledReason but does not run; size="sm" makes a compact launcher.',
    },
    {
      id: 'link',
      category: 'Link',
      title: 'Link',
      symbols: ['Link'],
      demo: 'Link',
      blurb: 'An underline drawn in ink, with an arrow when it leads somewhere.',
    },
    {
      id: 'nav-item',
      category: null,
      group: 'Navigation',
      title: 'NavItem',
      symbols: ['NavItem'],
      demo: 'NavItem',
      blurb: 'Sidebar entries. An anchor with href, a button without.',
    },
    {
      id: 'nav',
      category: 'Nav',
      title: 'Nav',
      symbols: ['Nav'],
      demo: 'Nav',
      blurb:
        'A sidebar list of NavItem buttons; the current one is circled in ink. Same props as GlideNav. Items with href render as links and need no onChange; attributes adds e.g. data-astro-prefetch.',
    },
    {
      id: 'icon-button',
      category: 'IconButton',
      title: 'IconButton & IconButtonGroup',
      symbols: ['IconButton', 'IconButtonGroup'],
      demo: 'IconButton',
      blurb:
        'A toolbar of sketched icons, each with a label for screen readers. Size sm is a control-height button and xs matches the list row height; size="sm" on IconButtonGroup makes every button small; shape="round" makes it circular.',
    },
    {
      id: 'menu-button',
      category: 'MenuButton',
      title: 'MenuButton',
      symbols: ['MenuButton'],
      demo: 'MenuButton',
      blurb: 'The hamburger that turns into a cross. You own the menu it opens.',
    },
    {
      id: 'tooltip',
      category: 'Tooltip',
      title: 'Tooltip',
      symbols: ['Tooltip'],
      demo: 'Tooltip',
      blurb: 'A margin note behind an i. Hover, focus or click to read it, Escape to put it away.',
    },
    {
      id: 'progress',
      category: 'Progress',
      title: 'Progress',
      symbols: ['Progress'],
      demo: 'Progress',
      blurb:
        'How far along something is, filled in with a marker. Without a value the hatch fills the track and keeps moving.',
    },
    {
      id: 'theme-toggle',
      category: 'ThemeToggle',
      title: 'ThemeToggle',
      symbols: ['ThemeToggle'],
      demo: 'ThemeToggle',
      blurb:
        'A compact sun and moon. It reports clicks; your app sets data-theme. Leave out dark and it follows data-theme on the root, with the state picked by CSS before hydration, so a server-rendered page needs no pre-paint script.',
    },
    {
      id: 'orbital-theme-toggle',
      category: null,
      group: 'Actions',
      title: 'OrbitalThemeToggle',
      symbols: ['OrbitalThemeToggle'],
      demo: 'OrbitalThemeToggle',
      blurb:
        'The theme switch as a small illustration, for a hero or a settings page. Leave out dark and it follows data-theme on the root, picked by CSS before hydration.',
    },
    {
      id: 'accordion',
      category: 'Accordion',
      title: 'Accordion',
      symbols: ['Accordion'],
      demo: 'Accordion',
      blurb:
        'Questions folded into pencil-outlined cards. The chevron turns when one opens; one at a time, or several with multiple. Same props as the kinetic Accordion.',
    },
    {
      id: 'stepper',
      category: 'Stepper',
      title: 'Stepper',
      symbols: ['Stepper'],
      demo: 'Stepper',
      blurb:
        'A handwritten number between two sketched buttons. Arrow keys, Home and End work too. Same props as the kinetic Stepper.',
    },
    {
      id: 'carousel',
      category: 'Carousel',
      title: 'Carousel',
      symbols: ['Carousel'],
      demo: 'Carousel',
      blurb:
        'A few slides in a sketched frame, changed by swipe, arrow keys, buttons or ink dots. Same props as the kinetic Carousel.',
    },
    {
      id: 'multi-select',
      category: 'MultiSelect',
      title: 'MultiSelect',
      symbols: ['MultiSelect'],
      demo: 'MultiSelect',
      blurb:
        'Search and tick several options on a paper sheet; picks are inked in as chips inside the field, each struck out with its own cross. Same props as the kinetic MultiSelect.',
    },
    {
      id: 'date-picker',
      category: 'DatePicker',
      title: 'DatePicker',
      symbols: ['DatePicker'],
      demo: 'DatePicker',
      blurb:
        'A native date or date-and-time field on the pencil line, its label penned above and wrapped when long. A scribbled cross clears it in one click.',
    },
    {
      id: 'file-upload',
      category: 'FileUpload',
      title: 'FileUpload',
      symbols: ['FileUpload', 'putFile'],
      demo: 'FileUpload',
      blurb:
        'Attached files and new uploads ruled off like notebook lines, with hatched progress, cancel and retry. Same props and putFile helper as the kinetic FileUpload.',
    },
    {
      id: 'confirm',
      category: 'Confirm',
      title: 'Confirm',
      symbols: ['Confirm'],
      demo: 'Confirm',
      blurb:
        'A modal note in a pencil outline with an ink shadow; type the slug to arm the danger action. Same props as the kinetic Confirm.',
    },
    {
      id: 'toast',
      category: 'Toast',
      title: 'Toast',
      symbols: ['Toaster', 'toast', 'dismissToast'],
      demo: 'Toast',
      blurb:
        'Notes pinned to the corner with a hatched tone strip and a scribbled cross. toast() from any entry shows here; same props as the kinetic Toaster.',
    },
    {
      id: 'table',
      category: 'Table',
      title: 'Table & TableColumnsMenu',
      symbols: ['Table', 'TableColumnsMenu'],
      demo: 'Table',
      blurb:
        'A ruled sheet with a handwritten header; drag a pencil edge or use the arrow keys to resize. TableColumnsMenu ticks columns on a paper slip; its size sets its trigger button. Same props as the kinetic Table.',
    },
    {
      id: 'badge',
      category: 'Badge',
      title: 'Badge',
      symbols: ['Badge'],
      demo: 'Badge',
      blurb:
        'Status tag in handwriting with a wobbly pencil outline. Tone neutral, success, warning or danger; size sm or md.',
    },
    {
      id: 'dialog',
      category: 'Dialog',
      title: 'Dialog',
      symbols: ['Dialog'],
      demo: 'Dialog',
      blurb:
        'Modal for free content on a pencil-drawn paper sheet. Escape, the close button or a backdrop click call onClose, and focus returns to the opener.',
    },
    {
      id: 'notification-list',
      category: 'NotificationList',
      title: 'NotificationList',
      symbols: ['NotificationList'],
      demo: 'NotificationList',
      blurb:
        'A pencil-drawn bell with an ink-circled count opens a paper sheet of notifications. Dismiss one or all, and focus moves to the next one.',
    },
    {
      id: 'splitter',
      category: 'Splitter',
      title: 'Splitter',
      symbols: ['Splitter'],
      demo: 'Splitter',
      blurb:
        'A pencil-stroke divider for resizing panes with pointer and keyboard. It previews while you drag, commits on release, and Escape cancels. The demo pairs a pixel sidebar that resets on double-click with a nested percentage row split.',
    },
    {
      id: 'action-menu',
      category: 'ActionMenu',
      title: 'ActionMenu',
      entry: '@driif/motiv/drawn/action-menu',
      symbols: ['ActionMenu'],
      demo: 'ActionMenu',
      blurb:
        'A pencil button that opens a paper-slip menu of actions, with icons, disabled reasons, submenus, a custom trigger and controlled open. Import it from @driif/motiv/drawn/action-menu.',
    },
    {
      id: 'split-button',
      category: 'SplitButton',
      title: 'SplitButton',
      entry: '@driif/motiv/drawn/action-menu',
      symbols: ['SplitButton'],
      demo: 'SplitButton',
      blurb:
        'A main pencil button with a chevron half that opens alternatives; the halves share one hand-drawn outline. Import it from @driif/motiv/drawn/action-menu.',
    },
    {
      id: 'data-table',
      category: 'Table',
      title: 'DataTable',
      entry: '@driif/motiv/drawn/data-table',
      symbols: ['DataTable'],
      demo: 'DataTable',
      blurb:
        'The ruled-sheet Table for long lists: it mounts only the rows in view and keeps a focused row. Same columns as Table; import from @driif/motiv/drawn/data-table.',
    },
    {
      id: 'markdown',
      category: 'Markdown',
      title: 'Markdown',
      entry: '@driif/motiv/drawn/markdown',
      symbols: ['Markdown'],
      demo: 'Markdown',
      blurb:
        'Safe CommonMark prose with hand-lettered headings, wavy ink links and pencil-ruled quotes and code. Import from @driif/motiv/drawn/markdown.',
    },
    {
      id: 'markdown-editor',
      category: 'MarkdownEditor',
      title: 'MarkdownEditor',
      entry: '@driif/motiv/drawn/markdown',
      symbols: ['MarkdownEditor'],
      demo: 'MarkdownEditor',
      blurb:
        'A drawn Textarea with a live Markdown preview on a paper slip; follows form reset. Import from @driif/motiv/drawn/markdown.',
    },
  ],
  kinetic: [
    {
      id: 'splitter',
      category: 'Splitter',
      title: 'Splitter',
      symbols: ['Splitter'],
      demo: 'Splitter',
      blurb:
        'Resize panes with pointer and keyboard, preview continuously and commit on release; Escape cancels a drag. The demo pairs a pixel sidebar that resets on double-click with a nested percentage row split.',
    },
    {
      id: 'data-table',
      category: 'Table',
      title: 'DataTable',
      entry: '@driif/motiv/data-table',
      symbols: ['DataTable'],
      demo: 'DataTable',
      blurb:
        'The Table for long lists: it mounts only the rows in view and keeps a focused row. Same columns as Table; import from @driif/motiv/data-table.',
    },
    {
      id: 'markdown',
      category: 'Markdown',
      title: 'Markdown',
      entry: '@driif/motiv/markdown',
      symbols: ['Markdown'],
      demo: 'Markdown',
      blurb:
        'CommonMark prose with safe links, lists and code blocks. Raw HTML stays text; import from @driif/motiv/markdown.',
    },
    {
      id: 'markdown-editor',
      category: 'MarkdownEditor',
      title: 'MarkdownEditor',
      entry: '@driif/motiv/markdown',
      symbols: ['MarkdownEditor'],
      demo: 'MarkdownEditor',
      blurb:
        'A textarea with an always-visible Markdown preview that follows typing and form resets. Import from @driif/motiv/markdown.',
    },
    {
      id: 'button',
      category: 'Button',
      title: 'Button',
      symbols: ['Button', 'buttonClassName'],
      demo: 'Button',
      blurb:
        'Five variants, three sizes, a loading state, in fine lilac outlines. Medium is --motiv-field-height, the height of Select and TextField, and small is --motiv-control-height, so data-density="compact" shrinks them. Links borrow its look.',
    },
    {
      id: 'magnetic-button',
      category: null,
      group: 'Actions',
      title: 'MagneticButton',
      symbols: ['MagneticButton'],
      demo: 'MagneticButton',
      blurb:
        'A call to action that leans toward the cursor. Mouse only: touch and reduced motion get a still button.',
    },
    {
      id: 'morph-submit-button',
      category: null,
      group: 'Actions',
      title: 'MorphSubmitButton',
      symbols: ['MorphSubmitButton'],
      demo: 'MorphSubmitButton',
      blurb:
        'Runs your async action: the pill folds around a spinner, then confirms. A rejected promise shakes it back.',
    },
    {
      id: 'action-menu',
      category: 'ActionMenu',
      title: 'ActionMenu',
      entry: '@driif/motiv/action-menu',
      symbols: ['ActionMenu'],
      demo: 'ActionMenu',
      blurb:
        'A button that opens a short list of actions. Arrow keys, typeahead and Escape work; disabled items are skipped. An item can open a submenu; `trigger` swaps in an IconButton, and `open` controls it from a context menu. Import it from @driif/motiv/action-menu.',
    },
    {
      id: 'split-button',
      category: 'SplitButton',
      title: 'SplitButton',
      entry: '@driif/motiv/action-menu',
      symbols: ['SplitButton'],
      demo: 'SplitButton',
      blurb:
        'A main action with a chevron that opens the alternatives: the ActionMenu list, with its keys, item icons and disabled reasons. Import it from @driif/motiv/action-menu.',
    },
    {
      id: 'bell-button',
      category: null,
      group: 'Actions',
      title: 'BellButton',
      symbols: ['BellButton'],
      demo: 'BellButton',
      blurb: 'A notification bell that rings and ripples whenever the count goes up.',
    },
    {
      id: 'notification-list',
      category: 'NotificationList',
      title: 'NotificationList',
      symbols: ['NotificationList'],
      demo: 'NotificationList',
      blurb:
        'The bell opens a panel of your notifications. Open or dismiss one, or clear them all; focus never gets lost.',
    },
    {
      id: 'badge-button',
      category: null,
      group: 'Actions',
      title: 'BadgeButton',
      symbols: ['BadgeButton'],
      demo: 'BadgeButton',
      blurb:
        'An icon button with an unread counter that bumps and rolls its digits, and shrinks away at zero.',
    },
    {
      id: 'badge',
      category: 'Badge',
      title: 'Badge',
      symbols: ['Badge'],
      demo: 'Badge',
      blurb:
        'A short status label in a neutral, success, warning or danger tone, in two sizes. It is plain text, so the words carry the meaning.',
    },
    {
      id: 'copy-field',
      category: null,
      group: 'Forms',
      title: 'CopyField',
      symbols: ['CopyField'],
      demo: 'CopyField',
      blurb:
        'A value with a copy button whose label rolls to "Copied". Show a masked version if the value is secret.',
    },
    {
      id: 'file-upload',
      category: 'FileUpload',
      title: 'FileUpload',
      symbols: ['FileUpload', 'putFile'],
      demo: 'FileUpload',
      blurb:
        'Show attached files and pick new files with progress, cancel and retry. Supply your upload function; putFile supports presigned PUT URLs. This demo simulates uploads and one failure.',
    },
    {
      id: 'confirm',
      category: 'Confirm',
      title: 'Confirm',
      symbols: ['Confirm'],
      demo: 'Confirm',
      blurb:
        'A modal confirm with a danger action by default. Use a primary action for non-destructive work.',
    },
    {
      id: 'dialog',
      category: 'Dialog',
      title: 'Dialog',
      symbols: ['Dialog'],
      demo: 'Dialog',
      blurb:
        'A modal for free content with a title and a close button. Escape, the close button and a backdrop click ask you to close it; wide fits whole editors and long bodies scroll.',
    },
    {
      id: 'toast',
      category: 'Toast',
      title: 'Toast',
      symbols: ['Toaster', 'toast', 'dismissToast'],
      demo: 'Toast',
      blurb:
        'Success, error and info notifications from any callback: mount one Toaster, show up to three in a scrollable stack, and pause timers on mouse hover or focus. An optional action (label and callback, e.g. Undo) dismisses the toast and calls back once; the app owns the work it starts. Keyboard dismissal keeps focus in the stack; touch dismissal resumes timers immediately. Errors stay until dismissed.',
    },
    {
      id: 'radial-menu',
      category: null,
      group: 'Navigation',
      title: 'RadialMenu',
      symbols: ['RadialMenu'],
      demo: 'RadialMenu',
      blurb:
        'A plus button that fans a few quick actions out on an arc. Escape or a click outside folds them away.',
    },
    {
      id: 'icon-button',
      category: 'IconButton',
      title: 'IconButton & IconButtonGroup',
      symbols: ['IconButton', 'IconButtonGroup'],
      demo: 'IconButton',
      blurb:
        'A toolbar of line icons; hover blooms a soft lilac fill and tips the icon up. Each has a label for screen readers. size="sm" gives a 32px button for table and list rows; IconButtonGroup size="sm" makes a whole toolbar small; shape="round" makes it circular.',
    },
    {
      id: 'menu-button',
      category: 'MenuButton',
      title: 'MenuButton',
      symbols: ['MenuButton'],
      demo: 'MenuButton',
      blurb: 'Three lines that spring into a cross. You own the menu it opens.',
    },
    {
      id: 'theme-toggle',
      category: 'ThemeToggle',
      title: 'ThemeToggle',
      symbols: ['ThemeToggle'],
      demo: 'ThemeToggle',
      blurb:
        'Sun and moon roll past each other in a half turn. It reports clicks; your app sets data-theme. Leave out dark and it follows data-theme on the root, with the icon picked by CSS before hydration, so a server-rendered page needs no pre-paint script.',
    },
    {
      id: 'segmented-control',
      category: 'SegmentedControl',
      title: 'SegmentedControl',
      symbols: ['SegmentedControl'],
      demo: 'SegmentedControl',
      blurb:
        'Two to four views side by side. The pill glides over with a little squash, and a hint can slide in underneath.',
    },
    {
      id: 'elastic-tabs',
      category: 'Tabs',
      title: 'ElasticTabs',
      symbols: ['ElasticTabs'],
      demo: 'ElasticTabs',
      blurb:
        'Tabs with an underline that stretches toward its next tab. Panels slide in from the side you moved toward. With fill it stretches to a sized parent and scrolls the open panel.',
    },
    {
      id: 'tabs',
      category: 'Tabs',
      title: 'Tabs',
      symbols: ['Tabs'],
      demo: 'Tabs',
      blurb:
        'ElasticTabs with the drawn Tabs props: each item carries its own panel. With fill it stretches to a sized parent.',
    },
    {
      id: 'filter-chips',
      category: 'Chips',
      title: 'Chips (FilterChips)',
      symbols: ['Chips', 'FilterChips'],
      demo: 'FilterChips',
      blurb:
        'Toggle chips for filtering a list. A check pops in without the chip changing width, and a summary with a Clear button sits below.',
    },
    {
      id: 'link',
      category: 'Link',
      title: 'Link',
      symbols: ['Link'],
      demo: 'Link',
      blurb:
        'A hairline underline that thickens from the left on hover, with an arrow that nudges forward when it leads somewhere.',
    },
    {
      id: 'radio',
      category: 'Radio',
      title: 'Radio & RadioGroup',
      symbols: ['Radio', 'RadioGroup'],
      demo: 'Radio',
      blurb:
        'One choice out of a few. The dot pops in with a ripple. RadioGroup wraps the fieldset and legend.',
    },
    {
      id: 'stepper',
      category: 'Stepper',
      title: 'Stepper',
      symbols: ['Stepper'],
      demo: 'Stepper',
      blurb:
        'A number you nudge up and down. The digits roll, and a limit answers with a small shake.',
    },
    {
      id: 'command-menu',
      category: 'CommandMenu',
      title: 'CommandMenu',
      symbols: ['CommandMenu'],
      demo: 'CommandMenu',
      blurb:
        'A launcher that unfolds into commands. Arrow keys move through them, Escape closes, and ⌘K / Ctrl K works if you ask for it. Pass open and onOpenChange to control it; every controlled opening focuses the first command. A disabled command stays visible with its disabledReason but does not run; size="sm" makes a compact launcher.',
    },
    {
      id: 'floating-field',
      category: 'TextField',
      title: 'FloatingField',
      symbols: ['FloatingField'],
      demo: 'FloatingField',
      blurb:
        'A text field whose label lifts on focus and wraps above the value when long; a check pops in once the browser calls the value valid. It follows --motiv-control-height but stays at least 3rem high so the floated label fits. Also exported as TextField, without the check.',
    },
    {
      id: 'text-field',
      category: 'TextField',
      title: 'TextField',
      symbols: ['TextField'],
      demo: 'TextField',
      blurb:
        'The FloatingField look under the generic name, without the check; a long label wraps above the value. Same props as the drawn and matrix TextField, plus labelPosition="above", which puts the label over a box as high as Select, MultiSelect and a medium Button, and labelPosition="hidden", a row-high box for inline edit with the label for screen readers only. type="color" shows the swatch in the field.',
    },
    {
      id: 'date-picker',
      category: 'DatePicker',
      title: 'DatePicker',
      symbols: ['DatePicker'],
      demo: 'DatePicker',
      blurb:
        'A native date or date-and-time field in the TextField look, its label wrapped above the value when long. Values stay native strings such as 2026-11-13, and a clear button empties the field in one click.',
    },
    {
      id: 'textarea',
      category: 'Textarea',
      title: 'Textarea',
      symbols: ['Textarea'],
      demo: 'Textarea',
      blurb:
        'A multi-line field that grows with its text up to maxRows, then scrolls. Your onKeyDown decides what Enter does.',
    },
    {
      id: 'otp-input',
      category: 'OtpInput',
      title: 'OtpInput',
      symbols: ['OtpInput'],
      demo: 'OtpInput',
      blurb:
        'One box per digit. Focus hops forward, paste fills them all, and status waves or shakes after you check the code.',
    },
    {
      id: 'expanding-search',
      category: null,
      group: 'Forms',
      title: 'ExpandingSearch',
      symbols: ['ExpandingSearch'],
      demo: 'ExpandingSearch',
      blurb:
        'A search icon that stretches into a field over its neighbours, with suggestions dropping in one by one.',
    },
    {
      id: 'frequency-slider',
      category: 'Slider',
      title: 'FrequencySlider',
      symbols: ['FrequencySlider'],
      demo: 'FrequencySlider',
      blurb:
        'A native range with an equalizer that swells under the thumb and grows with the value.',
    },
    {
      id: 'momentum-slider',
      category: 'Slider',
      title: 'MomentumSlider',
      symbols: ['MomentumSlider'],
      demo: 'MomentumSlider',
      blurb:
        'A range whose value bubble swings with the drag and settles when you let go. Marks label the stops. Also exported as Slider.',
    },
    {
      id: 'slider',
      category: 'Slider',
      title: 'Slider',
      symbols: ['Slider'],
      demo: 'Slider',
      blurb:
        'MomentumSlider under the generic name, with the same props as the drawn and matrix Slider.',
    },
    {
      id: 'liquid-switch',
      category: 'Switch',
      title: 'LiquidSwitch',
      symbols: ['LiquidSwitch'],
      demo: 'LiquidSwitch',
      blurb:
        'An on/off switch whose thumb stretches mid-travel and wobbles to a stop. Also exported as Switch.',
    },
    {
      id: 'select',
      category: 'Select',
      title: 'Select',
      symbols: ['Select'],
      demo: 'Select',
      blurb:
        'A listbox with codes, hints and typeahead. The popover escapes clipped containers. Use clearable to add a clear option.',
    },
    {
      id: 'switch',
      category: 'Switch',
      title: 'Switch',
      symbols: ['Switch'],
      demo: 'Switch',
      blurb:
        'LiquidSwitch under the generic name, with the same props as the drawn and matrix Switch.',
    },
    {
      id: 'spring-checkbox',
      category: 'Checkbox',
      title: 'SpringCheckbox',
      symbols: ['SpringCheckbox'],
      demo: 'SpringCheckbox',
      blurb:
        'A native checkbox that squashes under the press, fills from the centre and pops its tick. Also exported as Checkbox.',
    },
    {
      id: 'checkbox',
      category: 'Checkbox',
      title: 'Checkbox',
      symbols: ['Checkbox'],
      demo: 'Checkbox',
      blurb:
        'SpringCheckbox under the generic name, with the same props as the drawn and matrix Checkbox.',
    },
    {
      id: 'like-button',
      category: null,
      group: 'Actions',
      title: 'LikeButton',
      symbols: ['LikeButton'],
      demo: 'LikeButton',
      blurb: 'A heart that pops and throws sparks when liked, with a count that rolls along.',
    },
    {
      id: 'mute-toggle',
      category: null,
      group: 'Actions',
      title: 'MuteToggle',
      symbols: ['MuteToggle'],
      demo: 'MuteToggle',
      blurb:
        'Mute and unmute in one button: the bell is slashed or rings, and the label rolls with it.',
    },
    {
      id: 'card',
      category: 'Card',
      title: 'Card',
      symbols: ['Card', 'CardHeader', 'CardBody', 'CardFooter'],
      demo: 'Card',
      blurb:
        'A white sheet with a header, body and footer. Use titleAs for the right heading level, including h1.',
    },
    {
      id: 'slip-card',
      category: null,
      group: 'Data & layout',
      title: 'SlipCard',
      symbols: ['SlipCard'],
      demo: 'SlipCard',
      blurb:
        'A card with a note tucked underneath. Pull the tab and the note slides out from under its cover.',
    },
    {
      id: 'accordion',
      category: 'Accordion',
      title: 'Accordion',
      symbols: ['Accordion'],
      demo: 'Accordion',
      blurb:
        'Questions with their answers folded away. One open at a time, or several with multiple.',
    },
    {
      id: 'carousel',
      category: 'Carousel',
      title: 'Carousel',
      symbols: ['Carousel'],
      demo: 'Carousel',
      blurb:
        'A few slides, changed by swipe, arrow keys, buttons or dots. The indicator stretches like a worm on its way.',
    },
    {
      id: 'glide-nav',
      category: 'Nav',
      title: 'GlideNav',
      symbols: ['GlideNav'],
      demo: 'GlideNav',
      blurb:
        'Sidebar navigation where a soft highlight follows the pointer and the active bar springs to your choice. Items with href render as links and need no onChange; attributes sets extra attributes such as data-astro-prefetch on an item. Rendered without hydration (an Astro component with no client directive) it is a static nav that ships no JS: the active bar and hover are CSS. Also exported as Nav.',
    },
    {
      id: 'nav',
      category: 'Nav',
      title: 'Nav',
      symbols: ['Nav'],
      demo: 'Nav',
      blurb: 'GlideNav under the generic name, with the same props as the drawn and matrix Nav.',
    },
    {
      id: 'progress',
      category: 'Progress',
      title: 'Progress',
      symbols: ['Progress'],
      demo: 'Progress',
      blurb:
        'A labelled bar whose fill springs to the value; without a value a segment slides through. Same props as the drawn and matrix Progress.',
    },
    {
      id: 'step-progress',
      category: 'Progress',
      title: 'StepProgress',
      symbols: ['StepProgress'],
      demo: 'StepProgress',
      blurb:
        'Where a wizard is up to. Finished steps get a check, the current one pulses; your own Back and Next drive it. In a narrow track only the current step shows its name.',
    },
    {
      id: 'drill-stack',
      category: 'Nav',
      title: 'DrillStack',
      symbols: ['DrillStack'],
      demo: 'DrillStack',
      blurb:
        'Drill into a hierarchy one level at a time; each level slides onto the stack and breadcrumbs pull you back out.',
    },
    {
      id: 'progress-ring',
      category: 'Progress',
      title: 'ProgressRing',
      symbols: ['ProgressRing'],
      demo: 'ProgressRing',
      blurb:
        'A ring that sweeps to the value while the number counts along; 100% turns into a check.',
    },
    {
      id: 'odometer',
      category: null,
      group: 'Data & layout',
      title: 'Odometer',
      symbols: ['Odometer'],
      demo: 'Odometer',
      blurb:
        'Rolling digits for any number that changes. It is decorative, so label whatever holds it.',
    },
    {
      id: 'tooltip',
      category: 'Tooltip',
      title: 'Tooltip',
      symbols: ['Tooltip'],
      demo: 'Tooltip',
      blurb:
        'An info button whose note springs up on hover, focus or click; Escape puts it away. Same props as the drawn Tooltip.',
    },
    {
      id: 'multi-select',
      category: 'MultiSelect',
      title: 'MultiSelect',
      symbols: ['MultiSelect'],
      demo: 'MultiSelect',
      blurb:
        'Search labels and hints, select several options, and remove them from the chips inside the field. The popover escapes clipped containers, stays open while selecting, and closes when focus leaves.',
    },
    {
      id: 'table',
      category: 'Table',
      title: 'Table & TableColumnsMenu',
      symbols: ['Table', 'TableColumnsMenu'],
      demo: 'Table',
      blurb:
        'A native table whose columns resize by dragging a header edge or with the arrow keys; Enter or a double-click resets. Widths arrive once per change, ready to save. TableColumnsMenu picks the columns to hide; pass the rest to Table. Its size matches the toolbar buttons beside it.',
    },
  ],
  matrix: [
    {
      id: 'scan-button',
      category: null,
      group: 'Actions',
      title: 'ScanButton',
      symbols: ['ScanButton'],
      demo: 'ScanButton',
      blurb:
        'The call to action: HUD brackets open up and a light bar sweeps across while it is hovered or focused.',
    },
    {
      id: 'button',
      category: 'Button',
      title: 'Button',
      symbols: ['Button', 'buttonClassName'],
      demo: 'Button',
      blurb:
        'Five variants, three sizes, a loading state, square and bracketed. Same props as the drawn Button; links borrow the look. Medium is --motiv-field-height, the height of Select and TextField, and small is --motiv-control-height, so data-density="compact" shrinks them.',
    },
    {
      id: 'icon-button',
      category: 'IconButton',
      title: 'IconButton & IconButtonGroup',
      symbols: ['IconButton', 'IconButtonGroup'],
      demo: 'IconButton',
      blurb:
        'Icon-only buttons named by their label. Brackets lock onto the one under the pointer. Size sm and xs (row height) shrink the box and its corner brackets; size="sm" on IconButtonGroup makes a compact group; shape="round" makes it circular.',
    },
    {
      id: 'glitch-theme-toggle',
      category: 'ThemeToggle',
      title: 'GlitchThemeToggle',
      symbols: ['GlitchThemeToggle'],
      demo: 'GlitchThemeToggle',
      blurb:
        'Reports clicks, your app owns the theme. The icon swaps through an RGB-split glitch; reduced motion swaps it plainly. Leave out dark and it follows data-theme on the root, with the icon picked by CSS before hydration and no glitch on load. Also exported as ThemeToggle.',
    },
    {
      id: 'theme-toggle',
      category: 'ThemeToggle',
      title: 'ThemeToggle',
      symbols: ['ThemeToggle'],
      demo: 'ThemeToggle',
      blurb:
        'GlitchThemeToggle under the generic name, with the same props as the kinetic and drawn ThemeToggle.',
    },
    {
      id: 'signal-burger',
      category: 'MenuButton',
      title: 'SignalBurger',
      symbols: ['SignalBurger'],
      demo: 'SignalBurger',
      blurb:
        'A menu button whose bars pulse like an equalizer on hover and jump to an X in steps. Also exported as MenuButton.',
    },
    {
      id: 'menu-button',
      category: 'MenuButton',
      title: 'MenuButton',
      symbols: ['MenuButton'],
      demo: 'MenuButton',
      blurb:
        'SignalBurger under the generic name, with the same props as the kinetic and drawn MenuButton.',
    },
    {
      id: 'card',
      category: 'Card',
      title: 'Card',
      symbols: ['Card', 'CardHeader', 'CardBody', 'CardFooter'],
      demo: 'Card',
      blurb:
        'A bracketed panel with a heading, words and actions. Use titleAs for the right heading level, including h1. Header actions wrap under the heading in a narrow card.',
    },
    {
      id: 'text-field',
      category: 'TextField',
      title: 'TextField',
      symbols: ['TextField'],
      demo: 'TextField',
      blurb:
        'A labelled input behind a > prompt, with a hint that stays put. The box is as high as --motiv-field-height. labelPosition="hidden" keeps the label for screen readers in a row-height box; the label always sits above, so float and above look the same. type="color" shows a square swatch.',
    },
    {
      id: 'textarea',
      category: 'Textarea',
      title: 'Textarea',
      symbols: ['Textarea'],
      demo: 'Textarea',
      blurb: 'A multi-line field behind a > prompt that grows up to maxRows, then scrolls.',
    },
    {
      id: 'decode-secret-field',
      category: null,
      group: 'Forms',
      title: 'DecodeSecretField',
      symbols: ['DecodeSecretField'],
      demo: 'DecodeSecretField',
      blurb:
        'A secret input whose eye decodes the value character by character, painted over the still-masked field.',
    },
    {
      id: 'terminal-select',
      category: 'Select',
      title: 'TerminalSelect',
      symbols: ['TerminalSelect'],
      demo: 'TerminalSelect',
      blurb:
        'A select-only combobox in a bracketed terminal field. Use clearable to add a clear option.',
    },
    {
      id: 'select',
      category: 'Select',
      title: 'Select',
      symbols: ['Select'],
      demo: 'Select',
      blurb: 'TerminalSelect with the drawn Select props. Use clearable to add a clear option.',
    },
    {
      id: 'checkbox',
      category: 'Checkbox',
      title: 'Checkbox',
      symbols: ['Checkbox'],
      demo: 'Checkbox',
      blurb: 'A native checkbox, drawn as [ ] and [x]; an indeterminate input shows [-].',
    },
    {
      id: 'switch',
      category: 'Switch',
      title: 'Switch',
      symbols: ['Switch'],
      demo: 'Switch',
      blurb: 'An on/off switch that reads [ON ] or [OFF]; screen readers hear the switch state.',
    },
    {
      id: 'slider',
      category: 'Slider',
      title: 'Slider',
      symbols: ['Slider'],
      demo: 'Slider',
      blurb: 'A native range over a bracketed bar that fills block by block, with a value readout.',
    },
    {
      id: 'radio',
      category: 'Radio',
      title: 'Radio & RadioGroup',
      symbols: ['Radio', 'RadioGroup'],
      demo: 'Radio',
      blurb:
        'One choice out of a few, drawn as ( ) and (*). RadioGroup wraps the fieldset and legend.',
    },
    {
      id: 'hud-tabs',
      category: 'Tabs',
      title: 'HudTabs',
      symbols: ['HudTabs'],
      demo: 'HudTabs',
      blurb:
        'A tablist whose bracketed target slides to the selected tab, with a target readout underneath. With fill it stretches to a sized parent and scrolls the open panel.',
    },
    {
      id: 'tabs',
      category: 'Tabs',
      title: 'Tabs',
      symbols: ['Tabs'],
      demo: 'Tabs',
      blurb:
        'HudTabs with the drawn Tabs props: each item carries its own panel. With fill it stretches to a sized parent.',
    },
    {
      id: 'segmented-control',
      category: 'SegmentedControl',
      title: 'SegmentedControl',
      symbols: ['SegmentedControl'],
      demo: 'SegmentedControl',
      blurb:
        'Two to four views side by side. A bracketed lock-on box steps to the choice, and its hint types out behind a prompt.',
    },
    {
      id: 'chips',
      category: 'Chips',
      title: 'Chips',
      symbols: ['Chips'],
      demo: 'Chips',
      blurb:
        'Toggle chips for filtering a list, each with a [x] box. A summary line and [Clear] sit below.',
    },
    {
      id: 'otp-input',
      category: 'OtpInput',
      title: 'OtpInput',
      symbols: ['OtpInput'],
      demo: 'OtpInput',
      blurb:
        'Bracketed digit cells with a blinking underscore caret. Paste fills them all; a right code locks in with a glow, a wrong one glitches the row.',
    },
    {
      id: 'command-menu',
      category: 'CommandMenu',
      title: 'CommandMenu',
      symbols: ['CommandMenu'],
      demo: 'CommandMenu',
      blurb:
        'A > search_ prompt that opens a HUD list of commands with a ▸ on the active one. Arrow keys move, Escape closes, ⌘K / Ctrl K if you ask for it. Pass open and onOpenChange to control it; every controlled opening focuses the first command. A disabled command stays visible with its disabledReason but does not run; size="sm" makes a compact launcher.',
    },
    {
      id: 'chevron-nav',
      category: 'Nav',
      title: 'ChevronNav',
      symbols: ['ChevronNav'],
      demo: 'ChevronNav',
      blurb:
        'Sidebar navigation in sections. The current item is outlined; items that open a subtree carry a chevron. onChange is optional, so href items can be plain links.',
    },
    {
      id: 'nav',
      category: 'Nav',
      title: 'Nav',
      symbols: ['Nav'],
      demo: 'Nav',
      blurb:
        'ChevronNav as one flat list with the GlideNav props; counts follow the label. Items with href render as links and need no onChange; attributes adds e.g. data-astro-prefetch.',
    },
    {
      id: 'progress',
      category: 'Progress',
      title: 'Progress',
      symbols: ['Progress'],
      demo: 'Progress',
      blurb:
        'A labelled progress bar cut into blocks, filling in steps. Without a value a block sweeps across.',
    },
    {
      id: 'link',
      category: 'Link',
      title: 'Link',
      symbols: ['Link'],
      demo: 'Link',
      blurb: 'A dashed link with a block highlight. External links open in a new tab and say so.',
    },
    {
      id: 'tooltip',
      category: 'Tooltip',
      title: 'Tooltip',
      symbols: ['Tooltip'],
      demo: 'Tooltip',
      blurb:
        'A bracketed HUD note over an info button, on hover, focus or click. Same props as the drawn Tooltip.',
    },
    {
      id: 'accordion',
      category: 'Accordion',
      title: 'Accordion',
      symbols: ['Accordion'],
      demo: 'Accordion',
      blurb:
        'Stacked HUD rows that expand with a [+] and fold with a [-]. One open at a time, or several with multiple. Same props as the kinetic Accordion.',
    },
    {
      id: 'stepper',
      category: 'Stepper',
      title: 'Stepper',
      symbols: ['Stepper'],
      demo: 'Stepper',
      blurb:
        'A zero-padded terminal readout between [-] and [+]. Arrow keys, Home and End work too. Same props as the kinetic Stepper.',
    },
    {
      id: 'carousel',
      category: 'Carousel',
      title: 'Carousel',
      symbols: ['Carousel'],
      demo: 'Carousel',
      blurb:
        'Slides in a HUD frame with segment indicators and an [01/03] counter; swipe, arrow keys, buttons or segments move it. Same props as the kinetic Carousel.',
    },
    {
      id: 'multi-select',
      category: 'MultiSelect',
      title: 'MultiSelect',
      symbols: ['MultiSelect'],
      demo: 'MultiSelect',
      blurb:
        'A > prompt that opens a search over [ ] and [x] rows; picks show as bracketed chips inside the field. Same props as the kinetic MultiSelect.',
    },
    {
      id: 'date-picker',
      category: 'DatePicker',
      title: 'DatePicker',
      symbols: ['DatePicker'],
      demo: 'DatePicker',
      blurb:
        'A native date or date-and-time field behind a > prompt, with a [×] that clears it. Values stay native strings.',
    },
    {
      id: 'file-upload',
      category: 'FileUpload',
      title: 'FileUpload',
      symbols: ['FileUpload', 'putFile'],
      demo: 'FileUpload',
      blurb:
        'Uploads as log lines with a block progress bar, cancel and retry; failures print a ! line. Same props and putFile helper as the kinetic FileUpload.',
    },
    {
      id: 'confirm',
      category: 'Confirm',
      title: 'Confirm',
      symbols: ['Confirm'],
      demo: 'Confirm',
      blurb:
        'A bracketed HUD panel over a scanline backdrop; the danger action arms once the slug is typed. Same props as the kinetic Confirm.',
    },
    {
      id: 'toast',
      category: 'Toast',
      title: 'Toast',
      symbols: ['Toaster', 'toast', 'dismissToast'],
      demo: 'Toast',
      blurb:
        'Log lines tagged [+] [i] [!] that step in from the edge, with a [×] to dismiss. toast() from any entry shows here; same props as the kinetic Toaster.',
    },
    {
      id: 'table',
      category: 'Table',
      title: 'Table & TableColumnsMenu',
      symbols: ['Table', 'TableColumnsMenu'],
      demo: 'Table',
      blurb:
        'A terminal readout with an uppercase phosphor header and resizable columns; TableColumnsMenu toggles them with [x] boxes and its size sets its trigger button. Same props as the kinetic Table.',
    },
    {
      id: 'badge',
      category: 'Badge',
      title: 'Badge',
      symbols: ['Badge'],
      demo: 'Badge',
      blurb:
        'Uppercase terminal status tag with a square tone border. Tone neutral, success, warning or danger; size sm or md.',
    },
    {
      id: 'dialog',
      category: 'Dialog',
      title: 'Dialog',
      symbols: ['Dialog'],
      demo: 'Dialog',
      blurb:
        'Modal for free content in a bracketed HUD panel over a scanline backdrop. Escape, the close button or a backdrop click call onClose, and focus returns to the opener.',
    },
    {
      id: 'notification-list',
      category: 'NotificationList',
      title: 'NotificationList',
      symbols: ['NotificationList'],
      demo: 'NotificationList',
      blurb:
        'A bracketed terminal bell with a blinking [03] count opens a terminal window of notifications. Dismiss one or all, and focus moves to the next one.',
    },
    {
      id: 'splitter',
      category: 'Splitter',
      title: 'Splitter',
      symbols: ['Splitter'],
      demo: 'Splitter',
      blurb:
        'A dashed phosphor trace for resizing panes with pointer and keyboard. It goes solid on hover and glows while dragged; it previews while you drag, commits on release, and Escape cancels.',
    },
    {
      id: 'action-menu',
      category: 'ActionMenu',
      title: 'ActionMenu',
      entry: '@driif/motiv/matrix/action-menu',
      symbols: ['ActionMenu'],
      demo: 'ActionMenu',
      blurb:
        'A terminal button that opens a phosphor menu of actions, with a caret on the highlighted row, icons, disabled reasons, submenus, a custom trigger and controlled open. Import it from @driif/motiv/matrix/action-menu.',
    },
    {
      id: 'split-button',
      category: 'SplitButton',
      title: 'SplitButton',
      entry: '@driif/motiv/matrix/action-menu',
      symbols: ['SplitButton'],
      demo: 'SplitButton',
      blurb:
        'A bracketed main button with a chevron segment behind a dashed divider that opens alternatives. Import it from @driif/motiv/matrix/action-menu.',
    },
    {
      id: 'data-table',
      category: 'Table',
      title: 'DataTable',
      entry: '@driif/motiv/matrix/data-table',
      symbols: ['DataTable'],
      demo: 'DataTable',
      blurb:
        'The terminal-grid Table for long lists: it mounts only the rows in view and keeps a focused row. Same columns as Table; import from @driif/motiv/matrix/data-table.',
    },
    {
      id: 'markdown',
      category: 'Markdown',
      title: 'Markdown',
      entry: '@driif/motiv/matrix/markdown',
      symbols: ['Markdown'],
      demo: 'Markdown',
      blurb:
        'Safe CommonMark prose as a terminal readout: # heading markers, a > quote gutter and glowing links. Import from @driif/motiv/matrix/markdown.',
    },
    {
      id: 'markdown-editor',
      category: 'MarkdownEditor',
      title: 'MarkdownEditor',
      entry: '@driif/motiv/matrix/markdown',
      symbols: ['MarkdownEditor'],
      demo: 'MarkdownEditor',
      blurb:
        'A terminal Textarea with a live Markdown preview in a phosphor box; follows form reset. Import from @driif/motiv/matrix/markdown.',
    },
  ],
  comic: [
    {
      id: 'button',
      category: 'Button',
      title: 'Button',
      symbols: ['Button', 'buttonClassName'],
      demo: 'Button',
      blurb:
        'Inked buttons with a hard shadow: hover lifts them and boils the hatching, a press sinks them, and every click pops a POW!, BAM! or BOOM! where you clicked. bursts sets the words, [] turns them off; reduced motion skips them. Same props as the drawn Button; links borrow the look. Medium is --motiv-field-height, the height of Select and TextField, and small is --motiv-control-height.',
    },
    {
      id: 'icon-button',
      category: 'IconButton',
      title: 'IconButton & IconButtonGroup',
      symbols: ['IconButton', 'IconButtonGroup'],
      demo: 'IconButton',
      blurb:
        'Icon-only buttons named by their label: inked tiles that tilt and turn gold on hover and burst on click, with the same bursts prop as Button. Size sm and xs (row height) shrink the tile; IconButtonGroup frames several in one panel; shape="round" makes it circular.',
    },
    {
      id: 'link',
      category: 'Link',
      title: 'Link',
      symbols: ['Link'],
      demo: 'Link',
      blurb:
        'Bold text over an orange marker line; hover swipes a gold highlighter across. External links open in a new tab and say so.',
    },
    {
      id: 'card',
      category: 'Card',
      title: 'Card',
      symbols: ['Card', 'CardHeader', 'CardBody', 'CardFooter'],
      demo: 'Card',
      blurb:
        'An inked comic panel with hand-cut corners and a hard shadow. Subtle panels get halftone dots, interactive ones lift and tilt on hover. Use titleAs for the right heading level, including h1. Header actions wrap under the heading in a narrow card.',
    },
    {
      id: 'badge',
      category: 'Badge',
      title: 'Badge',
      symbols: ['Badge'],
      demo: 'Badge',
      blurb:
        'A status sticker: a solid tone with ink lettering and outline. Tone neutral, success, warning or danger; size sm or md.',
    },
    {
      id: 'burst',
      category: null,
      group: 'Feedback',
      title: 'Burst',
      symbols: ['Burst'],
      demo: 'Burst',
      blurb:
        'Starburst lettering for a POW! moment, a price tag or a NEW sticker. Tone gold, orange or green, sized by the --motiv-burst-size token. Decorative and hidden from screen readers unless you give it an aria-label.',
    },
    {
      id: 'theme-toggle',
      category: 'ThemeToggle',
      title: 'ThemeToggle',
      symbols: ['ThemeToggle'],
      demo: 'ThemeToggle',
      blurb:
        'An inked sticker button on halftone dots: the gold sun spins away and the paper moon springs in. It reports clicks; your app sets data-theme. Leave out dark and it follows data-theme on the root, with the icon picked by CSS before hydration, so a server-rendered page needs no pre-paint script.',
    },
    {
      id: 'action-menu',
      category: 'ActionMenu',
      title: 'ActionMenu',
      entry: '@driif/motiv/comic/action-menu',
      symbols: ['ActionMenu'],
      demo: 'ActionMenu',
      blurb:
        'A comic Button that opens an inked panel of actions; the highlighted row pops off the page as an orange sticker. Icons, disabled reasons, submenus, a custom trigger and controlled open. Import it from @driif/motiv/comic/action-menu.',
    },
    {
      id: 'split-button',
      category: 'SplitButton',
      title: 'SplitButton',
      entry: '@driif/motiv/comic/action-menu',
      symbols: ['SplitButton'],
      demo: 'SplitButton',
      blurb:
        'A main comic button that bursts on click and a quiet chevron half behind an inked divider, each lifting on its own; the chevron flips while the menu of alternatives is open. Import it from @driif/motiv/comic/action-menu.',
    },
    {
      id: 'text-field',
      category: 'TextField',
      title: 'TextField',
      symbols: ['TextField'],
      demo: 'TextField',
      blurb:
        'A labelled, inked input box with a hard shadow. On focus it lifts onto an orange shadow and shows the comic focus ring. The hint stays below the box. The box is --motiv-field-height tall. labelPosition="hidden" keeps the label for screen readers and shrinks the box to row height. The label always sits above, so float and above look the same. type="color" fills the box with an inked swatch.',
    },
    {
      id: 'textarea',
      category: 'Textarea',
      title: 'Textarea',
      symbols: ['Textarea'],
      demo: 'Textarea',
      blurb:
        'A multi-line box in the same inked style as TextField. It grows up to maxRows, then scrolls. On focus it lifts onto an orange shadow; an invalid entry turns its outline red.',
    },
    {
      id: 'date-picker',
      category: 'DatePicker',
      title: 'DatePicker',
      symbols: ['DatePicker'],
      demo: 'DatePicker',
      blurb:
        'A native date or date-and-time field in the inked TextField box. A round ink sticker clears it and turns gold on hover. Values stay native strings.',
    },
    {
      id: 'otp-input',
      category: 'OtpInput',
      title: 'OtpInput',
      symbols: ['OtpInput'],
      demo: 'OtpInput',
      blurb:
        'One-time-code digits as small tilted comic panels in Bangers lettering. Filled cells turn gold, and a paste fills them all. A correct code pops the cells green one after another; a wrong one turns them red and shakes the row.',
    },
    {
      id: 'file-upload',
      category: 'FileUpload',
      title: 'FileUpload',
      symbols: ['FileUpload', 'putFile'],
      demo: 'FileUpload',
      blurb:
        'An outline comic button picks files. Each file becomes a small inked panel with a HUD progress meter and cancel, retry and remove actions. Errors show behind a red "!" sticker. Same props and putFile helper as the kinetic FileUpload.',
    },
    {
      id: 'select',
      category: 'Select',
      title: 'Select',
      symbols: ['Select'],
      demo: 'Select',
      blurb:
        'A listbox with codes, hints and typeahead in an inked field with a gold arrow tab. The picked option is filled orange. The popover springs open and escapes clipped containers. Use clearable to add a clear option. Same props as the drawn and matrix Select.',
    },
    {
      id: 'multi-select',
      category: 'MultiSelect',
      title: 'MultiSelect',
      symbols: ['MultiSelect'],
      demo: 'MultiSelect',
      blurb:
        'Search labels and hints and tick several options. Each pick lands as a crooked paper sticker inside the field, with its own remove cross. The panel stays open while you pick and closes when focus leaves. Same props as the kinetic MultiSelect.',
    },
    {
      id: 'checkbox',
      category: 'Checkbox',
      title: 'Checkbox',
      symbols: ['Checkbox'],
      demo: 'Checkbox',
      blurb:
        'A native checkbox in an inked box with a hard shadow. Ticking it stamps the box orange and flashes a gold starburst. An indeterminate input shows a dash.',
    },
    {
      id: 'radio',
      category: 'Radio',
      title: 'Radio & RadioGroup',
      symbols: ['Radio', 'RadioGroup'],
      demo: 'Radio',
      blurb:
        'One choice out of a few. The orange dot springs in with a gold starburst. RadioGroup wraps the fieldset and a lettered legend for you.',
    },
    {
      id: 'switch',
      category: 'Switch',
      title: 'Switch',
      symbols: ['Switch'],
      demo: 'Switch',
      blurb:
        'An on/off switch: an inked pill with ON/OFF lettering that turns green as its paper knob springs across. Screen readers hear the switch state.',
    },
    {
      id: 'slider',
      category: 'Slider',
      title: 'Slider',
      symbols: ['Slider'],
      demo: 'Slider',
      blurb:
        'A native range on an inked rail with a halftone orange fill and a chunky gold thumb that tilts on hover and squashes on grab. The value sits in a tilted sticker. Same props as the drawn and matrix Slider.',
    },
    {
      id: 'segmented-control',
      category: 'SegmentedControl',
      title: 'SegmentedControl',
      symbols: ['SegmentedControl'],
      demo: 'SegmentedControl',
      blurb:
        'Two to four views in an inked strip. An orange sticker springs onto the choice, and its hint pops in below like a caption.',
    },
    {
      id: 'chips',
      category: 'Chips',
      title: 'Chips',
      symbols: ['Chips'],
      demo: 'Chips',
      blurb:
        'Toggle chips for filtering a list. Each one is a sticker that lifts on hover and is slapped down green and tilted, with a check, when picked. A summary line and an underlined Clear sit below.',
    },
    {
      id: 'nav',
      category: 'Nav',
      title: 'Nav',
      symbols: ['Nav'],
      demo: 'Nav',
      blurb:
        'Sidebar navigation with the GlideNav props. The current page is an orange sticker slapped on the list, hover draws a dashed gold outline, and counts sit on ink tags. Items with href render as links and need no onChange; attributes adds e.g. data-astro-prefetch.',
    },
    {
      id: 'tabs',
      category: 'Tabs',
      title: 'Tabs',
      symbols: ['Tabs'],
      demo: 'Tabs',
      blurb:
        'Inked sticker tabs standing on an ink rule, with the drawn Tabs props: each item carries its own panel. The selected tab turns orange and slaps down with a tilt; arrow keys, Home and End move between tabs. With fill it stretches to a sized parent and scrolls the open panel.',
    },
    {
      id: 'menu-button',
      category: 'MenuButton',
      title: 'MenuButton',
      symbols: ['MenuButton'],
      demo: 'MenuButton',
      blurb:
        'Three hand-inked bars that boil on hover and spring into a cross; open, the button sits pressed into its shadow. You own the menu it opens.',
    },
    {
      id: 'stepper',
      category: 'Stepper',
      title: 'Stepper',
      symbols: ['Stepper'],
      demo: 'Stepper',
      blurb:
        'A big lettered number in an inked frame between hand-drawn minus and plus. Every new value pops in and pushing past a limit shakes it. Arrow keys, Home and End work too. Same props as the kinetic Stepper.',
    },
    {
      id: 'command-menu',
      category: 'CommandMenu',
      title: 'CommandMenu',
      symbols: ['CommandMenu'],
      demo: 'CommandMenu',
      blurb:
        'An inked search launcher that pops open a comic panel of commands; the active one turns gold with a ▶ marker and shortcuts sit on paper keycaps. Arrow keys move, Escape closes, ⌘K / Ctrl K if you ask for it. Pass open and onOpenChange to control it; every controlled opening focuses the first command. A disabled command stays visible with its disabledReason but does not run; size="sm" makes a compact launcher.',
    },
    {
      id: 'toast',
      category: 'Toast',
      title: 'Toast',
      symbols: ['Toaster', 'toast', 'dismissToast'],
      demo: 'Toast',
      blurb:
        'Caption boxes that slam in from the edge, tilted, with a tone sticker (✓, i, !), Bangers titles and a gold Undo action. toast() from any entry shows here; same props as the kinetic Toaster.',
    },
    {
      id: 'confirm',
      category: 'Confirm',
      title: 'Confirm',
      symbols: ['Confirm'],
      demo: 'Confirm',
      blurb:
        'A big inked panel that pops over a backdrop of action lines; the danger action arms once the slug is typed and goes BAM! when clicked. Same props as the kinetic Confirm.',
    },
    {
      id: 'dialog',
      category: 'Dialog',
      title: 'Dialog',
      symbols: ['Dialog'],
      demo: 'Dialog',
      blurb:
        'Modal for free content: a big inked panel with a halftone title strip that pops over a backdrop of action lines. Escape, the close button or a backdrop click call onClose, and focus returns to the opener.',
    },
    {
      id: 'notification-list',
      category: 'NotificationList',
      title: 'NotificationList',
      symbols: ['NotificationList'],
      demo: 'NotificationList',
      blurb:
        'An inked bell tile that rings on hover. Its red count sticker pops when the count rises. It opens a comic panel with a gold caption strip and tone tabs on each item. Dismiss one or all, and focus moves to the next one.',
    },
    {
      id: 'progress',
      category: 'Progress',
      title: 'Progress',
      symbols: ['Progress'],
      demo: 'Progress',
      blurb:
        'A game HUD meter: an ink well with a segmented, highlighted fill that springs to the value. Without a value a block hops back and forth. Recolour it with --motiv-progress-accent (HP green, XP gold).',
    },
    {
      id: 'tooltip',
      category: 'Tooltip',
      title: 'Tooltip',
      symbols: ['Tooltip'],
      demo: 'Tooltip',
      blurb:
        'A gold "i" sticker whose note pops up as a speech bubble, tail pointing at it, on hover, focus or click; Escape puts it away. Same props as the drawn Tooltip.',
    },
    {
      id: 'table',
      category: 'Table',
      title: 'Table & TableColumnsMenu',
      symbols: ['Table', 'TableColumnsMenu'],
      demo: 'Table',
      blurb:
        'An inked grid with a sticky ink header lettered in gold Bangers, dashed rules, gold stripes and resizable columns. TableColumnsMenu toggles columns from a comic panel, and its size sets its trigger button. Same props as the kinetic Table.',
    },
    {
      id: 'data-table',
      category: 'Table',
      title: 'DataTable',
      entry: '@driif/motiv/comic/data-table',
      symbols: ['DataTable'],
      demo: 'DataTable',
      blurb:
        'The inked comic Table for long lists: it mounts only the rows in view and keeps a focused row. Same columns as Table; import from @driif/motiv/comic/data-table.',
    },
    {
      id: 'accordion',
      category: 'Accordion',
      title: 'Accordion',
      symbols: ['Accordion'],
      demo: 'Accordion',
      blurb:
        'Retro game dialogue boxes with a double inked frame. A pointer turns when a box opens and a ▼ blinks three times in its corner. One open at a time, or several with multiple. Same props as the kinetic Accordion.',
    },
    {
      id: 'carousel',
      category: 'Carousel',
      title: 'Carousel',
      symbols: ['Carousel'],
      demo: 'Carousel',
      blurb:
        'Slides in a halftone comic panel that swing in on a spring. Round inked arrows go ZIP! on click, with inked dots and a 1/3 counter. Swipe, arrow keys, arrows or dots move it. Same props as the kinetic Carousel.',
    },
    {
      id: 'splitter',
      category: 'Splitter',
      title: 'Splitter',
      symbols: ['Splitter'],
      demo: 'Splitter',
      blurb:
        'An inked gutter line with a hatched grip tab for resizing panes with pointer and keyboard. The grip turns gold on hover and orange while dragged. It previews while you drag, commits on release, and Escape cancels.',
    },
    {
      id: 'markdown',
      category: 'Markdown',
      title: 'Markdown',
      entry: '@driif/motiv/comic/markdown',
      symbols: ['Markdown'],
      demo: 'Markdown',
      blurb:
        'Safe CommonMark prose in comic lettering: Bangers headings with orange underlines, quotes as caption boxes, code in inked panels with an orange shadow. Import from @driif/motiv/comic/markdown.',
    },
    {
      id: 'markdown-editor',
      category: 'MarkdownEditor',
      title: 'MarkdownEditor',
      entry: '@driif/motiv/comic/markdown',
      symbols: ['MarkdownEditor'],
      demo: 'MarkdownEditor',
      blurb:
        'A comic Textarea with a live Markdown preview in an inked panel; follows form reset. Import from @driif/motiv/comic/markdown.',
    },
    {
      id: 'speech-bubble',
      category: null,
      group: 'Data & layout',
      title: 'SpeechBubble',
      symbols: ['SpeechBubble'],
      demo: 'SpeechBubble',
      blurb:
        'Ink-outlined lettering on paper with a hard shadow. tail sends the tail from the bottom edge towards a speaker below-left, below-right or straight below; variant="thought" trails puffs instead.',
    },
    {
      id: 'caption',
      category: null,
      group: 'Data & layout',
      title: 'Caption',
      symbols: ['Caption'],
      demo: 'Caption',
      blurb:
        'A narration caption box, like the corner of a comic panel: a slightly tilted strip with an ink outline, a hard shadow and Bangers lettering. tone is gold (default), orange or green, always with ink text. It renders a <p> and fits its content.',
    },
    {
      id: 'trading-card',
      category: null,
      group: 'Data & layout',
      title: 'TradingCard',
      symbols: ['TradingCard'],
      demo: 'TradingCard',
      blurb:
        'A collectible card with front and back faces. It tilts toward a mouse pointer with a foil shine, and a flip toggle (flipLabel, unique when several cards share a page) turns it over to an orange back with gold rays. The hidden face is inert. Under reduced motion there is no tilt and the flip has no animation.',
    },
  ],
  materia: [
    {
      id: 'button',
      category: 'Button',
      title: 'Button',
      symbols: ['Button', 'buttonClassName'],
      demo: 'Button',
      blurb:
        'Chipped gemstone tablets: turquoise and emerald by day, ember and garnet by night, each with its own cut corners. Hover wakes a glowing crack inside the stone, a press sinks the tablet into its setting. Outline is a marble or oak slab with carved lettering; ghost letters are cut straight into the ground. Links borrow the look. Medium is --motiv-field-height, the height of Select and TextField, and small is --motiv-control-height.',
    },
    {
      id: 'icon-button',
      category: 'IconButton',
      title: 'IconButton & IconButtonGroup',
      symbols: ['IconButton', 'IconButtonGroup'],
      demo: 'IconButton',
      blurb:
        'Icon-only buttons named by their label: uneven stone seals with an engraved ring and a crystal chip set in the rim. Hover lights the icon with energy, a press sinks the seal. Size sm and xs (row height) shrink it; shape="round" makes a near-round disc; IconButtonGroup sets several flush in one carved slab.',
    },
    {
      id: 'link',
      category: 'Link',
      title: 'Link',
      symbols: ['Link'],
      demo: 'Link',
      blurb:
        'Plain bold text over a thin mineral vein; hover or focus runs energy along the vein. External links open in a new tab and say so.',
    },
    {
      id: 'card',
      category: 'Card',
      title: 'Card',
      symbols: ['Card', 'CardHeader', 'CardBody', 'CardFooter'],
      demo: 'Card',
      blurb:
        'A slab of marble or oak with unequal carved corners and a visible thickness along its foot. Outlined cards are cut into the ground instead of resting on it; subtle ones are thin polished inlays. An interactive card lifts and lights a crystal fracture across its corner. Use titleAs for the right heading level. Header actions wrap under the heading in a narrow card.',
    },
    {
      id: 'relic-card',
      category: null,
      group: 'Data & layout',
      title: 'RelicCard',
      symbols: ['RelicCard'],
      demo: 'RelicCard',
      blurb:
        'A card whose surface cracks back into one corner along a glowing fracture to reveal a second layer: marble over crystal, charred oak over embers. It opens on hover, when the card has keyboard focus, or when focus moves into the hidden layer. Screen readers always read both layers.',
    },
    {
      id: 'badge',
      category: 'Badge',
      title: 'Badge',
      symbols: ['Badge'],
      demo: 'Badge',
      blurb:
        'A chipped mineral tag with a small faceted gem inlaid in the tone. Tone neutral, success, warning or danger; size sm or md.',
    },
    {
      id: 'theme-toggle',
      category: 'ThemeToggle',
      title: 'ThemeToggle',
      symbols: ['ThemeToggle'],
      demo: 'ThemeToggle',
      blurb:
        'A celestial stone seal: a dial turns behind an engraved horizon, setting the crystal sun and raising the ember moon. Where the browser has View Transitions and motion is allowed, the new theme is revealed through a fracture. It reports clicks; your app sets data-theme. Leave out dark and it follows data-theme on the root, with the dial set by CSS before hydration.',
    },
    {
      id: 'action-menu',
      category: 'ActionMenu',
      title: 'ActionMenu',
      entry: '@driif/motiv/materia/action-menu',
      symbols: ['ActionMenu'],
      demo: 'ActionMenu',
      blurb:
        'A materia Button that opens a slab of carved strips; the highlighted strip rises and a vein of energy wakes along its edge. Icons, disabled reasons, submenus, a custom trigger and controlled open. Import it from @driif/motiv/materia/action-menu.',
    },
    {
      id: 'split-button',
      category: 'SplitButton',
      title: 'SplitButton',
      entry: '@driif/motiv/materia/action-menu',
      symbols: ['SplitButton'],
      demo: 'SplitButton',
      blurb:
        'Two tablets set edge to edge: the main action and a chevron half, joined by a dark seam that fills with energy while the menu of alternatives is open. Import it from @driif/motiv/materia/action-menu.',
    },
    {
      id: 'text-field',
      category: 'TextField',
      title: 'TextField',
      symbols: ['TextField'],
      demo: 'TextField',
      blurb:
        'A labelled channel engraved into the ground, with carved unequal corners and a small Inter label. On focus the channel brightens and an energy vein draws itself along its floor. With aria-invalid (or a :user-invalid entry) a danger crack opens in the channel and the hint becomes the error, with a faceted "!" mark. The box is --motiv-field-height tall. labelPosition="hidden" keeps the label for screen readers and shrinks it to row height. type="color" sets a polished swatch into the channel.',
    },
    {
      id: 'textarea',
      category: 'Textarea',
      title: 'Textarea',
      symbols: ['Textarea'],
      demo: 'Textarea',
      blurb:
        'A multi-line channel engraved like TextField. It grows up to maxRows, then scrolls. On focus a vein lights along its floor; an invalid entry cracks it and turns the hint into the error with a "!" mark.',
    },
    {
      id: 'date-picker',
      category: 'DatePicker',
      title: 'DatePicker',
      symbols: ['DatePicker'],
      demo: 'DatePicker',
      blurb:
        'A native date or date-and-time field in the engraved TextField channel. The calendar button is a four-pointed star that turns on hover, and a small round seal clears the field. Values stay native strings.',
    },
    {
      id: 'otp-input',
      category: 'OtpInput',
      title: 'OtpInput',
      symbols: ['OtpInput'],
      demo: 'OtpInput',
      blurb:
        'One-time-code digits in a row of small stone sockets, each cut a little differently, with EB Garamond numerals. Filled sockets hold a faint glow, and a paste fills them all. A correct code sends one pulse of light along the row; a wrong one cracks it in the danger colour.',
    },
    {
      id: 'file-upload',
      category: 'FileUpload',
      title: 'FileUpload',
      symbols: ['FileUpload', 'putFile'],
      demo: 'FileUpload',
      blurb:
        'A carved basin under a Roman arch: click it or drop files on it, and light pools inside while a file is dragged over. Each file becomes a small slab tablet with a progress meter and cancel, retry and remove actions. Errors show behind a faceted "!" mark. Same props and putFile helper as the kinetic FileUpload.',
    },
    {
      id: 'select',
      category: 'Select',
      title: 'Select',
      symbols: ['Select'],
      demo: 'Select',
      blurb:
        'A listbox with codes, hints and typeahead in a field carved into the stone; a vein of energy wakes along its foot on hover. The options open on a polished slab: the active strip is lit by a glowing vein, the picked one carries a small faceted gem. The popover escapes clipped containers. Use clearable to add a clear option. Same props as the comic Select.',
    },
    {
      id: 'multi-select',
      category: 'MultiSelect',
      title: 'MultiSelect',
      symbols: ['MultiSelect'],
      demo: 'MultiSelect',
      blurb:
        'Search labels and hints and pick several options. Each pick rests in the carved field as a small chipped mineral tablet with its own remove cross; in the slab below, picked rows set a faceted gem in their socket. The panel stays open while you pick and closes when focus leaves. Same props as the kinetic MultiSelect.',
    },
    {
      id: 'checkbox',
      category: 'Checkbox',
      title: 'Checkbox',
      symbols: ['Checkbox'],
      demo: 'Checkbox',
      blurb:
        'A native checkbox as a square socket sunk into the stone. Ticking it sets a faceted gem into the socket, glowing from within, with the check drawn in light. An indeterminate input shows a dash.',
    },
    {
      id: 'radio',
      category: 'Radio',
      title: 'Radio & RadioGroup',
      symbols: ['Radio', 'RadioGroup'],
      demo: 'Radio',
      blurb:
        'One choice out of a few, each a round stone seal. The picked one holds a glowing cabochon that breathes slowly; reduced motion keeps it still. RadioGroup wraps the fieldset and a carved serif legend for you.',
    },
    {
      id: 'switch',
      category: 'Switch',
      title: 'Switch',
      symbols: ['Switch'],
      demo: 'Switch',
      blurb:
        'An on/off switch: a channel carved into the stone with a pebble knob. Turning it on draws energy along the groove from the left, and the knob takes the light. Screen readers hear the switch state.',
    },
    {
      id: 'slider',
      category: 'Slider',
      title: 'Slider',
      symbols: ['Slider'],
      demo: 'Slider',
      blurb:
        'A native range in a carved channel that a luminous mineral vein fills up to a chipped crystal thumb. The thumb glows on hover and sinks when grabbed. The reading is cut in large serif numerals, and marks sit under engraved measurement lines. Same props as the comic Slider.',
    },
    {
      id: 'rune-scale',
      category: null,
      group: 'Selection',
      title: 'RuneScale',
      symbols: ['RuneScale'],
      demo: 'RuneScale',
      blurb:
        'An intensity control made of twenty standing stones, each with its own silhouette and engraved rune. Lit runes draw themselves in crystal light (embers in dark) and the highest stone glows brightest. One slider: click, drag or touch across the stones, or use the arrows, PageUp/PageDown, Home and End. value or defaultValue, onValueChange, max, label, valueText.',
    },
    {
      id: 'segmented-control',
      category: 'SegmentedControl',
      title: 'SegmentedControl',
      symbols: ['SegmentedControl'],
      demo: 'SegmentedControl',
      blurb:
        'Two to four views on one carved slab, parted by engraved grooves. The chosen segment rises out of the stone and glows from within, and its hint fades in below.',
    },
    {
      id: 'chips',
      category: 'Chips',
      title: 'Chips',
      symbols: ['Chips'],
      demo: 'Chips',
      blurb:
        'Toggle chips for filtering a list: pebbles, each worn to its own shape. Picking one lights it from inside and sets a small gem, ticked in light. A summary line and a carved Clear sit below.',
    },
    {
      id: 'inlay',
      category: null,
      group: 'Selection',
      title: 'Inlay',
      symbols: ['Inlay'],
      demo: 'Inlay',
      blurb:
        'Assign items to named slots by setting faceted CSS crystals into round sockets. Drag a gem onto a socket or back to the tray, or lift it with Space and step through the tray and sockets with the arrows. A set socket lights its engraved ring and breathes with the energy colour; value and onChange are controlled, and a displaced gem swaps or returns to the tray.',
    },
    {
      id: 'nav',
      category: 'Nav',
      title: 'Nav',
      symbols: ['Nav'],
      demo: 'Nav',
      blurb:
        'Sidebar navigation with the GlideNav props, the labels carved into the ground with no boxes. The current page gets a lit energy vein beside it with a small inlaid crystal, hover wakes a faint slab, and counts sit in engraved channels. Items with href render as links and need no onChange; attributes adds e.g. data-astro-prefetch.',
    },
    {
      id: 'tabs',
      category: 'Tabs',
      title: 'Tabs',
      symbols: ['Tabs'],
      demo: 'Tabs',
      blurb:
        'Engraved serif tab labels above a fine groove, with the drawn Tabs props: each item carries its own panel, shown on a slab. A lit vein under the selected tab travels to the next one; arrow keys, Home and End move between tabs. With fill it stretches to a sized parent and scrolls the open panel.',
    },
    {
      id: 'menu-button',
      category: 'MenuButton',
      title: 'MenuButton',
      symbols: ['MenuButton'],
      demo: 'MenuButton',
      blurb:
        'Three grooves carved into a small slab that cross into an X and fill with light when open; open, the slab sits pressed into its setting. You own the menu it opens.',
    },
    {
      id: 'stepper',
      category: 'Stepper',
      title: 'Stepper',
      symbols: ['Stepper'],
      demo: 'Stepper',
      blurb:
        'Two engraved stone medallions joined by a carved channel that holds the number in EB Garamond. Each new value glows briefly, pushing past a limit shakes it, and hovering a medallion lights its rim. Arrow keys, Home and End work too. Same props as the kinetic Stepper.',
    },
    {
      id: 'command-menu',
      category: 'CommandMenu',
      title: 'CommandMenu',
      symbols: ['CommandMenu'],
      demo: 'CommandMenu',
      blurb:
        'A search channel carved into the ground that opens a polished slab of commands. Each command is a strip; the active one sinks and lights a vein, and shortcuts sit on small stone keys. Arrow keys move, Escape closes, ⌘K / Ctrl K if you ask for it. Pass open and onOpenChange to control it; every controlled opening focuses the first command. A disabled command stays visible with its disabledReason but does not run; size="sm" makes a compact launcher.',
    },
    {
      id: 'toast',
      category: 'Toast',
      title: 'Toast',
      symbols: ['Toaster', 'toast', 'dismissToast'],
      demo: 'Toast',
      blurb:
        'Small chipped tablets that slide in from the edge, each with a faceted tone gem (✓, i, !). A success sends one pulse of light along the top edge; an error opens an ember crack along the foot. toast() from any entry shows here; same props as the kinetic Toaster.',
    },
    {
      id: 'confirm',
      category: 'Confirm',
      title: 'Confirm',
      symbols: ['Confirm'],
      demo: 'Confirm',
      blurb:
        'A thick carved slab rising over a dimmed, vignetted backdrop. The destructive action is a danger tablet that arms once the slug is typed. Same props as the kinetic Confirm.',
    },
    {
      id: 'dialog',
      category: 'Dialog',
      title: 'Dialog',
      symbols: ['Dialog'],
      demo: 'Dialog',
      blurb:
        'Modal for free content: a thick slab with carved corners and visible thickness, its title engraved above a fine groove, over a dimmed, vignetted backdrop. Escape, the close seal or a backdrop click call onClose, and focus returns to the opener.',
    },
    {
      id: 'notification-list',
      category: 'NotificationList',
      title: 'NotificationList',
      symbols: ['NotificationList'],
      demo: 'NotificationList',
      blurb:
        'A round stone seal with a carved bell that sways on hover; the count is a cut garnet that flares when it rises. It opens a slab of stacked thin tablets, each marked by a small glowing gem in its tone. Dismiss one or all, and focus moves to the next one.',
    },
    {
      id: 'progress',
      category: 'Progress',
      title: 'Progress',
      symbols: ['Progress'],
      demo: 'Progress',
      blurb:
        'A mineral vein carved into the ground that fills with luminous energy, brightest at its tip, with the value in EB Garamond numerals. Without a value a soft light drifts along the vein. Recolour it with --motiv-progress-accent.',
    },
    {
      id: 'astrolabe',
      category: null,
      group: 'Feedback',
      title: 'Astrolabe',
      symbols: ['Astrolabe'],
      demo: 'Astrolabe',
      blurb:
        'A progress dial on a round plate: 60 engraved marks, a star map that turns with the value, and an energy arc with a four-pointed star at its tip around the percentage in EB Garamond. value and max; leave out value and a quarter arc orbits slowly. Size it with width.',
    },
    {
      id: 'moon-phases',
      category: null,
      group: 'Feedback',
      title: 'MoonPhases',
      symbols: ['MoonPhases'],
      demo: 'MoonPhases',
      blurb:
        'Progress as a row of moons waxing from crescent to full. Each moon lights up once progress reaches it, and the next one warms as progress nears. value, max, count (8) and label.',
    },
    {
      id: 'orrery',
      category: null,
      group: 'Feedback',
      title: 'Orrery',
      symbols: ['Orrery'],
      demo: 'Orrery',
      blurb:
        'A loading indicator: three bodies circle a glowing core on tilted elliptical orbits. It announces itself as a status with a hidden label ("Loading"). It stands still under reduced motion. Size it with width.',
    },
    {
      id: 'tooltip',
      category: 'Tooltip',
      title: 'Tooltip',
      symbols: ['Tooltip'],
      demo: 'Tooltip',
      blurb:
        'A carved "i" in a socket sunk into the ground; its note rises as a thin polished slab with an engraved edge and a small chipped tip, on hover, focus or click. Escape puts it away. Same props as the drawn Tooltip.',
    },
    {
      id: 'table',
      category: 'Table',
      title: 'Table & TableColumnsMenu',
      symbols: ['Table', 'TableColumnsMenu'],
      demo: 'Table',
      blurb:
        'A ledger carved on a marble or oak slab: a sticky EB Garamond header over an engraved rule, rows parted by hairline veins, faint light on the row under the pointer, and resizable columns whose seam fills with energy. A row holding a checked checkbox or radio glows along its left edge. TableColumnsMenu toggles columns from a slab that rises as it opens; its size sets its trigger button. Same props as the kinetic Table.',
    },
    {
      id: 'data-table',
      category: 'Table',
      title: 'DataTable',
      entry: '@driif/motiv/materia/data-table',
      symbols: ['DataTable'],
      demo: 'DataTable',
      blurb:
        'The carved materia Table for long lists: it mounts only the rows in view and keeps a focused row. Same columns as Table; import from @driif/motiv/materia/data-table.',
    },
    {
      id: 'accordion',
      category: 'Accordion',
      title: 'Accordion',
      symbols: ['Accordion'],
      demo: 'Accordion',
      blurb:
        'Stacked stone tablets, each cut a little thicker or thinner. The open tablet lifts and parts along an engraved seam to reveal its panel, and its engraved chevron fills with light. One open at a time, or several with multiple. Same props as the kinetic Accordion.',
    },
    {
      id: 'carousel',
      category: 'Carousel',
      title: 'Carousel',
      symbols: ['Carousel'],
      demo: 'Carousel',
      blurb:
        'Slides as slabs resting in a frame carved into the ground, gliding with a heavy, slow ease. The dots are small cut gems; the current one is set alight and breathes. Garamond 1/3 counter. Swipe, arrow keys, arrows or gems move it. Same props as the kinetic Carousel.',
    },
    {
      id: 'splitter',
      category: 'Splitter',
      title: 'Splitter',
      symbols: ['Splitter'],
      demo: 'Splitter',
      blurb:
        'A seam carved between two panes with a small crystal set into it as the grip. The crystal wakes on hover and glows while dragged or focused. It previews while you drag, commits on release, and Escape cancels.',
    },
    {
      id: 'sortable-list',
      category: null,
      group: 'Data & layout',
      title: 'SortableList',
      symbols: ['SortableList'],
      demo: 'SortableList',
      blurb:
        'A reorderable stack of marble tablets (oak strips at night), each with an engraved three-groove grip. Drag a grip with mouse, touch or pen, or focus it and press Space to lift, arrows to move, Space to drop and Escape to cancel. The lifted tablet tilts and glows at its edge over an engraved drop slot, every step is announced politely, and onReorder gets the new array.',
    },
    {
      id: 'board',
      category: null,
      group: 'Data & layout',
      title: 'Board',
      symbols: ['Board'],
      demo: 'Board',
      blurb:
        'Kanban columns carved as arched Roman niches holding small slab cards. Drag cards within and between columns, or use the keyboard: Up and Down within a column, Left and Right to change column. A column under a card glows faintly, empty columns show an engraved emptyLabel, and onChange gets the new columns.',
    },
    {
      id: 'divider',
      category: null,
      group: 'Data & layout',
      title: 'Divider',
      symbols: ['Divider'],
      demo: 'Divider',
      blurb:
        'An engraved hr that fades at both ends, with a small faceted crystal set in a carved diamond. ornament={false} gives a plain line; orientation="vertical" stands it between inline items.',
    },
    {
      id: 'eclipse',
      category: null,
      group: 'Data & layout',
      title: 'Eclipse',
      symbols: ['Eclipse'],
      demo: 'Eclipse',
      blurb:
        'An illustration of a total eclipse over a star field, with a crystal corona by day and a fiery one by night. The corona brightens and a bead of light moves on the rim toward the pointer. Decorative and hidden from screen readers unless you give it a label.',
    },
    {
      id: 'markdown',
      category: 'Markdown',
      title: 'Markdown',
      entry: '@driif/motiv/materia/markdown',
      symbols: ['Markdown'],
      demo: 'Markdown',
      blurb:
        'Safe CommonMark prose set like an editorial page: carved EB Garamond headings, quotes as marble inlays with a lit vein, code cut into the slab, and an engraved rule with an inlaid crystal. Import from @driif/motiv/materia/markdown.',
    },
    {
      id: 'markdown-editor',
      category: 'MarkdownEditor',
      title: 'MarkdownEditor',
      entry: '@driif/motiv/materia/markdown',
      symbols: ['MarkdownEditor'],
      demo: 'MarkdownEditor',
      blurb:
        'The engraved materia Textarea with a live Markdown preview on a raised slab; follows form reset. Import from @driif/motiv/materia/markdown.',
    },
  ],
};

const slugOf = (name) => name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();

// One page per category (its sections stacked as variants) plus one per style-specific section,
// in sidebar order: by group, then category order.
export function pages(style) {
  const sections = catalog[style];
  return groups.flatMap(({ name: group }) => [
    ...categories
      .filter((category) => category.group === group)
      .map((category) => ({
        slug: slugOf(category.name),
        title: category.name,
        group,
        keywords: category.keywords ?? '',
        // The generic name first, flavored variants after it.
        sections: sections
          .filter((section) => section.category === category.name)
          .sort((a, b) => Number(b.title === category.name) - Number(a.title === category.name)),
      }))
      .filter((page) => page.sections.length),
    ...sections
      .filter((section) => section.category === null && section.group === group)
      .map((section) => ({
        slug: section.id,
        title: section.title,
        group,
        keywords: '',
        sections: [section],
      })),
  ]);
}
