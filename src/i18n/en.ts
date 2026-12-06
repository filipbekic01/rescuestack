import type { Copy } from './types';

export const en = {
  htmlLang: 'en',
  ogLocale: 'en_US',
  meta: {
    title: 'RescueStack — AI in the work, stalled projects',
    description:
      'Remote practice based in Novi Sad, Serbia. AI adoption for engineering teams, and rescue of stalled software projects. Async, with overlap for US and Australian hours.',
    ogAlt:
      'RescueStack — AI in the day-to-day, and stalled projects back to a working state. Filip Bekić, remote from Europe.',
  },
  nav: {
    skip: 'Skip to content',
    menu: 'Menu',
    sections: 'Sections',
    problems: 'Problems',
    offers: 'Offers',
    process: 'Process',
    about: 'About',
    contact: 'Contact',
    book: 'Book a call',
  },
  ids: {
    problems: 'problems',
    offers: 'offers',
    process: 'process',
    about: 'about',
    faq: 'faq',
    contact: 'contact',
  },
  hero: {
    kicker: 'Remote from Europe',
    line1: 'AI in the day-to-day work of a team.',
    line2Before: 'Stalled projects, back to a ',
    line2Em: 'working state',
    line2After: '.',
    lead: 'RescueStack is Filip Bekić’s solo practice. I help an engineering team put AI into the work it already does, and I take a stalled project to a version that runs. About ten years in software, part of that at Microsoft. Senior, direct, no agency layer.',
    primary: 'Book a call',
    subject: 'RescueStack — a call',
    hint: 'I reply myself',
    briefTitle: 'Offers',
    principle: 'Fixed price, agreed upfront.',
    remote: 'Based in Novi Sad, Serbia. Async by default, with overlap for US and Australian hours.',
  },
  problems: {
    index: '01',
    label: 'Problem',
    title: 'Where I can help',
    intro:
      'Two things. Getting AI into how a team works and builds software, and getting a late or stalled project to a version that actually runs.',
    items: [
      {
        title: 'AI never left the trial',
        body: 'The tool is there, but the team still works the old way. It is not clear where AI actually shortens the work, and where it only adds noise.',
      },
      {
        title: 'The project is stuck',
        body: 'It is late or it has stopped, the scope is fuzzy, and nobody can show a version that runs. It needs a diagnosis, and someone who will carry it through.',
      },
      {
        title: 'Code, not only advice',
        body: 'A plan on its own does not move the date. You need someone who can read the state of the work and write, fix, and hand over what was agreed.',
      },
    ],
  },
  offers: {
    index: '02',
    label: 'Offers',
    title: 'Ways of working',
    intro: 'Fixed price, agreed upfront. The durations below are a frame, not a rate card.',
    items: [
      {
        id: 'audit',
        variant: 'standard',
        name: 'AI audit',
        duration: '2–3 days',
        body: 'I review how the team works and how it builds software. Where AI actually saves time, what is worth adopting first, and what to leave alone. You get a concrete adoption plan, not a list of tools.',
      },
      {
        id: 'sprint',
        variant: 'feature',
        name: 'Rescue sprint',
        duration: '2 weeks',
        body: 'I take a stalled project, find out why it stopped, stabilize it, and ship a working version. What “done” means is agreed before we start.',
      },
      {
        id: 'fractional',
        variant: 'light',
        kicker: 'Ongoing AI enablement',
        name: 'Fractional senior',
        duration: 'as needed',
        body: 'A lighter engagement. Part-time in the development work, bringing AI into the day-to-day, when an audit or a sprint is the wrong shape.',
      },
    ],
  },
  process: {
    index: '03',
    label: 'Process',
    title: 'How an engagement goes',
    steps: [
      {
        title: 'A call',
        body: 'You say what is stuck, what needs to work, and by when. Half an hour is usually enough.',
      },
      {
        title: 'An agreement',
        body: 'Scope, outcome, and a fixed price, before any work starts.',
      },
      {
        title: 'The work',
        body: 'I do it myself and report the state in plain language. There is no project manager between us.',
      },
      {
        title: 'Handover',
        body: 'A working version or an adoption plan, and a sensible next step.',
      },
    ],
  },
  about: {
    index: '04',
    label: 'About',
    name: 'Filip Bekić',
    photoAlt: 'Filip Bekić',
    paragraphs: [
      'A product builder who happens to write code, not the other way around. About ten years in software: .NET, PostgreSQL, infrastructure, and a heavy use of AI tools.',
      'I currently work at MyDesigns.io, a product for print-on-demand sellers who update and publish products at scale. Before that, Microsoft. I studied at the Faculty of Technical Sciences (FTN) in Novi Sad.',
      'I run RescueStack alone, and remotely. The call, the code, and the handover are the same person — senior, direct, fast, without agency overhead.',
    ],
    boundary: 'I don’t take blockchain work, or GPU-server work.',
    facts: [
      { label: 'Based in', value: 'Novi Sad, Serbia' },
      { label: 'Working', value: 'Remote, async, overlap with US and Australian hours' },
      { label: 'Languages', value: 'English (professional), Serbian (native)' },
      { label: 'GitHub', value: 'filipbekic01', kind: 'github' },
      { label: 'LinkedIn', value: 'filipbekic01', kind: 'linkedin' },
    ],
    quoteLabel: 'LinkedIn recommendation',
  },
  faq: {
    index: '05',
    label: 'Questions',
    title: 'Questions',
    items: [
      {
        q: 'Do you work alone?',
        a: 'On RescueStack engagements, yes. On purpose. You talk to the person who writes the code — no intermediary, and no agency layer.',
      },
      {
        q: 'Which technologies?',
        a: '.NET, PostgreSQL, cloud and infrastructure, and modern AI coding tools. If a stalled project sits on another stack, the sprint starts from what can actually be stabilized.',
      },
      {
        q: 'Blockchain or GPU servers?',
        a: 'No.',
      },
      {
        q: 'How do you charge?',
        a: 'A fixed price, agreed upfront. It is not listed here, because it depends on the scope rather than a rate card.',
      },
      {
        q: 'Where do you work from?',
        a: 'From Novi Sad, Serbia. The work is remote and async, with overlap for US and Australian time zones.',
      },
      {
        q: 'What does the AI audit produce?',
        a: 'A written review and a concrete plan: where AI saves time, what to introduce first, and what not to touch.',
      },
      {
        q: 'What does a working version mean in the sprint?',
        a: 'The outcome is defined before we start. The aim is a project people can use again and continue from, not an open-ended feature list.',
      },
    ],
  },
  contact: {
    index: '06',
    label: 'Contact',
    title: 'If this is your situation, write.',
    lead: 'Send a short note: what is stuck, and when it needs to work. I reply myself, and we set up a call in the overlap with your hours.',
    primary: 'Book a call',
    subject: 'RescueStack — a call',
    writeTo: 'Write to',
  },
  footer: {
    practice: 'Remote · US and Australia hours',
  },
} satisfies Copy;
