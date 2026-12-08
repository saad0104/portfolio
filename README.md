# Portfolio

A fast, content-driven personal portfolio built with [Astro](https://astro.build).
Single page, responsive, light/dark theme, and **no JavaScript needed to add content** —
everything you edit lives in plain data files under `src/data/`.

---

## Quick start

```bash
npm install      # once
npm run dev      # local dev server → http://localhost:4321
npm run build    # production build → dist/
npm run preview  # preview the built site locally
```

---

## Where everything lives

```
src/
├─ data/                 ← ✏️  EDIT THESE to change content
│  ├─ site.ts            name, tagline, degree/university, about, email, links, resume, page <title>/description
│  ├─ research.ts        research interests, projects, profiles, collaboration CTA
│  ├─ publications.ts    papers & preprints (+ selfAliases for bolding your name)
│  ├─ currentWork.ts     "Currently working on" snapshot
│  ├─ projects.ts        project cards
│  ├─ competitions.ts    competitions & achievements
│  ├─ certifications.ts  courses & certifications
│  ├─ skills.ts          skill groups
│  ├─ education.ts       education
│  ├─ outside.ts         "Outside academia" fold-out interests
│  ├─ articles.ts        Medium sync settings + fallback article list
│  └─ types.ts           type definitions (you don't need to touch this)
├─ lib/
│  ├─ paths.ts           handles GitHub Pages sub-paths for you
│  └─ medium.ts          fetches + parses the Medium RSS feed at build time
├─ components/           ← presentation only; edit for layout/design changes
├─ layouts/BaseLayout.astro
├─ pages/index.astro     composes the sections in order
└─ styles/global.css     ← 🎨 EDIT for colours, spacing, fonts
source-images/          ← full-resolution originals (not published)
public/
├─ resume.pdf            ← put your CV here (referenced by site.ts)
├─ favicon.svg
└─ images/               ← portrait, football photo, project screenshots
```

The homepage order is defined in `src/pages/index.astro`:
**Hero → Research (interests, projects, publications, profiles, collaboration) → About → Education → Currently working on → Projects → Skills → Writing → Certifications → Outside academia → Contact.**

Research deliberately sits first: it's the part aimed at researchers and
scholarship reviewers. Each section is hidden automatically if its data list is
empty, so you can delete entries (or whole files' contents) without breaking
anything.

---

## Adding content

### Research (the main section)
Almost everything research-related lives in two files.

**`src/data/research.ts`** has four exports:

```ts
// 1. Keywords shown directly under the section heading
export const researchInterests = ['Machine learning', 'Graph representation learning'];

// 2. Profile links shown at the end of the section
export const researchProfiles = [
  { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=YOUR_ID' },
  { label: 'ORCID', url: 'https://orcid.org/0000-0000-0000-0000' },
];

// 3. The "open to collaboration" call to action (set open: false to hide)
export const researchCollaboration = { open: true, heading: '...', blurb: '...' };

// 4. The projects themselves
export const research = [ /* ... */ ];
```

Each project supports these fields — the ones that matter most to reviewers are
`highlight` and `contribution`:

```ts
{
  title: 'Scalable Graph Embeddings for Citation Networks',
  highlight: 'One short line — the takeaway a skimmer reads.',   // always visible
  summary: 'The full description of the work.',                  // behind the "Details" fold
  question: 'The one-sentence research question.',   // rendered as a callout
  role: 'Undergraduate Research Assistant',
  lab: '[Lab / Group name]',
  advisor: 'Prof. [Name]',
  period: '2025 – present',
  status: 'In progress',            // or 'Published', 'Under review', 'Preprint'
  contribution: ['What *you* did — this is the key block.'],
  methods: ['Python', 'PyTorch Geometric'],   // pills
  findings: ['Results, with numbers if possible.'],
  keywords: ['Graph learning', 'Scalability'],
  links: [{ label: 'Poster (PDF)', url: '/research-poster.pdf' }],
}
```

Only `title`, `summary`, `role`, `lab`, `period` and `contribution` are required —
every other field is optional and simply won't render if you leave it out.

**`src/data/publications.ts`** holds papers and preprints. The important bit is
`selfAliases`:

```ts
export const selfAliases = ['Your Name', 'Y. Name'];   // ← how your name gets bolded
```

Any author string containing one of these is emphasised in the author list. So if
you publish as "F. Surname", add that variant too. Then each publication:

```ts
{
  title: '',
  authors: ['Your Name', 'A. Coauthor'],
  venue: 'arXiv',                  // journal, conference, workshop or server
  year: '2025',
  type: 'Preprint',                // or 'Journal article' | 'Conference paper' | 'Poster'
  status: 'Under review',          // optional
  doi: '10.0000/example',
  url: '',
  pdfUrl: '/papers/my-paper.pdf',
  codeUrl: '',
  note: 'Best poster award',       // optional
}
```

Only `DOI`, `Link`, `PDF` and `Code` links you actually provide are shown.

#### If you have no publications yet
**Do not invent one** — reviewers check, and a fake citation is worse than an
empty section. The block is titled **"Publications"** and the platform tabs let
you list what does exist:

- a **manuscript in preparation** (name the venue you're targeting)
- a **poster or talk** from a symposium, seminar or lab meeting
- **code, a dataset or a benchmark** you released
- a **technical report, thesis or substantial coursework research paper**
- a **literature review** you wrote

If you genuinely have none, delete every object in the array so it reads:

```ts
export const publications: Publication[] = [];
```

The section then hides itself. That is completely normal for an undergraduate —
your research entry's `question`, `contribution` and `findings` carry the weight
instead.

Once you have entries, the section appears automatically. The heading lives in
`publicationsHeading` in `src/data/publications.ts`.

### A project
Open `src/data/projects.ts`, copy the template block at the bottom, and fill it in:

```ts
{
  title: 'My Project',
  summary: 'One line describing what it does.',
  featured: true,              // true = big card near the top
  period: 'Spring 2025',
  category: 'Course project',  // or 'Personal', 'Hackathon', 'Research'
  tech: ['Python', 'React'],
  highlights: [
    'The problem I tackled.',
    'What I built / how.',
    'The result — use numbers if you have them.',
  ],
  links: [{ label: 'Repo', url: 'https://github.com/you/repo' }],
  image: '/images/my-project.png', // optional; drop the file in public/images/
}
```

The same **copy-the-template** pattern applies to `research.ts`, `competitions.ts`,
`certifications.ts`, `skills.ts`, and `education.ts` — each file has a commented
template at the bottom.

### Your portrait (hero)
Drop a photo into `public/images/`, then in `src/data/site.ts` set:
```ts
avatar: '/images/me.jpg',
```
A square-ish photo works best (it's cropped to a circle). If you leave `avatar: ''`
you'll get a placeholder showing your initials.

### Footer links
The footer automatically collects profile links from `site.links` (GitHub,
LinkedIn, Email), `researchProfiles` (ORCID, ResearchGate, etc.), the Medium
profile and any links added to Outside academia items (Behance). Remove a link
from its source file to remove it from the footer.

### "Outside academia" (the fold-out personal section)
This is `src/data/outside.ts`. Each interest is folded by default; clicking it
opens the paragraph, an optional photo, and any links. The section sits just
before Contact:

```ts
export const outsideItems = [
  {
    title: 'Football',
    summary: 'One line shown while folded',
    paragraph: 'A sentence or two about football.',
    image: {
      src: '/images/IMG_5760.jpg',
      alt: 'Saad playing football on a muddy pitch',
      caption: 'Football, mud and all.',
    },
    links: [{ label: 'Behance', url: 'https://www.behance.net/your-handle' }],
  },
  { title: 'Design', summary: '…', paragraph: '…' },
  { title: 'Community events', summary: '…', paragraph: '…' },
];
```
- Add, remove, or reorder interests by editing `outsideItems`; each one gets
  its own fold-out row.
- `summary`, `image`, and `links` are optional. Without an image, the expanded
  panel becomes a clean text column.
- Drop photos in `public/images/` and point `image.src` at them. Photos keep
  their aspect ratio and are shown at a consistent height, so portrait and
  landscape both work.
- The section and nav link hide while `outsideItems` is empty.

### "Currently working on"
`src/data/currentWork.ts` holds the small snapshot shown just before Projects.
One object per active project:

```ts
{
  title: 'Project name',
  description: 'What you are building and why.',
  status: 'In progress',
  period: 'Since Nov 2026',
  tags: ['Python', 'NLP'],
  link: { label: 'GitHub', url: 'https://github.com/…' },
}
```
All fields except `title` and `description` are optional. The section and its
nav link stay hidden while the array is empty.

### Writing (auto-synced from Medium)
Open `src/data/articles.ts` and set your handle:

```ts
export const articlesConfig = {
  username: 'yourhandle',   // ← the bit after @ in medium.com/@yourhandle
  feedUrl: '',              // set instead of username for a custom domain/publication
  limit: 6,                 // max posts to show
  exclude: [],              // hide posts whose title contains these words
};
```

That's all — at build time the site fetches
`https://medium.com/feed/@yourhandle`, pulling each post's title, date, reading
time, summary and tags. You don't maintain the list.

**Two things to know:**
1. **It's fail-safe.** If the feed can't be reached (offline build, CI with no
   network, Medium outage), it logs a warning and falls back to
   `fallbackArticles` in the same file — your build never breaks. Replace those
   fallback entries with a few real articles so the section still looks right
   offline.
2. **Sync needs network at build time.** On Vercel/Netlify that's fine. If you'd
   rather it never touch the network, set `username: ''` and maintain the list by
   hand using the template at the bottom of `articles.ts`.

The `feedUrl` and `username` are both empty by default, so **the section
currently shows `fallbackArticles`**.

### Your CV
Drop a `resume.pdf` into `public/`, then set `resumeUrl: '/resume.pdf'` in
`src/data/site.ts`. It's empty by default, so the hero doesn't show a button
that 404s.

### Screenshots
Add images to `public/images/` and reference them as `/images/your-file.png`.

---

## Changing the look

### Themes (visitors can switch, and it's remembered)
The theme control in the nav lets visitors pick **light/dark** and one of six
**accent colours** (indigo, violet, teal, emerald, orange, rose). The choice is
saved in `localStorage` and applied before first paint, so there's no colour
flash on reload.

- **Default accent:** change `data-accent` in the inline script in
  `src/layouts/BaseLayout.astro` (currently `'indigo'`).
- **Add an accent:** add a hue block in `src/styles/global.css`…
  ```css
  [data-accent='sky'] { --hue: 205; --hue-2: 258; }
  ```
  …add `'sky'` to the `accents` array in `src/components/ThemeControls.astro`,
  and add a swatch dot colour under `.swatch[data-swatch='sky']`.
- **How it works:** everything derives from two hue variables, `--hue` and
  `--hue-2`. Change those and the accent, gradients, rings and glows all follow.

### Colours, type and spacing
Edit the variables at the top of `src/styles/global.css`:
- Light mode = `:root`, dark mode = `[data-theme='dark']` (keep dark *after* `:root`).
- **Font size scale:** `body { font-size }` and the `clamp()` values on
  `.hero__name`, `.section__title`, etc. Lower them if it feels too large.
- **Fonts:** swap the two Google Fonts `<link>`s in `BaseLayout.astro` and update
  `--font` / `--font-display` in `global.css`.
- **Page width:** `--maxw`. **Corner rounding:** `--radius`.
- **Background blobs:** `.blob` and `--blob-opacity` (set it to `0` for a flat look).

### Structure
- **Section order / titles / kickers:** `src/pages/index.astro`.
- **Nav links:** `src/components/Nav.astro`.
- **Animations:** the `.reveal` scroll effect lives in `global.css` + the observer
  script at the bottom of `BaseLayout.astro`. It only hides content when JS is
  available, and it's disabled for `prefers-reduced-motion`.

---

## Deploying

Set `SITE_URL` to override the production URL at build time (for example
`SITE_URL=https://saad.example npm run build`). The config defaults to
`https://saadalmahmud.me`, so canonical, Open Graph and sitemap URLs are always
emitted. If you also use `base`, keep `SITE_URL` to the origin only (no path).

### Vercel
1. Push this folder to a GitHub repo.
2. On Vercel: **New Project → import the repo.** It auto-detects Astro.
3. Build command `npm run build`, output directory `dist`. Done.

### Netlify
1. Push to GitHub, then **Add new site → Import an existing project.**
2. Build command `npm run build`, publish directory `dist`.

### GitHub Pages (current setup)
This repo is preconfigured for the custom domain `saadalmahmud.me`:
1. `public/CNAME` contains `saadalmahmud.me`. Change it if you use a different domain.
2. `.github/workflows/deploy.yml` builds with `SITE_URL=https://saadalmahmud.me`.
3. Leave `base` commented out in `astro.config.mjs` because the site is served at the domain root.
4. Create a public GitHub repo, push to `main`, then open **Settings → Pages** and set **Source = GitHub Actions**.
5. Add `saadalmahmud.me` under **Custom domain** and enable **Enforce HTTPS** after the certificate is issued.
6. At your DNS provider (currently Namecheap; Cloudflare is optional), point the apex at GitHub Pages with these A records:
   ```
   185.199.108.153
   185.199.109.153
   185.199.110.153
   185.199.111.153
   ```
   Add a `www` CNAME to `<your-github-username>.github.io`. Keep any Cloudflare proxying off until GitHub has issued the HTTPS certificate; after that you can enable it with SSL/TLS set to **Full (strict)**.

Links to files in `public/` already respect `base` via `src/lib/paths.ts`, so
you don't have to rewrite them.

### Search indexing
The site includes `public/robots.txt`, `src/pages/sitemap.xml.ts` and Person structured data.
1. Add `saadalmahmud.me` as a **Domain** property in Google Search Console.
2. Verify it with the DNS TXT record Google provides.
3. Submit `https://saadalmahmud.me/sitemap.xml` and request indexing for the homepage.
4. Repeat the sitemap submission in Bing Webmaster Tools.
5. Keep GitHub, LinkedIn, ORCID, ResearchGate, Medium and Behance profiles linking to the site.

---

## Tips

- **Curate.** 4–6 strong projects beats 15 weak ones. Delete the placeholders.
- **Keep links working** — broken links hurt more than missing ones.
- **Fill in `site.ts` first**, then work down the other data files.
- Optional next steps: a custom domain (`yourname.dev`), a `src/pages/404.astro`,
  or splitting projects onto their own pages with Astro's content collections.
