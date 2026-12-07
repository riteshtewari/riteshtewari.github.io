# Ritesh Chandra Tewari — personal website

A fast, static academic + industry website built with [Astro](https://astro.build), hosted free on GitHub Pages.

## Run it on your computer

Needs **Node.js 22.23.4+** (Node 24 recommended).

```bash
npm install        # first time only
npm run dev        # live preview at http://localhost:4321 (updates as you edit)
```

## Where the content lives

Almost everything you will ever change is plain text in `src/data/`:

| File | What it controls |
| --- | --- |
| `src/data/profile.ts` | Name, title, email, **Google Scholar / LinkedIn / GitHub links** (empty links are hidden) |
| `src/data/publications.ts` | Every paper. Set `selected: true` to feature it on the home page. Add `pdf: '/papers/x.pdf'` to show a PDF button (put the file in `public/papers/`). |
| `src/data/news.ts` | The "Latest" list on the home page (newest first) |
| `src/data/research.ts` | The five research themes and their detail pages |
| `src/data/experience.ts` | Jobs, education, skills, equipment, awards, service, coursework |
| `src/data/photos.ts` | Which photos appear where, with captions |

### Adding photos

1. Put the original photo in the folder **above** `website/` (`D:\My Personal Website\`).
2. Add a line for it in `scripts/prepare-images.mjs`, then run `npm run images` (makes a resized copy in `src/assets/photos/`).
3. Import it in `src/data/photos.ts` and add it to `life` or `talks`.

Astro automatically makes small AVIF/WebP versions, so the site stays fast.

### CV PDF and social-preview image

The **Download CV** button serves `public/cv/Ritesh-Chandra-Tewari-CV.pdf`, which is printed from the web CV at `/cv`
(it has **no phone numbers**). After changing CV content, regenerate it:

```bash
npm run build
npx astro preview --port 4321     # keep running in a second terminal
npm run assets                    # rewrites the CV PDF and public/og.png
npm run build
```

## Publish (free, on GitHub Pages)

1. Create a **public** GitHub repository named exactly `<your-username>.github.io`.
2. Replace `riteshtewari` with your GitHub username in `astro.config.mjs` (`SITE_URL`), `public/robots.txt`
   and `src/pages/og.astro`, then run `npm run assets` again so the preview card shows the right address.
3. Push this `website` folder to the repository's `main` branch.
4. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Every push to `main` then rebuilds and publishes the site automatically (`.github/workflows/deploy.yml`),
usually within a minute, at `https://<your-username>.github.io`.

## Built-in extras

- Dark / light theme (follows the system, remembers your choice)
- **Ctrl + K** (or `/`) site search across pages, papers and research
- Live micro-Doppler spectrogram (home), "How radar sees a heartbeat" explainer, playable flute spectrum (Life page)
- Publication search and filters, one-click BibTeX, printable CV, photo lightbox
- SEO: sitemap, Open Graph card, structured data for Google Scholar-style indexing
- Respects "reduce motion" and works without JavaScript for all text content

## Privacy notes

- The private CV with phone numbers (`Ritesh__CV_.pdf`) and the original photos stay **outside** this folder and are never published.
- Your email is assembled by JavaScript at page load, which keeps it out of most spam-harvesting bots.
