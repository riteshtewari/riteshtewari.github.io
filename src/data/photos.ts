// ─────────────────────────────────────────────────────────────
//  Photos. To add one: put the file in src/assets/photos/,
//  import it below and add an entry to a list.
// ─────────────────────────────────────────────────────────────
import icassp from '../assets/photos/icassp-2025-poster.jpg';
import eldar from '../assets/photos/icassp-2025-yonina-eldar.jpg';
import shankar from '../assets/photos/icassp-2025-bhavani-shankar.jpg';
import siraj from '../assets/photos/icassp-2025-siraj.jpg';
import labmates from '../assets/photos/icassp-2025-iitkgp-labmates.jpg';
import eusipco from '../assets/photos/eusipco-2023-helsinki.jpg';
import ieconTalk from '../assets/photos/iecon-2022-talk.jpg';
import ieconVenue from '../assets/photos/iecon-2022-brussels.jpg';
import gardens from '../assets/photos/gardens-by-the-bay.jpg';
import ntu from '../assets/photos/ntu-rooftop.jpg';
import paris from '../assets/photos/paris.jpg';
import brussels from '../assets/photos/brussels-food-hall.jpg';
import harbour from '../assets/photos/harbourfront.jpg';
import marina from '../assets/photos/marina-bay-night.jpg';
import rainy from '../assets/photos/rainy-day.jpg';
import friends from '../assets/photos/friends-sentosa.jpg';
import colleagues from '../assets/photos/colleagues-ntu.jpg';

export { default as portrait } from '../assets/photos/portrait.jpg';
export { default as aboutPhoto } from '../assets/photos/gardens-by-the-bay.jpg';

// Newest first. `home: true` marks the four shown in the home-page strip
// (the strip fits four side by side); the Life page shows them all.
export const talks = [
  {
    src: icassp,
    alt: 'Ritesh explaining a research poster on contactless vital-sign monitoring to a visitor at ICASSP 2025',
    caption: 'Poster on multi-person vital-sign monitoring',
    place: 'ICASSP 2025 · Hyderabad',
    home: true,
  },
  {
    src: eldar,
    alt: 'Ritesh with Prof. Yonina Eldar among the poster boards at ICASSP 2025',
    caption: 'Meeting Prof. Yonina Eldar',
    place: 'ICASSP 2025 · Hyderabad',
    home: true,
  },
  {
    src: shankar,
    alt: 'Selfie of Ritesh with Prof. Bhavani Shankar in the ICASSP 2025 poster hall',
    caption: 'With Prof. Bhavani Shankar',
    place: 'ICASSP 2025 · Hyderabad',
  },
  {
    src: siraj,
    alt: 'Selfie of Ritesh with Dr. Sirajudeen Gulam Razul in the ICASSP 2025 poster hall',
    caption: 'With Dr. Sirajudeen Gulam Razul',
    place: 'ICASSP 2025 · Hyderabad',
  },
  {
    src: labmates,
    alt: 'Ritesh with five labmates from Prof. Aurobinda Routray’s group at IIT Kharagpur, in the ICASSP 2025 hall',
    caption: 'Reunion with my IIT Kharagpur lab (Prof. Routray’s group)',
    place: 'ICASSP 2025 · Hyderabad',
  },
  {
    src: eusipco,
    alt: 'Ritesh with two IIT Kharagpur colleagues at the EUSIPCO 2023 conference reception',
    caption: 'With IIT Kharagpur colleagues at EUSIPCO 2023',
    place: 'Helsinki',
    home: true,
  },
  {
    src: ieconTalk,
    alt: 'Ritesh at the podium after presenting a paper at IECON 2022',
    caption: 'Presenting at IECON 2022',
    place: 'Brussels',
    home: true,
  },
  {
    src: ieconVenue,
    alt: 'Ritesh standing outside the IECON 2022 venue, the Square Brussels Meeting Centre',
    caption: 'IECON 2022: two papers, one city',
    place: 'Brussels',
  },
];

export const life = [
  { src: gardens, alt: 'Ritesh sitting on a pier with Gardens by the Bay in the background', caption: 'Evening by the bay', place: 'Singapore' },
  { src: paris, alt: 'Ritesh standing in front of the Eiffel Tower', caption: 'Under the Eiffel Tower', place: 'Paris' },
  { src: marina, alt: 'Ritesh by the river at night with the Singapore skyline and Christmas trees', caption: 'Festive season at Marina Bay', place: 'Singapore' },
  { src: friends, alt: 'Selfie of Ritesh with four friends on a lookout above the sea', caption: 'Weekend views with friends', place: 'Singapore' },
  { src: brussels, alt: 'Ritesh giving two thumbs up in a busy food hall', caption: 'Evenings in Brussels', place: 'Brussels' },
  { src: harbour, alt: 'Ritesh standing on a boardwalk by the sea', caption: 'Boardwalk walks', place: 'Singapore' },
  { src: rainy, alt: 'Ritesh under an umbrella next to an orangutan statue on a rainy day', caption: 'A rainy-day outing, with company', place: 'Singapore' },
  { src: colleagues, alt: 'Selfie of Ritesh with two colleagues on a green rooftop terrace', caption: 'With labmates on campus', place: 'NTU' },
  { src: ntu, alt: 'Ritesh standing with arms crossed on a rooftop overlooking greenery', caption: 'Campus rooftop', place: 'NTU' },
];
