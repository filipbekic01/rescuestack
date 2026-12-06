export type Offer = {
  id: string;
  name: string;
  duration: string;
  body: string;
};

export type Fact = {
  label: string;
  value: string;
  kind?: 'text' | 'github' | 'linkedin';
};

export type Copy = {
  htmlLang: string;
  ogLocale: string;
  meta: {
    title: string;
    description: string;
    ogAlt: string;
  };
  nav: {
    skip: string;
    menu: string;
    sections: string;
    problems: string;
    offers: string;
    process: string;
    about: string;
    contact: string;
    book: string;
  };
  ids: {
    problems: string;
    offers: string;
    process: string;
    about: string;
    faq: string;
    contact: string;
  };
  hero: {
    title: string;
    lead: string;
    primary: string;
    subject: string;
    hint: string;
    principle: string;
    remote: string;
  };
  problems: {
    title: string;
    intro: string;
    items: { title: string; body: string }[];
  };
  offers: {
    title: string;
    intro: string;
    items: Offer[];
  };
  process: {
    title: string;
    steps: { title: string; body: string }[];
  };
  about: {
    title: string;
    name: string;
    photoAlt: string;
    paragraphs: string[];
    boundary: string;
    facts: Fact[];
    quoteLabel: string;
  };
  faq: {
    title: string;
    items: { q: string; a: string }[];
  };
  contact: {
    title: string;
    lead: string;
    primary: string;
    subject: string;
  };
  footer: {
    practice: string;
  };
};
