// ─────────────────────────────────────────────────────────────
//  News. Newest first. `date` is shown as written ("Sep 2025", "2026" …).
//  `html` may contain simple tags such as <i> or <a>.
// ─────────────────────────────────────────────────────────────

export interface NewsItem {
  date: string;
  html: string;
  tag: 'paper' | 'role' | 'event' | 'award';
  link?: string;
}

export const news: NewsItem[] = [
  {
    date: '2026',
    tag: 'paper',
    html: '<b>TACE-Net</b> — recovering a weak FM signal hidden under a stronger one on the same channel — published in <i>IEEE Signal Processing Letters</i>.',
    link: 'https://doi.org/10.1109/LSP.2026.3707807',
  },
  {
    date: '2026',
    tag: 'event',
    html: 'Co-organised the <b>Radar Acoustic Speech Enhancement (RASE) Grand Challenge</b> at ICASSP 2026, Barcelona.',
    link: 'https://doi.org/10.1109/ICASSP55912.2026.11463564',
  },
  {
    date: '2025',
    tag: 'paper',
    html: 'Radar through-barrier speech: joint enhancement and bandwidth extension, published in <i>IEEE Signal Processing Letters</i>.',
    link: 'https://doi.org/10.1109/LSP.2025.3638150',
  },
  {
    date: 'Sep 2025',
    tag: 'role',
    html: 'Joined <b>Temasek Laboratories @ NTU</b> as a Research Scientist, working on RF emission sensing and co-channel FM separation.',
  },
  {
    date: 'Apr 2025',
    tag: 'event',
    html: 'Presented our poster on contactless vital-sign monitoring for multiple people with mmWave MIMO radar at <b>ICASSP 2025</b>, Hyderabad.',
  },
  {
    date: '2024',
    tag: 'paper',
    html: 'Systematic review of radar technology for remote human fall detection published in <i>Multimedia Tools and Applications</i>.',
    link: 'https://doi.org/10.1007/s11042-024-19830-4',
  },
  {
    date: 'Nov 2023',
    tag: 'role',
    html: 'Completed my PhD research at <b>IIT Kharagpur</b> and joined <b>NTU Singapore</b> (School of EEE) as a Research Fellow.',
  },
  {
    date: 'Sep 2023',
    tag: 'award',
    html: 'Received the <b>EURASIP Student Travel Grant</b> to present GNN-based activity recognition at EUSIPCO 2023, Helsinki.',
  },
  {
    date: 'Oct 2022',
    tag: 'event',
    html: 'Presented two papers at <b>IEEE IECON 2022</b> in Brussels, with full institute funding.',
  },
];
