// All copy and links for the site live here, so text can be edited without
// touching markup.

export const site = {
  name: 'RescueStack',
  owner: 'Filip Bekić',
  url: 'https://rescuestackhq.com',
  title: 'RescueStack — AI Software Development and Project Rescue',
  description:
    'Filip Bekić builds, extends and rescues software with AI, with results in the first five days. 10 years of engineering, ex-Microsoft, startup CTO.',
  location: 'Novi Sad, Serbia',
  // Shown next to the photo and in the contact section.
  availability: 'Working with teams in the US and Australia. Calls are scheduled around your time zone.',
  // Email is the primary way to get in touch; LinkedIn and GitHub are secondary.
  linkedin: 'https://www.linkedin.com/in/filipbekic01/',
  github: 'https://github.com/filipbekic01',
  email: 'filip@rescuestackhq.com',
  // Link to a booking page (Calendly, Cal.com). When set, the hero leads with
  // "Book a free call" and the contact section gains a button. Leave empty to hide both.
  booking: 'https://cal.com/rescuestack/intro',
};

export const nav = [
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
];

export const proof = [
  { value: '10 yrs', label: 'shipping production software' },
  { value: 'Microsoft', label: 'former software engineer' },
  { value: 'CTO', label: 'and co-founder of MyDesigns.io' },
  { value: '$1.6M', label: 'raised for the product I built' },
];

export const services = [
  {
    id: 'build',
    number: '01',
    title: 'Build',
    lead: 'A new product, from nothing to production.',
    body: 'You have the business and the idea. I turn it into working software: scoped, designed, built, deployed and handed to you with the keys.',
    points: ['MVPs and first versions', 'Internal tools and dashboards', 'Customer-facing web apps', 'APIs and integrations'],
  },
  {
    id: 'extend',
    number: '02',
    title: 'Extend',
    lead: 'New capabilities on the product you already have.',
    body: 'Your software works, but it needs to do more. I add features, integrations and AI to an existing codebase without the rewrite nobody has budget for.',
    points: ['AI features inside your product', 'Workflow and back-office automation', 'Third-party integrations', 'Performance and scaling work'],
  },
  {
    id: 'rescue',
    number: '03',
    title: 'Rescue',
    lead: 'A stalled project, moving again.',
    body: 'The agency went quiet, the developer left, or the release keeps slipping. I read the code, tell you plainly what state it is in, and get it shipping.',
    points: ['Code and architecture audit', 'Getting builds and deploys stable', 'Finishing half-built features', 'Taking over from a previous team'],
  },
];

export const process = [
  {
    step: '1',
    title: 'Talk',
    body: 'A short call about the business, not the tech. What you need the software to do, what is blocking it, and what a good outcome looks like.',
  },
  {
    step: '2',
    title: 'Audit',
    body: 'I go through the code, infrastructure and backlog, then write up what is there, what is broken and what I would do, in language a non-engineer can act on.',
  },
  {
    step: '3',
    title: 'Ship',
    body: 'Work lands in small, visible pieces. You see the first results running within five days, not a status report, and priorities can change as you learn.',
  },
  {
    step: '4',
    title: 'Hand over',
    body: 'Your repository, your cloud accounts, your documentation. Everything is left so your team, or the next engineer, can carry on without me.',
  },
];

export const work = [
  {
    kind: 'Company',
    name: 'MyDesigns.io',
    role: 'CTO & Co-Founder',
    period: '2021 — now',
    href: 'https://mydesigns.io',
    body: 'A print-on-demand platform I have built and run from the first commit. It takes sellers from idea to store: AI-generated designs, bulk mockups, AI-written listings, and publishing to Etsy, Shopify, TikTok Shop and WooCommerce. The company raised $1.6M.',
    tags: ['.NET', 'PostgreSQL', 'Vue', 'AI', 'Distributed systems'],
  },
  {
    kind: 'Company',
    name: 'Microsoft',
    role: 'Software Development Engineer',
    period: '2020 — 2021',
    href: '',
    body: 'A year of contract engineering on a Microsoft team, building in C# on Azure.',
    tags: ['C#', 'Azure'],
  },
  {
    kind: 'Open source',
    name: 'ResQueue',
    role: 'Author',
    period: 'GitHub',
    href: 'https://github.com/filipbekic01/ResQueue',
    body: 'A web UI for managing SQL-based message transports. It lets teams running MassTransit on PostgreSQL inspect, retry and repair messages without touching the database by hand.',
    tags: ['.NET', 'Vue', 'PostgreSQL'],
  },
  {
    kind: 'Open source',
    name: 'Pgmq.NET',
    role: 'Author',
    period: 'GitHub',
    href: 'https://github.com/filipbekic01/pgmq-dotnet',
    body: 'A strongly typed .NET library for background messaging on the PostgreSQL you already run, with OpenTelemetry traces and metrics built in. No separate broker to operate.',
    tags: ['.NET', 'PostgreSQL', 'OpenTelemetry'],
  },
];

export const timeline = [
  { period: '2021 — now', role: 'CTO & Co-Founder', company: 'MyDesigns.io' },
  { period: '2020 — 2021', role: 'Software Development Engineer', company: 'Microsoft' },
  { period: '2019 — 2020', role: 'Software Developer', company: 'OrderEngine' },
  { period: '2016 — 2019', role: 'Full Stack Developer', company: 'Planeta Sport' },
  { period: '2016', role: 'Backend Developer', company: 'm-pioneers' },
];

export const stack = [
  'C# / .NET',
  'TypeScript',
  'Vue',
  'PostgreSQL',
  'SQL Server',
  'Azure',
  'PHP / Laravel',
  'OpenTelemetry',
  'Grafana',
  'Claude & AI agents',
];

export const faq = [
  {
    q: 'I am not technical. Can we still work together?',
    a: 'Yes, and most of the people I talk to are not. You describe the business problem and the outcome you want. I translate that into software and keep explaining it back in plain language, so you always know what you are paying for.',
  },
  {
    q: 'What does “using AI” actually mean here?',
    a: 'Two things. I build with AI agents, which is why one experienced engineer can now deliver what used to take a small team. And where it helps your business, I put AI into the product itself: automating manual work, drafting content, answering questions from your own data.',
  },
  {
    q: 'Our codebase is a mess. Is it worth saving?',
    a: 'Usually more of it is worth saving than people expect, and the audit answers this before you commit to anything. If a rewrite really is the cheaper path, I will say so and show why.',
  },
  {
    q: 'Who owns the code?',
    a: 'You do. It lives in your repository and runs in your accounts from the first day. There is no lock-in and nothing that only I can operate.',
  },
  {
    q: 'What technologies do you work with?',
    a: 'Mostly .NET, TypeScript, Vue and PostgreSQL on Azure, with PHP and Laravel earlier in my career. On a rescue I work in whatever the project is already written in, since switching stacks is rarely the fix.',
  },
];
