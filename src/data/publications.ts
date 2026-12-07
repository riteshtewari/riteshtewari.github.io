// ─────────────────────────────────────────────────────────────
//  Publications. Add new papers at the top of the list.
//  - type: 'journal' | 'conference'
//  - topics: ids from `topics` below (used for filters and research pages)
//  - selected: true → also shown on the home page
//  - doi / url / pdf: optional links (leave out if you don't have one)
// ─────────────────────────────────────────────────────────────

export type Topic =
  | 'vital-signs'
  | 'fall-detection'
  | 'through-wall-speech'
  | 'indoor-mapping'
  | 'rf-separation'
  | 'seismic';

export const topics: Record<Topic, string> = {
  'vital-signs': 'Vital signs',
  'fall-detection': 'Fall detection & HAR',
  'through-wall-speech': 'Through-wall speech',
  'indoor-mapping': 'Radar mapping',
  'rf-separation': 'RF signal separation',
  seismic: 'Seismic data',
};

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  venueShort: string;
  year: number;
  type: 'journal' | 'conference';
  topics: Topic[];
  doi?: string;
  url?: string;
  pdf?: string;
  volume?: string;
  pages?: string;
  location?: string;
  selected?: boolean;
  note?: string;
}

export const ME = 'R. C. Tewari';

export const publications: Publication[] = [
  {
    id: 'zhang2026tacenet',
    title:
      'TACE-Net: Two-Stage Asymmetric Conditional Enhancement for Weak-Source Recovery in Co-Channel FM',
    authors: ['Jinming Zhang', 'Haoyang Li', ME, 'Wei Rao', 'Sirajudeen Gulam Razul', 'Eng Siong Chng'],
    venue: 'IEEE Signal Processing Letters',
    venueShort: 'IEEE SPL',
    year: 2026,
    type: 'journal',
    topics: ['rf-separation'],
    doi: '10.1109/LSP.2026.3707807',
    selected: true,
  },
  {
    id: 'tan2026rase',
    title: 'ICASSP 2026 Radar Acoustic Speech Enhancement (RASE) Challenge',
    authors: ['Z.-W. Tan', 'V. G. Reju', ME, 'R. Ding', 'P. A. Naylor', 'A. W. H. Khong'],
    venue: 'IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)',
    venueShort: 'ICASSP 2026',
    year: 2026,
    type: 'conference',
    topics: ['through-wall-speech'],
    doi: '10.1109/ICASSP55912.2026.11463564',
    pages: '21874–21876',
    location: 'Barcelona, Spain',
    note: 'Grand Challenge overview',
    selected: true,
  },
  {
    id: 'tan2025joint',
    title: 'Joint Enhancement and Bandwidth Extension for Radar Through-Barrier Speech Acquisition',
    authors: ['Z.-W. Tan', 'V. G. Reju', ME, 'R. Ding', 'A. W. H. Khong'],
    venue: 'IEEE Signal Processing Letters',
    venueShort: 'IEEE SPL',
    year: 2025,
    type: 'journal',
    topics: ['through-wall-speech'],
    doi: '10.1109/LSP.2025.3638150',
    selected: true,
  },
  {
    id: 'liu2025contactless',
    title: 'Contactless Vital Sign Monitoring for Multiple People Using a Millimeter-wave MIMO Radar',
    authors: ['Y. Liu', 'X. Fu', ME, 'X. Wang', 'A. W. H. Khong'],
    venue: 'IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)',
    venueShort: 'ICASSP 2025',
    year: 2025,
    type: 'conference',
    topics: ['vital-signs'],
    pages: '1–5',
    location: 'Hyderabad, India',
  },
  {
    id: 'tewari2024review',
    title:
      'State-of-the-art radar technology for remote human fall detection: a systematic review of techniques, trends, and challenges',
    authors: [ME, 'A. Routray', 'J. Maiti'],
    venue: 'Multimedia Tools and Applications',
    venueShort: 'MTAP',
    year: 2024,
    type: 'journal',
    topics: ['fall-detection'],
    doi: '10.1007/s11042-024-19830-4',
    selected: true,
  },
  {
    id: 'tewari2023effective',
    title: 'Effective Fall Detection and Post-Fall Breath Rate Tracking using a Low-Cost CW Doppler Radar Sensor',
    authors: [ME, 'S. Sharma', 'A. Routray', 'J. Maiti'],
    venue: 'Computers in Biology and Medicine',
    venueShort: 'Comput. Biol. Med.',
    year: 2023,
    type: 'journal',
    topics: ['fall-detection', 'vital-signs'],
    volume: '164',
    pages: '107315',
    selected: true,
  },
  {
    id: 'palo2024gnn',
    title:
      'A Graph Neural Network Based Approach for Fault Delineation in Seismic Data Using Graph Total Variation and Multigraph',
    authors: ['P. Palo', 'A. Routray', ME],
    venue: 'IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)',
    venueShort: 'ICASSP 2024',
    year: 2024,
    type: 'conference',
    topics: ['seismic'],
    pages: '8786–8790',
  },
  {
    id: 'tewari2023kalman',
    title:
      'Enhanced Robustness in Low-Cost Doppler Radar Based Fall Detection System via Kalman Filter Tracking and Transition Activity Analysis',
    authors: [ME, 'A. Routray', 'J. Maiti'],
    venue: 'IEEE India Council International Conference (INDICON)',
    venueShort: 'INDICON 2023',
    year: 2023,
    type: 'conference',
    topics: ['fall-detection'],
    doi: '10.1109/INDICON59947.2023.10440756',
    pages: '1446–1451',
    location: 'Hyderabad, India',
  },
  {
    id: 'tewari2023gnnhar',
    title: 'A Novel Graph Neural Network based Approach for Human Activity Recognition',
    authors: [ME, 'P. Palo', 'A. Routray', 'J. Maiti'],
    venue: '31st European Signal Processing Conference (EUSIPCO)',
    venueShort: 'EUSIPCO 2023',
    year: 2023,
    type: 'conference',
    topics: ['fall-detection'],
    pages: '780–784',
    location: 'Helsinki, Finland',
  },
  {
    id: 'tewari2022gan',
    title: 'GAN-based Radar Micro-Doppler Augmentation for High Accuracy Fall Detection System',
    authors: [ME, 'P. Palo', 'J. Maiti', 'A. Routray'],
    venue: '48th Annual Conference of the IEEE Industrial Electronics Society (IECON)',
    venueShort: 'IECON 2022',
    year: 2022,
    type: 'conference',
    topics: ['fall-detection'],
    doi: '10.1109/IECON49645.2022.9968957',
    pages: '1–6',
    location: 'Brussels, Belgium',
  },
  {
    id: 'chakraborty2022thin',
    title: 'Identification of Thin Layer Via Source Wave-Field Dictionary Learning',
    authors: ['S. Chakraborty', 'A. Routray', ME],
    venue: '48th Annual Conference of the IEEE Industrial Electronics Society (IECON)',
    venueShort: 'IECON 2022',
    year: 2022,
    type: 'conference',
    topics: ['seismic'],
    doi: '10.1109/IECON49645.2022.9968693',
    pages: '1–6',
    location: 'Brussels, Belgium',
  },
];

// ── helpers ──────────────────────────────────────────────────

export function pubLink(p: Publication): string {
  if (p.doi) return `https://doi.org/${p.doi}`;
  if (p.url) return p.url;
  return `https://scholar.google.com/scholar?q=${encodeURIComponent(`"${p.title}"`)}`;
}

export function toBibtex(p: Publication): string {
  const kind = p.type === 'journal' ? 'article' : 'inproceedings';
  const fields: [string, string | undefined][] = [
    ['title', `{${p.title}}`],
    ['author', p.authors.map((a) => (a === ME ? 'Tewari, Ritesh Chandra' : a)).join(' and ')],
    [p.type === 'journal' ? 'journal' : 'booktitle', p.venue],
    ['year', String(p.year)],
    ['volume', p.volume],
    ['pages', p.pages?.replace('–', '--')],
    ['address', p.location],
    ['doi', p.doi],
  ];
  const body = fields
    .filter(([, v]) => v)
    .map(([k, v]) => `  ${k} = {${v}}`)
    .join(',\n');
  return `@${kind}{${p.id},\n${body}\n}`;
}

export const pubCounts = {
  total: publications.length,
  journal: publications.filter((p) => p.type === 'journal').length,
  conference: publications.filter((p) => p.type === 'conference').length,
  firstAuthor: publications.filter((p) => p.authors[0] === ME).length,
};
