# The Lion-Roar of Advait

*Building in Harmony with Mother Earth*

A minimal static website documenting an earth-conscious home under construction in Gorhe Khurd, Pune (2025–2026). Built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Live site

After enabling GitHub Pages (Settings → Pages → Source: **GitHub Actions**), the site will be available at:

`https://<username>.github.io/TheLionLoarOfAdwait/`

## Local development

Requires **Node.js 22+**.

```bash
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321). For local dev without a base path prefix:

```bash
BASE_PATH=/ npm run dev
```

**Preview images:** The site currently links photos from [doublefree.in](https://doublefree.in) so you can visualize layouts before adding your own. Replace URLs in `data/page-media.json` and content frontmatter with local `/images/…` paths when ready — see `src/lib/doublefree-assets.ts` for the full URL list.

## Build

```bash
npm run build
npm run preview
```

## How to publish a construction update

1. Create a new Markdown file in `content/updates/`:

```markdown
---
title: "Your update title"
date: 2026-06-15
phase: plinth
tags: [plinth, lime]
summary: "One-line teaser shown on the homepage and updates list."
---

Your journal entry body — photos, notes, lessons learned...
```

2. **Do not edit any code.** The site picks up new files automatically on the next deploy.

3. Commit and push to `main`. GitHub Actions builds and deploys the site.

### Update frontmatter fields

| Field | Required | Description |
|-------|----------|-------------|
| `title` | Yes | Headline for the entry |
| `date` | Yes | Publication date (`YYYY-MM-DD`) |
| `phase` | Yes | Phase id from `data/phases.json` |
| `summary` | Yes | Short teaser text |
| `tags` | No | List of topic tags |
| `featured_image` | No | Hero/thumbnail path, e.g. `/images/updates/2026-06/hero.jpg` |
| `featured_video` | No | YouTube embed — `type: youtube`, `src: https://youtu.be/…` |
| `gallery` | No | Mix of images (GitHub or external URL) and YouTube entries |

Valid phase ids: `measurement`, `excavation`, `foundation`, `plinth`, `walls`, `roof`, `plaster`, `landscaping`

## Adding images & videos

**Hosting policy:** videos on **YouTube** (free); images in **GitHub** (compressed WebP, &lt; 300 KB each); move overflow photos to **X / Instagram** URLs when the repo grows. See `content/templates/HOSTING.md`.

Copy-paste templates in `content/templates/`:

| Template | Use for |
|----------|---------|
| `HOSTING.md` | Full hosting policy & size budget |
| `update-with-media.md` | Journal entries |
| `phase-with-media.md` | Phase pages |
| `page-media.json.example` | Home, Progress, Learn, Open, About |

### Quick example — photo + YouTube

```yaml
featured_image: /images/updates/2026-06-plinth/hero.webp
featured_video:
  type: youtube
  src: https://youtu.be/VIDEO_ID
  alt: "Plinth beam timelapse"
gallery:
  - src: /images/updates/2026-06-plinth/01-formwork.webp
    alt: "Plinth beam formwork"
  - type: youtube
    src: https://youtu.be/ANOTHER_ID
    alt: "Mortar mixing walkthrough"
```

### External image (when GitHub storage is tight)

```yaml
- src: https://pbs.twimg.com/media/Example?format=jpg&name=large
  alt: "Aerial site photo"
  host: external
```

### Static pages (Learn, About, etc.)

Edit `data/page-media.json` — see `content/templates/page-media.json.example`.

### Image folders (no videos in repo)

```
public/images/
├── hero/
├── phases/<id>/
├── updates/<topic>/
└── learn/  about/  open/
```

## How to change phase status

Edit `data/phases.json`. Each phase has a `status` field:

- `completed` — filled node on the progress tracker
- `in_progress` — pulsing active node
- `upcoming` — hollow node

Example — mark plinth complete and start walls:

```json
{ "id": "plinth", "status": "completed", ... },
{ "id": "walls", "status": "in_progress", ... }
```

Push to `main` to deploy.

## Project structure

```
├── content/
│   ├── updates/          # Journal entries (Markdown)
│   ├── phases/           # Phase detail pages (Markdown)
│   └── templates/        # Copy-paste media templates
├── data/
│   ├── phases.json       # Progress tracker data
│   ├── team.json         # Team credits
│   ├── costing.json      # Open costing tables
│   └── page-media.json   # Images for static pages
├── public/
│   └── images/           # Photos only — WebP, keep small (see images/README.md)
├── src/
│   ├── components/       # Reusable UI components
│   ├── layouts/          # Page layouts
│   ├── pages/            # Routes
│   └── styles/           # Global CSS
└── .github/workflows/    # GitHub Pages deploy
```

## GitHub Pages setup

1. Push this repository to GitHub
2. Go to **Settings → Pages → Build and deployment**
3. Set **Source** to **GitHub Actions**
4. Push to `main` — the deploy workflow runs automatically

To use a custom domain later, set `SITE_URL` and `BASE_PATH=/` in the workflow and add a `CNAME` file.

## License

Content is shared under [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
