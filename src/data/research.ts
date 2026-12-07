// ─────────────────────────────────────────────────────────────
//  Research themes. Each one gets a card on the home page and
//  its own page at /research/<slug>.
// ─────────────────────────────────────────────────────────────
import type { Topic } from './publications';

export interface ResearchTheme {
  slug: Topic;
  title: string;
  kicker: string; // one short plain-language line
  period: string;
  where: string;
  summary: string; // plain-language explanation
  why: string;
  did: string[];
  specs: string[];
}

export const research: ResearchTheme[] = [
  {
    slug: 'vital-signs',
    title: 'Contactless vital signs',
    kicker: 'Breathing and heart rate, measured from across the room.',
    period: '2019 – 2025',
    where: 'IIT Kharagpur · NTU Singapore',
    summary:
      'Every breath moves your chest by a few millimetres, and every heartbeat by a fraction of a millimetre. A radar senses those tiny movements as changes in the phase of the reflected wave, with no wearables, no wires and no cameras.',
    why: 'Elderly care, sleep monitoring and hospital wards are all places where attaching sensors to a person is uncomfortable, impractical or intrusive.',
    did: [
      'Designed a low-cost 10.525 GHz continuous-wave Doppler radar system for non-contact heart-rate and breathing measurement.',
      'Systematically characterised the noise sources in CW Doppler radar and evaluated signal-processing techniques that improve the accuracy of vital-sign estimates.',
      'Combined fall detection with post-fall breathing-rate tracking in a single low-cost radar sensor (Computers in Biology and Medicine, 2023).',
      'At NTU, worked on monitoring several people at once with a millimetre-wave MIMO radar (ICASSP 2025).',
    ],
    specs: ['10.525 GHz CW Doppler', 'mmWave MIMO', 'Phase demodulation', 'Denoising'],
  },
  {
    slug: 'fall-detection',
    title: 'Fall detection & activity recognition',
    kicker: 'Recognising how people move, and noticing when they fall.',
    period: '2019 – 2024',
    where: 'IIT Kharagpur',
    summary:
      'When a person moves, each part of the body (torso, arms, legs) shifts the radar frequency by a different amount. The resulting micro-Doppler signature works like a fingerprint of the motion, and machine-learning models can learn to read it.',
    why: 'Falls are a major cause of serious injury for older adults who live alone. Radar works in the dark and never records a face, so it can watch over a room where a camera would not be acceptable.',
    did: [
      'Built a fall-detection system around a low-cost 3.18 GHz Doppler radar and machine-learning models, for prompt detection and timely intervention.',
      'Built a real-time radar pipeline that classifies everyday activities such as sitting, standing and walking.',
      'Used GANs to augment radar micro-Doppler data and raise fall-detection accuracy (IECON 2022).',
      'Improved robustness with Kalman-filter tracking and analysis of transition activities (IEEE INDICON 2023).',
      'Applied graph neural networks to 5.8 GHz FMCW radar data to improve activity classification (EUSIPCO 2023).',
      'Wrote a systematic review of radar technology for remote fall detection (Multimedia Tools and Applications, 2024).',
    ],
    specs: ['3.18 GHz Doppler', '5.8 GHz FMCW', 'Micro-Doppler', 'GANs', 'GNNs', 'Kalman filter'],
  },
  {
    slug: 'through-wall-speech',
    title: 'Speech through walls',
    kicker: 'Capturing speech with radio waves, even through a barrier.',
    period: '2023 – 2025',
    where: 'NTU Singapore',
    summary:
      'Speaking makes the throat and face vibrate. A radar pointed at a speaker picks up those vibrations, even through a wall, but the recovered audio is narrow-band and noisy. The research challenge is turning it back into clear, intelligible speech.',
    why: 'It makes speech capture possible where microphones can’t reach, or where they would be drowned out by background noise.',
    did: [
      'Worked on through-wall speech detection with radar as a Research Fellow at NTU’s School of EEE.',
      'Co-authored a method that jointly enhances radar through-barrier speech and extends its bandwidth (IEEE Signal Processing Letters, 2025).',
      'Organising-team member of the ICASSP 2026 Radar Acoustic Speech Enhancement (RASE) Grand Challenge.',
    ],
    specs: ['Radar acoustics', 'Speech enhancement', 'Bandwidth extension', 'Deep learning'],
  },
  {
    slug: 'indoor-mapping',
    title: 'Radar indoor mapping',
    kicker: 'Drawing the layout of a room with radar.',
    period: '2023 – 2025',
    where: 'NTU Singapore',
    summary:
      'Synthetic Aperture Radar (SAR) combines many measurements taken while the sensor moves, so it acts like a much larger antenna and produces a sharper image. Used indoors, it can reconstruct walls and objects in darkness or smoke, where cameras fail.',
    why: 'Mapping that doesn’t depend on light or line of sight is useful for robotics, emergency response and smart buildings.',
    did: [
      'Worked on indoor map reconstruction with radar sensors using SAR techniques.',
      'Set up experiments with multiple radar platforms, including NI USRP 2954 / 2955 software-defined radios.',
      'Developed the radar signal-processing pipeline and the machine-learning algorithms behind the project.',
    ],
    specs: ['SAR imaging', 'USRP SDR', 'FMCW', 'Signal-processing pipeline'],
  },
  {
    slug: 'rf-separation',
    title: 'Radio signal separation & sensing',
    kicker: 'Untangling overlapping radio signals, and finding devices by their emissions.',
    period: '2025 – now',
    where: 'Temasek Laboratories @ NTU',
    summary:
      'When two FM transmissions share one channel, the weaker signal is buried under the stronger one. Separating them is a hard signal-processing problem. So is detecting and locating electronic devices from the faint radio emissions they give off unintentionally.',
    why: 'Clear radio links matter for maritime communication, and sensing unintended emissions helps to find and identify electronic devices.',
    did: [
      'Designing and developing the algorithms for co-channel FM signal separation in maritime communication.',
      'Co-authored TACE-Net, a two-stage network that recovers a weak source from co-channel FM (IEEE Signal Processing Letters, 2026).',
      'Working on the detection and localisation of electronic devices from their side-channel emissions.',
    ],
    specs: ['Co-channel FM', 'VHF', 'Source separation', 'Side-channel emissions'],
  },
];
