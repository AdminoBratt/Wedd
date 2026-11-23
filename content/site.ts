// All copy, contacts and credits for the page. Everything here is a placeholder (BRIEF.md): swap the
// real name, phone, email and story in this one file. The page shows no photographs outside the
// portfolio, whose pictures are managed at /admin (content/gallery.json).

export const site = {
  name: 'Sigge Bratt Event',
  city: 'Stockholm',
  lang: 'sv',
  title: 'Sigge Bratt Event: bröllop och företagsevent i Stockholm',
  description:
    'Eventplanerare som planerar hela bröllop och företagsevent i Stockholmsområdet, i alla budgetnivåer. Ring eller mejla för ett första samtal.',
  ogDescription: 'Hela planeringen av bröllop och företagsevent, bara i Stockholmsområdet.',
  themeColor: '#a6b3bc',

  // Contacts: placeholders. The number is all zeros on purpose (never a real, dialable number)
  // and the email is on .example. The email address is never printed on the page.
  phoneDisplay: '08-000 00 00',
  phoneHref: 'tel:+46800000000',
  emailHref: 'mailto:hej@siggebrattevent.example',

  actions: {
    call: 'Ring oss',
    email: 'Mejla oss',
  },

  skipLink: 'Till innehållet',
  menuLabel: 'Meny',
  navLabel: 'Huvudmeny',
  quickLabel: 'Snabbval',

  nav: [
    { href: '#tjanster', label: 'Tjänster' },
    { href: '#arbetsgang', label: 'Arbetsgång' },
    { href: '#portfolio', label: 'Portfolio' },
    { href: '#om', label: 'Om oss' },
    { href: '#fragor', label: 'Frågor' },
  ],

  // hero-word: the h1 ends on one live word that cycles through what is planned (the first is the static text)
  hero: {
    h1: 'I Stockholm planerar vi',
    words: ['bröllop', 'julfester', 'galor', 'konferenser', 'kundkvällar'],
    lead: 'Hela planeringen av bröllop och företagsevent, från första samtalet till dagen, i alla budgetnivåer.',
    facts: [
      { dt: 'Uppdrag', dd: 'Bröllop och företagsevent' },
      { dt: 'Område', dd: 'Stockholmsområdet' },
      { dt: 'Budget', dd: 'Alla budgetnivåer' },
      { dt: 'Pris', dd: 'Offert efter första samtalet' },
    ],
  },

  services: {
    h2: 'Tjänster för bröllop och företag',
    lead: 'Ni har samma kontakt från första samtalet till dagen, oavsett om det gäller ert bröllop eller företagets gala.',
    items: [
      {
        word: 'Bröllop',
        title: 'Planerar hela bröllopet',
        body: 'Lokal, leverantörer, budget och tidsplan, från första mötet till bröllopsdagen. Stora och små budgetar planeras lika noga.',
        includes: ['Lokal', 'Leverantörer', 'Budget och tidsplan', 'Ledning på bröllopsdagen'],
      },
      {
        word: 'Företagsevent',
        title: 'Planerar företagsevent hela vägen',
        body: 'Koncept, lokal, leverantörer, logistik och ledning på plats. Julfester och kundkvällar lika väl som konferenser, galor och lanseringar.',
        includes: ['Koncept', 'Lokal och leverantörer', 'Logistik', 'Ledning på plats'],
      },
    ],
  },

  process: {
    h2: 'Så går planeringen till',
    lead: 'Samma fyra steg för bröllop och företagsevent. Priset får ni i steg två, efter att vi har pratat.',
    steps: [
      {
        title: 'Första samtalet',
        body: 'Ni ringer eller mejlar. Vi pratar om datum, antal gäster, ungefärlig budget och vad som är viktigast för er.',
      },
      {
        title: 'Förslag och offert',
        body: 'Ni får ett skriftligt förslag med upplägg och pris. Ingenting bokas förrän ni har sagt ja.',
      },
      {
        title: 'Planering',
        body: 'Vi bokar lokal och leverantörer, håller budget och tidsplan och stämmer av med er längs vägen.',
      },
      {
        title: 'Dagen',
        body: 'Vi är på plats från första leveransen till sista gästen och tar hand om det som dyker upp.',
      },
    ],
  },

  statement: {
    label: 'Budget',
    // one strong word or phrase goes in <strong> (word-highlight)
    before: 'Vi planerar i ',
    strong: 'alla budgetnivåer',
    after:
      '. Ett litet bröllop i stadshuset och en gala för hela företaget får samma planering. Budgeten avgör vad vi bokar, aldrig hur noga vi är.',
  },

  // the photographs themselves are managed at /admin (content/gallery.json)
  portfolio: {
    h2: 'Bilder från bröllop och företagsevent',
    // one "Se alla" button and dialog per group, each in the admin's order
    all: {
      wedding: { button: 'Se alla bröllopsbilder', title: 'Alla bilder från bröllop' },
      corporate: { button: 'Se alla eventbilder', title: 'Alla bilder från företagsevent' },
    },
    close: 'Stäng',
  },

  about: {
    h2: 'Om Sigge Bratt Event',
    story:
      'Sigge Bratt Event planerar bröllop och företagsevent i Stockholm. Vi arbetar bara här, eftersom vi vill känna lokalerna, leverantörerna och vägarna mellan dem innan vi lovar något.',
    values: [
      { name: 'Alla budgetnivåer', text: 'Vi säger vad budgeten räcker till, också när svaret är mindre än ni hoppats.' },
      { name: 'Bara Stockholm', text: 'Inga destinationsbröllop. Vi arbetar där vi känner lokalerna och leverantörerna.' },
      { name: 'Hela planeringen', text: 'Vi tar inte uppdrag som bara gäller själva dagen, eftersom vi vill stå för helheten.' },
    ],
  },

  faq: {
    h2: 'Frågor om bröllop och företagsevent',
    lead: 'Hittar ni inte svaret här, fråga oss direkt.',
    linkLabel: 'Mejla en fråga',
    items: [
      {
        q: 'Hur långt före bröllopet eller eventet ska vi höra av oss?',
        a: 'Så tidigt ni kan. Populära lokaler i Stockholm bokas ofta långt fram, särskilt lördagar på sommaren. Ring, så säger vi vad som går att få för ert datum.',
      },
      {
        q: 'Planerar ni bröllop och event med liten budget?',
        a: 'Ja. Vi planerar i alla budgetnivåer och säger direkt vad budgeten räcker till. Priset får ni i en skriftlig offert efter första samtalet.',
      },
      {
        q: 'Vad ingår i planeringen?',
        a: 'Allt från första mötet till dagen: lokal, leverantörer, budget, tidsplan och ledning på plats. Offerten visar vad som ingår för just er.',
      },
      {
        q: 'Använder ni egna leverantörer i Stockholm?',
        a: 'Vi föreslår leverantörer i Stockholm som passar budgeten och tar gärna in dem ni redan vill ha. Kontakten med alla sköter vi.',
      },
      {
        q: 'Är bröllop och företagsevent olika uppdrag?',
        a: 'Arbetsgången är densamma. Ett företagsevent har oftare program, teknik och fler som ska godkänna; ett bröllop fler personliga val.',
      },
    ],
  },

  close: {
    h2: 'Ring eller mejla oss',
    lead: 'Första samtalet handlar om ert datum, era gäster och vad ni vill ha.',
  },

  footer: {
    lede: 'Bröllop och företagsevent i Stockholm.',
    columns: [
      { title: 'Uppdrag', links: [{ href: '#tjanster', label: 'Tjänster' }, { href: '#arbetsgang', label: 'Arbetsgång' }] },
      { title: 'Arbete', links: [{ href: '#portfolio', label: 'Portfolio' }, { href: '#budget', label: 'Budget' }] },
      { title: 'Byrån', links: [{ href: '#om', label: 'Om oss' }, { href: '#fragor', label: 'Frågor' }] },
    ],
    placeTitle: 'Plats',
    place: 'Stockholmsområdet',
    year: 2026,
  },

  // Filled from `photos.mjs credits` once the markup uses the photographs.
  credits: {
    line: 'Fotografier via Wikimedia Commons',
    href: '/credits.html',
  },

  deal: `type: service (site-kind other)
     deal: hero word (the client asked for no photographs outside the portfolio; word is the type-led hero for a service),
           nav nav-centre, close close-type (close-photo dropped with the photographs), footer footer-columns (re-dealt: footer-dark's recipe is for software and product, footer-visit needs a street the brief lacks), rhythm dark-band (portfolio), buttons tonal, mark arc,
           palette blush-sage-slate, type source-serif (the first serif pairing: the brief asks for serif display
           headlines; zilla and host were dealt first), radius soft, grounds none
     moments: word-highlight (#budget, the budget statement); photo-chapters dropped with the photographs`,
};

