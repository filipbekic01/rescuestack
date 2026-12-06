import type { Copy } from './types';

export const sr = {
  locale: 'sr',
  htmlLang: 'sr-Latn',
  ogLocale: 'sr_RS',
  meta: {
    title: 'RescueStack — AI u radu, projekti koji su stali',
    description:
      'Samostalna praksa Filipa Bekića iz Novog Sada. Uvođenje AI-a u svakodnevni rad i razvoj, i vraćanje zaustavljenih softverskih projekata u radno stanje.',
    ogAlt:
      'RescueStack — AI u svakodnevnom radu i projekti koji su stali. Filip Bekić, Novi Sad.',
  },
  nav: {
    skip: 'Preskoči na sadržaj',
    menu: 'Meni',
    sections: 'Sekcije',
    problems: 'Problemi',
    offers: 'Ponuda',
    process: 'Kako',
    about: 'O meni',
    contact: 'Kontakt',
    book: 'Razgovor',
    languages: 'Jezik',
  },
  ids: {
    problems: 'problemi',
    offers: 'ponuda',
    process: 'saradnja',
    about: 'o-meni',
    faq: 'pitanja',
    contact: 'kontakt',
  },
  hero: {
    kicker: 'Samostalna praksa · Novi Sad',
    line1: 'Uvodim AI u svakodnevni rad tima.',
    line2Before: 'Projekte koji su stali vraćam u ',
    line2Em: 'radno stanje',
    line2After: '.',
    lead: 'RescueStack je samostalna praksa Filipa Bekića iz Novog Sada. Oko deset godina u softveru, deo toga u Microsoftu. Radim sam — senior, direktno, brzo, bez agencijskog sloja.',
    primary: 'Zakažite razgovor',
    subject: 'RescueStack — razgovor',
    hint: 'odgovaram lično',
    briefTitle: 'Predmet',
    principle: 'Fiksna cena, dogovorena unapred.',
    boundary: 'Van opsega: blockchain i GPU serveri.',
  },
  problems: {
    index: '01',
    label: 'Problem',
    title: 'Gde mogu da pomognem',
    intro:
      'Dve stvari. Da AI uđe u način na koji tim radi i gradi softver, i da projekat koji kasni ili stoji stigne do verzije koja radi.',
    items: [
      {
        title: 'AI je ostao na probi',
        body: 'Alat jeste tu, ali tim i dalje radi na stari način. Nije jasno gde AI stvarno skraćuje posao, a gde samo pravi buku.',
      },
      {
        title: 'Projekat stoji',
        body: 'Projekat kasni ili je stao, scope je nejasan, i niko ne može da pokaže verziju koja radi. Treba dijagnoza, i neko ko će to dovesti do kraja.',
      },
      {
        title: 'Treba kod, ne samo savet',
        body: 'Plan sam ne pomera datum. Treba neko ko ume da proceni stanje i da sam napiše, sredi i preda ono što je dogovoreno.',
      },
    ],
  },
  offers: {
    index: '02',
    label: 'Ponuda',
    title: 'Načini rada',
    intro:
      'Fiksna cena, dogovorena unapred. Trajanje ispod je okvir, ne stavka sa cenovnika.',
    items: [
      {
        id: 'audit',
        variant: 'standard',
        name: 'AI audit',
        duration: '2–3 dana',
        body: 'Pregledam kako tim radi i kako gradi softver. Gde AI stvarno štedi vreme, šta vredi uvesti prvo, i šta ostaviti na miru. Dobijate konkretan plan usvajanja, ne spisak alata.',
      },
      {
        id: 'sprint',
        variant: 'feature',
        name: 'Rescue sprint',
        duration: '2 nedelje',
        body: 'Uzmem projekat koji stoji, nađem zašto je stao, stabilizujem ga i isporučim radnu verziju. Šta tačno znači „gotovo“ dogovorimo pre početka.',
      },
      {
        id: 'fractional',
        variant: 'light',
        kicker: 'Tekuće uvođenje AI-a',
        name: 'Senior na deo vremena',
        duration: 'po dogovoru',
        body: 'Lakši angažman. Deo vremena u razvoju, uz uvođenje AI-a u svakodnevni rad, kad audit ili sprint nisu prava mera.',
      },
    ],
  },
  process: {
    index: '03',
    label: 'Saradnja',
    title: 'Kako izgleda saradnja',
    steps: [
      {
        title: 'Razgovor',
        body: 'Kažete šta stoji, šta treba da radi i do kada. Obično stane u pola sata.',
      },
      {
        title: 'Dogovor',
        body: 'Obim, ishod i fiksna cena, pre nego što išta krene.',
      },
      {
        title: 'Rad',
        body: 'Radim sam i javljam stanje jasno. Između nas nema projektnog menadžera.',
      },
      {
        title: 'Predaja',
        body: 'Radna verzija ili plan usvajanja, i šta ima smisla da sledi.',
      },
    ],
  },
  about: {
    index: '04',
    label: 'O meni',
    name: 'Filip Bekić',
    photoAlt: 'Filip Bekić',
    paragraphs: [
      'Pravim proizvode, a kod pišem zato što proizvod tako nastaje — ne obrnuto. Oko deset godina u softveru: .NET, PostgreSQL, infrastruktura, i AI alati u svakodnevnom radu.',
      'Trenutno radim u MyDesigns.io, proizvodu za print-on-demand prodavce koji ažuriraju i objavljuju proizvode u velikom obimu. Pre toga Microsoft. Studirao sam na Fakultetu tehničkih nauka u Novom Sadu.',
      'RescueStack vodim sam. Razgovor, kod i predaja su ista osoba — senior, direktno, brzo, bez agencijskog sloja.',
    ],
    boundary: 'Ne radim blockchain, niti poslove oko GPU servera.',
    facts: [
      { label: 'Lokacija', value: 'Novi Sad, Srbija — rad na daljinu' },
      { label: 'Jezici', value: 'srpski (maternji), engleski (profesionalni)' },
      { label: 'GitHub', value: 'filipbekic01', kind: 'github' },
      { label: 'LinkedIn', value: 'filipbekic01', kind: 'linkedin' },
    ],
    quoteLabel: 'Preporuka na LinkedInu',
  },
  faq: {
    index: '05',
    label: 'Pitanja',
    title: 'Pitanja',
    items: [
      {
        q: 'Da li radite sami?',
        a: 'Na RescueStack angažmanima, da. Namerno. Razgovarate sa osobom koja i piše kod, bez posrednika i bez agencijskog sloja.',
      },
      {
        q: 'Koje tehnologije?',
        a: '.NET, PostgreSQL, infrastruktura i cloud, i savremeni AI alati za kod. Ako projekat stoji na drugom stacku, sprint počinje od onoga što se realno može stabilizovati.',
      },
      {
        q: 'Da li radite blockchain ili GPU servere?',
        a: 'Ne.',
      },
      {
        q: 'Kako se naplaćuje?',
        a: 'Fiksna cena, dogovorena unapred. Nije na sajtu jer zavisi od obima, ne od cenovnika.',
      },
      {
        q: 'Odakle radite?',
        a: 'Iz Novog Sada, na daljinu. Na srpskom i na engleskom.',
      },
      {
        q: 'Šta je rezultat AI audita?',
        a: 'Pisani pregled i konkretan plan: gde AI štedi vreme, šta uvesti prvo, i šta ne dirati.',
      },
      {
        q: 'Šta znači radna verzija u sprintu?',
        a: 'Ishod se definiše pre početka. Cilj je projekat koji ponovo može da se koristi, i na kojem se može nastaviti rad — ne otvorena lista funkcionalnosti.',
      },
    ],
  },
  contact: {
    index: '06',
    label: 'Kontakt',
    title: 'Ako je ovo vaš problem, pišite.',
    lead: 'Pošaljite kratku poruku: šta stoji, i do kada treba da radi. Odgovaram lično i dogovaramo razgovor.',
    primary: 'Zakažite razgovor',
    subject: 'RescueStack — razgovor',
    writeTo: 'Pišite na',
  },
  footer: {
    practice: 'Samostalna praksa',
  },
} satisfies Copy;
