export const siteOrigin = 'https://www.mikal.online';

// The same public pages drive prerendering, sitemap generation and page metadata.
export const pages: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Mikal Callahan — Lead Software Engineer',
    description: 'Mikal Callahan, lead software engineer at National Debt Relief. Work in software performance, architecture and multi-tenancy, plus independent projects and writing.',
  },
  '/projects': {
    title: 'Work — Mikal Callahan',
    description: 'Engineering roles, performance improvements, the Moment meditation app, and experiments by Mikal Callahan.',
  },
  '/thoughts': {
    title: 'Thoughts — Mikal Callahan',
    description: 'Technical talks, poetry and reflections by Mikal Callahan.',
  },
  '/thoughts/on-stillness': {
    title: 'On Stillness — Mikal Callahan',
    description: 'A reflection on listening to the space between sounds.',
  },
  '/thoughts/de-tristesse': {
    title: 'De tristesse — Mikal Callahan',
    description: 'A poem about loss and the memory of a day by the shore.',
  },
  '/thoughts/analog-talk': {
    title: 'Building with AnalogJS — Mikal Callahan',
    description: 'Notes from a TypeScript Montreal talk on file-based routing, Markdown, and APIs in Angular.',
  },
  '/thoughts/analog-talk/analogjs-pt1-meta-framework': {
    title: 'What is a meta-framework? — AnalogJS, part 1',
    description: 'How AnalogJS extends Angular with routing and server rendering.',
  },
  '/thoughts/analog-talk/analogjs-pt2-file-based-routing': {
    title: 'File-based routing — AnalogJS, part 2',
    description: 'Using files and directories to define Angular routes with AnalogJS.',
  },
  '/thoughts/analog-talk/analogjs-pt3-content-routes': {
    title: 'Content routes — AnalogJS, part 3',
    description: 'Using Markdown files as content and pages in an AnalogJS application.',
  },
  '/thoughts/analog-talk/analogjs-pt4-api-routes': {
    title: 'API routes — AnalogJS, part 4',
    description: 'Building server endpoints alongside Angular pages with AnalogJS.',
  },
  '/moment': {
    title: 'Moment — Privacy policy',
    description: 'How Moment handles meditation sessions and optional Apple Health permissions.',
  },
  '/moment/contact': {
    title: 'Moment — Contact and support',
    description: 'Contact Mikal Callahan for help with Moment on iPhone and Apple Watch.',
  },
};
