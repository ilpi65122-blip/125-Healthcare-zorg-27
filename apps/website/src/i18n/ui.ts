/**
 * UI strings and home-page copy per locale.
 * EN is the source. NL: short interface labels are in Dutch; care and legal wording stays
 * English until the native-speaker translation lands. Search for TODO(nl-translation).
 */
export const locales = ['en', 'nl'] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = 'en';

export const isLang = (v: unknown): v is Lang => typeof v === 'string' && (locales as readonly string[]).includes(v);

const en = {
  langName: 'English',
  skip: 'Skip to content',
  illustration: 'Illustration',
  scroll: 'Scroll',
  nav: {
    support: 'Support',
    referrers: 'Referrers',
    families: 'Families',
    work: 'Work with us',
    about: 'About',
    contact: 'Contact',
    menu: 'Menu',
    close: 'Close',
    main: 'Main',
    language: 'Language',
  },
  cta: {
    refer: 'Refer a client',
    how: 'How it works',
    touch: 'Get in touch',
    callback: 'Request a call back',
    apply: 'Leave your details',
    send: 'Send message',
    submitReferral: 'Submit referral request',
    signIn: 'Sign in',
    prev: 'Previous',
    next: 'Next',
  },
  footer: {
    tagline: 'Practical, personal support at home for young people, parents and adults.',
    regions: 'Regions',
    regionsPending: 'Regions are being decided.',
    legal: 'Legal',
    privacy: 'Privacy statement',
    complaints: 'Complaints procedure',
    imprint: 'Imprint',
    portal: 'Portal sign-in',
    illustrations: 'Illustrations are illustrations, not photos of clients.',
    status: 'Pre-launch. We are preparing to start our services.',
  },
  nlNotice: '',
  help: { open: 'Need help?', close: 'Close', refer: 'Refer a client', call: 'Request a call back', faq: 'Read common questions' },
  textSize: { bigger: 'Larger text', normal: 'Normal text' },
  home: {
    title: 'Support at home',
    hero: {
      h1: 'Support at home, from the first call to a stable week.',
      sub: 'Practical and personal support for young people, parents and adults in their own home, with a plan approved by a behavioural scientist.',
      marker: 'Step',
      markerSteps: ['First call', 'Intake', 'Plan', 'Daily support', 'Stable week'],
      chips: ['One fixed coach', 'A plan in plain words', 'Morning · afternoon · evening reports'],
      kicker: 'Support at home · young people, parents and adults',
      h1a: 'Support at home,',
      h1b: 'from the first call to a stable week.',
      dayLabel: 'Move through an example day',
      dayNote: 'Example day. Hours and tasks are agreed per client.',
      now: 'Now',
      day: [
        { id: 'morning', name: 'Morning', time: '08:00', title: 'Start the day together', text: 'Getting up, breakfast and a look at today’s plan.', report: 'Morning report sent' },
        { id: 'afternoon', name: 'Afternoon', time: '13:30', title: 'Practical help', text: 'Post, money, appointments and errands, step by step.', report: 'Afternoon report sent' },
        { id: 'evening', name: 'Evening', time: '20:00', title: 'A calm evening', text: 'Routines, rest and a short look back at the day.', report: 'Evening report sent' },
      ],
      coach: { title: 'Same coach', text: 'One familiar face, every visit.' },
      plan: { title: 'Plan in plain words', goals: ['Pay bills on time', 'A steady bedtime', 'Weekly groceries'] },
    },
    pgb: {
      kicker: 'For families with a personal budget',
      title: 'How the personal budget works.',
      sub: 'Four steps from decision to support. Tap a step.',
      steps: [
        { title: 'A decision from your municipality', text: 'You have an indication (decision) from your municipality for support.' },
        { title: 'You choose us', text: 'You choose us as your provider. We talk first, so you know who will come.' },
        { title: 'A care agreement, signed by both', text: 'We sign a care agreement together. It must be signed by you (or your parent or guardian) and by us.' },
        { title: 'The SVB pays from your budget', text: 'The SVB pays us from your budget after we declare the hours.' },
      ],
      source: 'Source for step 3: SVB assessment framework (NBA)',
      sourceHref: 'https://nba.nl/siteassets/wet--en-regelgeving/controleprotocollen/andere-organisaties/svb/20230124-toetsingskader-getrouwheid-zvw-2022-versie-1.0.pdf',
      more: 'Read the full route',
    },
    street: {
      a: 'Support where life happens:',
      b: 'at home, in your own street.',
      chips: ['Young people', 'Parents', 'Adults'],
    },
    trust: [
      { icon: 'person', text: 'One fixed coach' },
      { icon: 'doc', text: 'Plans in plain language' },
      { icon: 'clock', text: 'A report every morning, afternoon and evening' },
      { icon: 'wallet', text: 'Personal budget (PGB)' },
      { icon: 'globe', text: 'English and Dutch' },
    ],
    finder: {
      kicker: 'Find your way',
      title: 'Which support fits?',
      titleEm: 'Three quick questions.',
      privacy: 'Nothing you choose here is saved or sent. No medical questions.',
      restart: 'Start again',
      back: 'Back',
      q1: { q: 'Who are you?', a: [
        { id: 'referrer', label: 'A professional who refers', hint: 'Social worker, GP, youth team, municipality' },
        { id: 'family', label: 'A parent or family member', hint: 'Looking for support for someone close' },
        { id: 'self', label: 'I am looking for support myself', hint: 'Young person, parent or adult' },
      ] },
      q2: { q: 'Who needs support?', a: [
        { id: 'young-parent', label: 'A young parent with a baby' },
        { id: 'moving-out', label: 'A young adult moving out' },
        { id: 'family', label: 'A family at home' },
        { id: 'adult', label: 'An adult living alone' },
      ] },
      q3: { q: 'What matters most right now?', a: [
        { id: 'structure', label: 'Daily structure' },
        { id: 'money', label: 'Money and post' },
        { id: 'parenting', label: 'Parenting and routines' },
        { id: 'home', label: 'Housing and household' },
        { id: 'social', label: 'Contacts and confidence' },
      ] },
      result: {
        kicker: 'A good place to start',
        lead: 'Support at home with one fixed coach, focused on',
        next: { referrer: 'Refer a client', family: 'See how it works for families', self: 'Request a call back' },
        nextHref: { referrer: '/refer/', family: '/families/', self: '/contact/' },
        more: 'Read about our support',
      },
    },
    plan: {
      kicker: 'A plan you can read',
      title: 'Build an example plan.',
      sub: 'Pick up to three life areas. The plan writes itself in plain words, the way we write real ones with you.',
      areas: [
        { id: 'rhythm', label: 'Daily rhythm', goal: 'Get up and go to bed at steady times.', step: 'We plan the mornings and evenings together.' },
        { id: 'money', label: 'Money', goal: 'Pay the fixed bills on time each month.', step: 'We sort the post and set up a simple budget.' },
        { id: 'home', label: 'Housing', goal: 'Keep the home clean and safe.', step: 'A weekly household routine that holds up.' },
        { id: 'parenting', label: 'Parenting', goal: 'Calm routines for the children.', step: 'We practise mornings and bedtimes together.' },
        { id: 'work', label: 'Work or school', goal: 'Go to school or work every week.', step: 'We plan travel, times and contact with school.' },
        { id: 'social', label: 'Social contacts', goal: 'See friends or family every week.', step: 'We find one activity and go together at first.' },
        { id: 'admin', label: 'Admin and post', goal: 'Open and answer letters within a week.', step: 'A fixed moment each week for the post.' },
        { id: 'skills', label: 'Practical skills', goal: 'Do the shopping and cooking yourself.', step: 'A shopping list and simple recipes, step by step.' },
      ],
      card: { title: 'Support plan', example: 'Example', goal: 'Goal', step: 'How we work on it', empty: 'Pick a life area to start.', coach: 'Coach', coachValue: 'One fixed coach', review: 'Review', reviewValue: 'Together, on a set date', approved: 'Approved by a behavioural scientist' },
      max: 'Up to three areas.',
    },
    refcheck: {
      kicker: 'For referrers',
      title: 'Ready to refer?',
      sub: 'Tick off what you have. Nothing is saved: it only helps you prepare.',
      items: [
        'Your name, role and organisation',
        'How we can reach you',
        'Who needs support (first name is enough)',
        'A short description of the situation, without medical details',
        'Whether the client knows about the referral',
      ],
      done: 'You have everything. The form takes a few minutes.',
      progress: 'ready',
    },
    faq: {
      kicker: 'Questions',
      title: 'Questions people ask.',
      search: 'Search the questions',
      none: 'No question matches. Ask us directly.',
      items: [
        { q: 'Who do you support?', a: 'Young people, parents and adults in their own home. For example a young parent with a baby, a young adult moving out, a family at home, or an adult living alone.' },
        { q: 'Will I see the same person every time?', a: 'Yes. Every client has one fixed coach, so you do not have to tell your story again to a new face.' },
        { q: 'What is a support plan?', a: 'A short plan with goals in plain words, written together with you. A behavioural scientist approves it, and we review it together on a set date.' },
        { q: 'How is the support paid for?', a: 'Mainly through a personal budget (PGB). You choose us as your provider, we sign a care agreement together, and the SVB pays us from your budget after we declare the hours.' },
        { q: 'How do referrers stay informed?', a: 'You have one point of contact from the first call to the review, and we keep you involved in the plan.' },
        { q: 'Do your forms ask for medical information?', a: 'No. Our website forms never ask for medical details. We discuss personal matters in person or by phone.' },
        { q: 'Which languages do you work in?', a: 'English and Dutch.' },
        { q: 'In which regions do you work?', a: 'Our regions are being decided. Get in touch and we will tell you if we can help where you live.' },
      ],
    },
    what: {
      kicker: 'What we do',
      statement: 'One coach, one plan, one clear daily report.',
      body: 'We support people at home, for agreed hours each week. The same coach every time, goals in plain words, and a short report after every part of the day.',
      spec: {
        title: 'A typical week',
        rows: [
          ['Coach', 'One, fixed'],
          ['Plan', 'Plain language'],
          ['Reports', 'Morning · afternoon · evening'],
          ['Where', 'At home'],
        ],
        note: 'Hours per week are agreed per client.',
      },
      services: ['Home support', 'Parenting support', 'Daily structure', 'Practical life skills'],
      cards: [
        { title: 'Referrers', text: 'Refer a young person, parent or adult and hear back from a care professional.', href: '/referrers/' },
        { title: 'Families', text: 'Have a personal budget? See how choosing us works, step by step.', href: '/families/' },
        { title: 'Work with us', text: 'Registered youth professional or behavioural scientist? Build something new with us.', href: '/work-with-us/' },
      ],
    },
    how: {
      title: 'How we work',
      line: 'One coach per client, a support plan you can read, and a report every morning, afternoon and evening.',
    },
    journey: {
      kicker: 'The client journey',
      title: 'From first call to a stable home.',
      steps: [
        { title: 'Intake', text: 'We meet the client and the referrer, and listen.' },
        { title: 'Support plan', text: 'Goals in plain words, approved by a behavioural scientist.' },
        { title: 'Daily support', text: 'The same coach, at agreed hours, with daily reports.' },
        { title: 'Review', text: 'We check the goals together and adjust the plan.' },
      ],
    },
    who: {
      kicker: 'Who we support',
      title: 'Pick a situation.',
      note: 'Descriptions of typical situations. Not client stories.',
      items: [
        { id: 'young-parent', label: 'Young parent', title: 'Young parent with a baby', text: 'Structure, household, appointments, and confidence as a parent.', points: ['Daily rhythm with a baby', 'Household and money', 'Appointments and letters', 'Confidence as a parent'] },
        { id: 'moving-out', label: 'Moving out', title: 'Young adult moving out', text: 'Money, housing, daily rhythm, and work or school.', points: ['Budget and bills', 'Finding and keeping a home', 'A steady day and night rhythm', 'Work or school'] },
        { id: 'family', label: 'Family at home', title: 'Family at home', text: 'Routines, parenting support, and calm at home.', points: ['Morning and bedtime routines', 'Parenting support', 'Calm at home', 'Working with school'] },
        { id: 'adult', label: 'Adult alone', title: 'Adult living alone', text: 'Daily structure, admin, and social contacts.', points: ['Daily structure', 'Admin and post', 'Social contacts', 'Practical skills'] },
      ],
    },
    referral: {
      kicker: 'For referrers',
      title: 'From referral to start.',
      steps: [
        { title: 'Send the referral form', text: 'A few details about you and the situation. No medical details.' },
        { title: 'A care professional calls you back', text: 'We discuss the situation by phone.' }, // TODO(content): confirm response time before publishing
        { title: 'Intake with the client', text: 'We meet the client, together with you if you like.' },
        { title: 'Support plan and start', text: 'The plan is written, approved and support begins.' },
      ],
    },
    quality: {
      title: 'Care you can check.',
      sub: 'Every quality fact appears here only once it is confirmed.',
      facts: [
        { claim: 'skjRegisteredStaff', title: 'Registered professionals (SKJ)' },
        { claim: 'plansApprovedByBehaviouralScientist', title: 'Support plans approved by a behavioural scientist' },
        { claim: 'dailyReporting', title: 'Reports three times a day' },
      ],
      pending: 'Our quality commitments are being prepared and will be listed here once they are in place.',
    },
    actors: {
      kicker: 'The model',
      title: 'Three parties, one plan.',
      left: { title: 'Referrer or family', text: 'Asks for support and stays involved.' },
      middle: { title: 'Coordination', text: 'Intake, the support plan, planning and reporting.' },
      right: { title: 'Registered professionals', text: 'Deliver the support at home, every day.' },
      flow: ['Referral', 'Support'],
    },
    services: {
      kicker: 'Services',
      title: 'What support looks like.',
      items: [
        { title: 'Home support', text: 'Support in your own home, for agreed hours per week.', points: ['At home', 'Agreed hours', 'Fixed coach'] },
        { title: 'Parenting support', text: 'Help with routines, boundaries and confidence as a parent.', points: ['Routines', 'Boundaries', 'Confidence'] },
        { title: 'Daily structure', text: 'A rhythm for the day that is realistic and holds up.', points: ['Day and night rhythm', 'Planning', 'Appointments'] },
        { title: 'Practical life skills', text: 'Money, admin, household and finding your way around.', points: ['Money and post', 'Household', 'Getting around'] },
      ],
    },
    why: {
      title: 'Why referrers work with us',
      sub: 'One point of contact from first call to review: you always know who is involved and what is planned.',
      cards: [
        { icon: 'person', title: 'One fixed coach', text: 'The client sees the same person, not a new face every week.' },
        { icon: 'doc', title: 'Plans in plain language', text: 'Goals that the client, family and referrer can all read.' },
        { icon: 'clock', title: 'Daily reporting', text: 'A short report every morning, afternoon and evening.' },
        { icon: 'wallet', title: 'Personal budget', text: 'Personal budget (PGB) now; municipal contracts are our plan.' },
        { icon: 'chat', title: 'Close contact', text: 'We keep the referrer informed and involved.' },
        { icon: 'globe', title: 'English and Dutch', text: 'Support in English and Dutch.' }, // TODO(content): confirm languages
      ],
    },
    contact: {
      title: 'Need support to start?',
      sub: 'Tell us who needs help and we will call you back.',
    },
  },
};

export type Dict = typeof en;

const nl: Dict = {
  ...en,
  langName: 'Nederlands',
  skip: 'Naar de inhoud',
  illustration: 'Illustratie',
  scroll: 'Scroll',
  nav: {
    support: 'Ondersteuning',
    referrers: 'Verwijzers',
    families: 'Gezinnen',
    work: 'Werken bij',
    about: 'Over ons',
    contact: 'Contact',
    menu: 'Menu',
    close: 'Sluiten',
    main: 'Hoofdmenu',
    language: 'Taal',
  },
  cta: {
    refer: 'Cliënt aanmelden',
    how: 'Hoe het werkt',
    touch: 'Neem contact op',
    callback: 'Bel mij terug',
    apply: 'Laat je gegevens achter',
    send: 'Bericht versturen',
    submitReferral: 'Aanmelding versturen',
    signIn: 'Inloggen',
    prev: 'Vorige',
    next: 'Volgende',
  },
  footer: {
    ...en.footer, // TODO(nl-translation): tagline, status, illustrations line
    regions: 'Regio’s',
    legal: 'Juridisch',
    privacy: 'Privacyverklaring',
    complaints: 'Klachtenregeling',
    imprint: 'Colofon',
    portal: 'Inloggen portaal',
  },
  help: { open: 'Hulp nodig?', close: 'Sluiten', refer: 'Cliënt aanmelden', call: 'Bel mij terug', faq: 'Veelgestelde vragen' },
  textSize: { bigger: 'Grotere tekst', normal: 'Normale tekst' },
  nlNotice: 'De Nederlandse vertaling volgt. Tot die tijd staat een deel van de tekst in het Engels.',
  // TODO(nl-translation): all home copy. Care wording is translated by a native speaker, never machine-translated.
  home: en.home,
};

export const ui: Record<Lang, Dict> = { en, nl };
export const t = (lang: Lang): Dict => ui[lang];

/** Site base path without trailing slash: '' on a normal host, '/<repo>' on GitHub Pages. */
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix a root-relative path with the base path: withBase('/favicon.svg'). */
export const withBase = (path: string): string => `${BASE}${path.startsWith('/') ? path : `/${path}`}`;

/** Build a locale-prefixed path: href('nl', '/support/') -> '/nl/support/' (plus base path). */
export const href = (lang: Lang, path = '/'): string => withBase(`/${lang}${path.startsWith('/') ? path : `/${path}`}`);

/** Swap the locale prefix of the current path, keeping the page. */
export const switchLang = (pathname: string, to: Lang): string => {
  const noBase = BASE && pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  const rest = noBase.replace(/^\/(en|nl)(?=\/|$)/, '');
  return href(to, rest || '/');
};

/** True in the static GitHub Pages preview, where forms cannot be sent. */
export const isStaticPreview = import.meta.env.PUBLIC_STATIC_PREVIEW === 'true';
