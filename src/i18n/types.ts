export type Locale = 'sr' | 'en';

export type OfferVariant = 'standard' | 'feature' | 'light';

export type Offer = {
  id: string;
  variant: OfferVariant;
  kicker?: string;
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
  locale: Locale;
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
    languages: string;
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
    kicker: string;
    line1: string;
    line2Before: string;
    line2Em: string;
    line2After: string;
    lead: string;
    primary: string;
    subject: string;
    hint: string;
    briefTitle: string;
    principle: string;
    boundary: string;
  };
  problems: {
    index: string;
    label: string;
    title: string;
    intro: string;
    items: { title: string; body: string }[];
  };
  offers: {
    index: string;
    label: string;
    title: string;
    intro: string;
    items: Offer[];
  };
  process: {
    index: string;
    label: string;
    title: string;
    steps: { title: string; body: string }[];
  };
  about: {
    index: string;
    label: string;
    name: string;
    photoAlt: string;
    paragraphs: string[];
    boundary: string;
    facts: Fact[];
    quoteLabel: string;
  };
  faq: {
    index: string;
    label: string;
    title: string;
    items: { q: string; a: string }[];
  };
  contact: {
    index: string;
    label: string;
    title: string;
    lead: string;
    primary: string;
    subject: string;
    writeTo: string;
  };
  footer: {
    practice: string;
  };
};
