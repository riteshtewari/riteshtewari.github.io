// Helper: copies selected photos from the parent folder into src/assets/photos,
// with clean names, sensible sizes and a head-and-shoulders crop for the portrait.
// Run from the website folder:  node scripts/prepare-images.mjs
import sharp from 'sharp';
import { mkdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const SRC = resolve('..');
const OUT = resolve('src/assets/photos');
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const jobs = [
  // [source file, output name, optional crop in original pixels]
  ['IECON_2022_2.jpg', 'portrait.jpg', { left: 833, top: 1014, width: 1340, height: 1608 }],
  // Conferences & talks
  ['ICASSP_2025.jpeg', 'icassp-2025-poster.jpg'],
  ['with_legend_yoninaelder.jpeg', 'icassp-2025-yonina-eldar.jpg'],
  ['withprofbhavanishankar.jpeg', 'icassp-2025-bhavani-shankar.jpg'],
  ['withdrsiraj.jpeg', 'icassp-2025-siraj.jpg'],
  ['withlabmates_profroutraygroup_gargi_tiash_pooja_haraprasad_myself_bubai.jpeg', 'icassp-2025-iitkgp-labmates.jpg'],
  ['EUSIPCO_2023.jpg', 'eusipco-2023-helsinki.jpg'],
  ['IECON_2022_4.jpg', 'iecon-2022-talk.jpg'],
  ['IECON_2022.jpg', 'iecon-2022-brussels.jpg'],
  // Life & travel
  ['My Pic.jpeg', 'gardens-by-the-bay.jpg'],
  ['NTU_roof_top.jpeg', 'ntu-rooftop.jpg'],
  ['Paris.jpg', 'paris.jpg'],
  ['Belgium.jpg', 'brussels-food-hall.jpg'],
  ['Harbour_Front.jpeg', 'harbourfront.jpg'],
  ['MBS.jpeg', 'marina-bay-night.jpg'],
  ['SingaporeZoo.jpeg', 'rainy-day.jpg'],
  ['Sentosa1.jpeg', 'friends-sentosa.jpg'],
  ['TheHiverooftop.jpeg', 'colleagues-ntu.jpg'],
];

for (const [src, out, crop] of jobs) {
  let img = sharp(resolve(SRC, src)).rotate();
  if (crop) img = img.extract(crop);
  const info = await img
    .resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(resolve(OUT, out));
  console.log('ok', out, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)} KB`);
}

