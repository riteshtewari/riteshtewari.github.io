// ─────────────────────────────────────────────────────────────
//  Career, education, skills, equipment, awards and service.
// ─────────────────────────────────────────────────────────────

export interface Step {
  when: string;
  title: string;
  org: string;
  place: string;
  kind: 'work' | 'education';
  points?: string[];
}

export const journey: Step[] = [
  {
    when: 'Sep 2025 – now',
    title: 'Research Scientist',
    org: 'Temasek Laboratories @ NTU',
    place: 'Singapore',
    kind: 'work',
    points: [
      'Detection and localisation of electronic devices from side-channel emissions.',
      'Co-channel FM separation for maritime communication: design and development of the core algorithms.',
    ],
  },
  {
    when: 'Nov 2023 – Apr 2025',
    title: 'Research Fellow',
    org: 'NTU Singapore, School of EEE',
    place: 'Singapore',
    kind: 'work',
    points: [
      'Through-wall speech detection with radar; organising team of the ICASSP 2026 RASE Grand Challenge.',
      'Indoor map reconstruction with radar using Synthetic Aperture Radar (SAR) techniques.',
      'Set up experiments on multiple radar platforms, including USRP 2954 / 2955 SDRs, and built the signal-processing and ML pipeline.',
    ],
  },
  {
    when: '2019 – 2023',
    title: 'Ph.D.',
    org: 'Indian Institute of Technology Kharagpur',
    place: 'Kharagpur, India',
    kind: 'education',
    points: [
      'Advanced Technology Development Centre. Thesis research: human monitoring using radar sensors and machine learning.',
      'Supervised by Prof. Aurobinda Routray and Prof. Jhareswar Maiti. First-year coursework CGPA 8.0 / 10.',
    ],
  },
  {
    when: '2016 – 2018',
    title: 'M.Tech. in Nano Science & Technology',
    org: 'Jadavpur University',
    place: 'Kolkata, India',
    kind: 'education',
    points: ['School of Materials Science and Nanotechnology. CGPA 7.5 / 10.'],
  },
  {
    when: '2011 – 2015',
    title: 'B.Tech. in Electrical Engineering',
    org: 'Kalyani Government Engineering College',
    place: 'Kalyani, India',
    kind: 'education',
    points: ['CGPA 7.93 / 10.'],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: 'Signal processing',
    items: [
      'CW & FMCW radar processing',
      'Micro-Doppler analysis',
      'Synthetic Aperture Radar (SAR)',
      'Kalman filtering',
      'Denoising',
      'Statistical signal processing',
    ],
  },
  {
    group: 'Machine learning',
    items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'OpenCV', 'GANs', 'Transformers', 'Mamba', 'Graph neural networks', 'Contrastive learning'],
  },
  {
    group: 'Programming & tools',
    items: ['Python', 'MATLAB', 'C', 'C++', 'Arduino', 'LabVIEW', 'GNU Radio'],
  },
];

export interface Instrument {
  name: string;
  maker: string;
  kind: 'radar' | 'sdr' | 'lab' | 'embedded';
  band?: string;
  note: string;
}

export const instruments: Instrument[] = [
  { name: 'AWR1642BOOST', maker: 'Texas Instruments', kind: 'radar', band: '76–81 GHz', note: 'Single-chip mmWave FMCW radar' },
  { name: 'AWR2243BOOST', maker: 'Texas Instruments', kind: 'radar', band: '76–81 GHz', note: 'Single-chip and cascaded MIMO configurations' },
  { name: 'TinyRad', maker: 'Analog Devices', kind: 'radar', band: '24 GHz', note: 'FMCW radar evaluation platform' },
  { name: 'HB-100', maker: 'Microwave module', kind: 'radar', band: '10.525 GHz', note: 'CW Doppler radar module' },
  { name: 'RCWL-0516', maker: 'Microwave module', kind: 'radar', band: '≈3.2 GHz', note: 'Low-cost Doppler motion sensor' },
  { name: 'USRP 2954 / 2955', maker: 'NI', kind: 'sdr', band: 'up to 6 GHz', note: 'Software-defined radios for custom radar experiments' },
  { name: 'Spectrum analyzer · VNA · signal generator', maker: 'Rohde & Schwarz', kind: 'lab', note: 'RF characterisation and test' },
  { name: 'Oscilloscope', maker: 'Keysight', kind: 'lab', note: 'Time-domain measurement' },
  { name: 'ESP32 · Raspberry Pi', maker: 'Embedded', kind: 'embedded', note: 'Low-cost acquisition and on-device processing' },
];

export const coursework = [
  'Statistical Signal Processing',
  'Pattern Recognition & Image Understanding',
  'Machine Learning & Deep Learning',
  'Statistical Methods',
  'Programmable & Embedded Systems',
];

export const awards = [
  { year: '2023', text: 'EURASIP Student Travel Grant to attend EUSIPCO 2023, Helsinki, Finland.' },
  { year: '2022', text: 'Full institute funding to attend IEEE IECON 2022, Brussels, Belgium.' },
  { year: '2016–17', text: 'Qualified GATE (Graduate Aptitude Test in Engineering) twice, with scores above 500.' },
  { year: '2011', text: 'Rank 1630 (98.7th percentile) in the West Bengal Joint Entrance Examination.' },
];

export const service = [
  { year: '2026', text: 'Organising-team member, Radar Acoustic Speech Enhancement (RASE) Grand Challenge, ICASSP 2026.' },
  { year: 'Now', text: 'CCSP group representative, Temasek Laboratories Staff Welfare Committee.' },
];
