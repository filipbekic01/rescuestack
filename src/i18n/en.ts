import type { Copy } from './types';

export const en = {
  htmlLang: 'en',
  ogLocale: 'en_US',
  meta: {
    title: 'RescueStack — AI in the work, stalled projects',
    description:
      'Filip Bekić, a remote practice based in Novi Sad, Serbia. I help teams use AI in daily work, and I get stalled projects to a working version. Async, with overlap for US and Australian hours.',
    ogAlt: 'RescueStack. Filip Bekić, remote from Novi Sad.',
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
    title:
      'I put AI into the daily work of a team. I get stalled projects back to a working state.',
    lead: 'I’m Filip Bekić. This is my practice. About ten years in software, including time at Microsoft. I work alone.',
    primary: 'Book a call',
    subject: 'RescueStack — a call',
    hint: 'I reply myself',
    principle: 'Fixed price, agreed upfront.',
    remote:
      'I’m based in Novi Sad, Serbia. I work remotely and async, with overlap for US and Australian hours.',
  },
  problems: {
    title: 'Where I can help',
    intro: 'Two things.',
    items: [
      {
        title: 'AI is still a trial',
        body: 'The tool is installed. The team still works the old way. I find where it saves time, and where it only adds noise.',
      },
      {
        title: 'The project is stuck',
        body: 'It is late, or it has stopped. Nobody can show a version that runs. I find out why, and I finish a working version.',
      },
      {
        title: 'You need the code, not only a plan',
        body: 'A plan does not move the date. I read the work, write the code, and hand over what we agreed.',
      },
    ],
  },
  offers: {
    title: 'Offers',
    intro: 'Fixed price, agreed before I start. The times below are a frame, not a rate card.',
    items: [
      {
        id: 'audit',
        name: 'AI audit',
        duration: '2–3 days',
        body: 'I look at how the team works and how it builds software. You get a written plan: where AI saves time, what to try first, and what to leave alone.',
      },
      {
        id: 'sprint',
        name: 'Rescue sprint',
        duration: '2 weeks',
        body: 'I take a stalled project, find why it stopped, stabilize it, and ship a working version. We agree what “done” means before I start.',
      },
      {
        id: 'fractional',
        name: 'Fractional senior',
        duration: 'As needed',
        body: 'Part of the week in the development work, with AI in the daily tasks. For when an audit or a sprint is the wrong shape.',
      },
    ],
  },
  process: {
    title: 'How an engagement goes',
    steps: [
      {
        title: 'A call',
        body: 'You tell me what is stuck, what needs to work, and by when. Half an hour is usually enough.',
      },
      {
        title: 'An agreement',
        body: 'We agree the scope, the outcome, and a fixed price before I start.',
      },
      {
        title: 'The work',
        body: 'I do the work and tell you where it stands. No project manager in between.',
      },
      {
        title: 'Handover',
        body: 'You get a working version, or a written adoption plan, and a clear next step.',
      },
    ],
  },
  about: {
    title: 'About',
    name: 'Filip Bekić',
    photoAlt: 'Filip Bekić',
    paragraphs: [
      'I build products, and I write code because that is how the product gets made. About ten years in software: .NET, PostgreSQL, infrastructure, and AI tools every day.',
      'I work at MyDesigns.io. It is a product for print-on-demand sellers who update and publish products at scale. Before that, Microsoft. I studied at the Faculty of Technical Sciences in Novi Sad.',
      'RescueStack is just me. You talk to the person who writes the code.',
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
    title: 'Questions',
    items: [
      {
        q: 'Do you work alone?',
        a: 'Yes. On purpose. You talk to the person who writes the code.',
      },
      {
        q: 'Which technologies?',
        a: '.NET, PostgreSQL, cloud and infrastructure, and AI coding tools. If a stalled project is on another stack, I start from what I can actually stabilize.',
      },
      {
        q: 'Blockchain or GPU servers?',
        a: 'No.',
      },
      {
        q: 'How do you charge?',
        a: 'A fixed price, agreed upfront. It is not listed here. It depends on the scope.',
      },
      {
        q: 'Where do you work from?',
        a: 'Novi Sad, Serbia. Remote and async, with overlap for US and Australian time zones.',
      },
      {
        q: 'What does the AI audit produce?',
        a: 'A written review and a plan: where AI saves time, what to introduce first, and what not to touch.',
      },
      {
        q: 'What does a working version mean?',
        a: 'We define it before the sprint. The aim is a project people can use again and continue from, not an open list of features.',
      },
    ],
  },
  contact: {
    title: 'If this is your situation, write.',
    lead: 'Tell me what is stuck, and when it needs to work. I reply myself, and we find a time that overlaps your hours.',
    primary: 'Book a call',
    subject: 'RescueStack — a call',
  },
  footer: {
    practice: 'Remote. Overlap with US and Australian hours.',
  },
} satisfies Copy;
