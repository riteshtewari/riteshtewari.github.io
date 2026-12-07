// ─────────────────────────────────────────────────────────────
//  Your basic details. Edit this file to change them everywhere.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Ritesh Chandra Tewari',
  honorific: 'Dr.',
  shortName: 'Ritesh Tewari',
  initials: 'RT',
  role: 'Research Scientist',
  org: 'Temasek Laboratories @ NTU',
  location: 'Singapore',
  timezone: 'Asia/Singapore',

  // One plain-language sentence about what you do (shown big on the home page).
  tagline:
    'I build radar systems that sense breathing, heartbeats, movement and even speech — without touching anyone, and sometimes through walls.',

  // Used by search engines and link previews.
  description:
    'Dr. Ritesh Chandra Tewari — Research Scientist at Temasek Laboratories @ NTU, Singapore. Radar signal processing, machine learning and RF sensing: contactless vital signs, fall detection, through-wall speech and radio signal separation.',

  keywords: [
    'radar signal processing',
    'machine learning',
    'micro-Doppler',
    'contactless vital sign monitoring',
    'fall detection',
    'human activity recognition',
    'through-wall radar speech',
    'synthetic aperture radar',
    'RF signal separation',
    'software-defined radio',
  ],

  // Email is split so simple spam bots can't read it from the page source.
  emailUser: 'riteshchandratewari',
  emailDomain: 'gmail.com',

  // Leave a link as '' to hide it on the site.
  links: {
    scholar: 'https://scholar.google.com/citations?user=ymPnY-oAAAAJ&hl=en',
    linkedin: 'https://www.linkedin.com/in/ritesh-chandra-tewari-b319569b/',
    orcid: 'https://orcid.org/0000-0002-6771-7001',
    github: '',
  },

  cvPdf: '/cv/Ritesh-Chandra-Tewari-CV.pdf',
};

export const email = `${profile.emailUser}@${profile.emailDomain}`;
