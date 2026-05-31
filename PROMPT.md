# Build Prompt: The Lion-Roar of Advait — Construction Showcase Website

## One-line brief

Build a **simple, minimal, elegant, and artistic** static website to showcase an earth-conscious home under construction in Gorhe Khurd, Pune. The site will receive **periodic construction updates**, teach **how it is being built**, and publish **open-source designs, team credits, and costing** — all hosted on **GitHub Pages**.

---

## Project identity

| Field | Value |
|-------|-------|
| **Name** | The Lion-Roar of Advait |
| **Tagline** | *Building in Harmony with Mother Earth* |
| **Location** | Gorhe Khurd, Pune, Maharashtra, India |
| **Timeline** | 2025 – 2026 |
| **License (docs & plans)** | [CC-BY-NC-SA-4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) |
| **Source content** | [Project page](https://doublefree.in/lion-roar-advait) · [Mud, Soil & Lime guide](https://doublefree.in/MudSoilLime/) |

### About the name

Inspired by Swami Vivekananda — bringing Advaita philosophy from the hills into everyday life:

> Shankara left this Advaita philosophy in the hills and forests,  
> while I have come to bring it out of those places and scatter it  
> broadcast before the workaday world and society.  
>  
> The lion-roar of Advait must respond in every hearth and home,  
> in meadow and groves, over hills and plains.  
>  
> Come all of you to my assistance and set yourselves to work.  
>  
> — Swami Vivekananda

---

## Design direction

### Aesthetic goals
- **Minimal** — generous whitespace, few UI elements, no clutter
- **Elegant** — refined typography, calm color palette, subtle motion
- **Artistic** — feels like a curated journal / architectural folio, not a corporate site
- **Earthy** — colors and textures that evoke soil, lime, stone, and natural light
- **Readable** — long-form educational content must be comfortable to read on mobile and desktop

### Visual inspiration (not literal copies)
- Architectural project journals
- Japanese wabi-sabi restraint
- Earth-building documentation sites (Auroville Earth Institute, Hunnarshala)
- Editorial / magazine layouts for update posts

### Suggested palette (adjustable)
- Warm off-white / cream backgrounds (`#F7F3ED`, `#FAF8F5`)
- Deep earth brown / charcoal for text (`#2C2416`, `#3D3428`)
- Terracotta / ochre accents (`#B85C38`, `#C4A574`)
- Muted sage or clay green for secondary accents
- Optional: subtle paper or grain texture on hero sections

### Typography
- One distinctive display/heading font (serif or humanist) + one clean body font
- Prefer web-safe or open fonts (Google Fonts): e.g. *Cormorant Garamond* + *Source Sans 3*, or *Libre Baskerville* + *Inter*

### UX principles
- Mobile-first
- Fast load (static, no heavy JS frameworks unless justified)
- Easy for the owner to add updates without touching code (see Content workflow)
- Clear navigation between: Home · Progress · Learn · Open Data · About · Updates (blog/journal)

---

## Technical requirements

### Hosting
- **GitHub Pages** from this repository
- Static site generator recommended: **Astro**, **Eleventy (11ty)**, or **Jekyll** (owner already uses Jekyll on doublefree.in)
- Custom domain optional (future); default `username.github.io/repo-name` is fine initially

### Repository structure (suggested)
```
/
├── README.md                 # Setup & deploy instructions
├── LICENSE                   # CC-BY-NC-SA-4.0 for content
├── src/ or _pages/           # Site pages
├── content/
│   ├── updates/              # Dated construction journal entries (Markdown)
│   ├── phases/               # One file per building phase
│   └── open-data/            # Designs, costing (Markdown + linked files)
├── public/
│   ├── images/               # Site photos, diagrams, plans
│   └── assets/               # Plans PDFs, drawings (when available)
├── data/
│   ├── team.json             # Team credits
│   ├── phases.json           # Phase status tracker
│   └── costing.json          # Open costing breakdown
└── .github/workflows/        # Optional: deploy on push
```

### Content workflow (important)
Updates should be addable by creating a new Markdown file — **no code changes required**:

```markdown
---
title: "Foundation complete — plinth level reached"
date: 2026-05-31
phase: foundation
tags: [plinth, lime, excavation]
featured_image: /images/updates/2026-05-foundation.jpg
summary: "Short teaser for the updates list."
---

Body of the update with photos, notes, lessons learned...
```

A `phases.json` (or YAML) drives the visual progress tracker on the homepage.

### Performance & accessibility
- Optimized images (WebP where possible)
- Semantic HTML, alt text on all photos
- WCAG AA contrast
- Works without JavaScript for core content

---

## Site map & pages

### 1. Home `/`
- Hero: project name, tagline, location, timeline
- **Live progress tracker** — visual timeline of building phases (see below)
- Latest 3 update posts
- Short philosophy blurb (from project overview)
- Link to open data & learn sections

### 2. Progress `/progress`
- Full **building phases** timeline with status badges: `completed` · `in progress` · `upcoming`
- Each phase links to its detail page and related updates
- Photo gallery filtered by phase (optional)

### 3. Phase detail pages `/progress/[phase-slug]`
One page per phase with:
- Description of what was done
- Methods & materials used
- Photos / diagrams
- Lessons learned
- Links to related updates

### 4. Updates (Journal) `/updates`
- Chronological list of construction journal entries
- Individual post pages `/updates/[slug]`
- RSS feed for subscribers

### 5. Learn `/learn` — *How it's done*
Educational hub adapted from [Mud, Soil & Lime](https://doublefree.in/MudSoilLime/) **and** project-specific methods:

**General earth-building knowledge (from MudSoilLime page):**
- Why mud/soil/lime: eco-friendly, energy efficient, cost effective, aesthetic value
- Traditional methods: Cob, Rammed Earth, Adobe Bricks, Wattle and Daub
- Lime integration: stabilization, plaster & wash, limecrete flooring
- Case studies: Auroville Earth Institute, Hunnarshala Foundation

**This project's specific methods:**
- Compressed stabilized earth blocks (CSEB) with lime
- Stone masonry
- Lime-soil mortars and plasters
- Minimal concrete only where structurally necessary (document why, where, how much)

Structure as scannable sections with diagrams/photos as they become available.

### 6. Open Data `/open`
Transparent, downloadable, CC-BY-NC-SA-4.0:

| Section | Contents |
|---------|----------|
| **Designs** | Site plans, ground plan, first floor plan (PDF/SVG when ready) |
| **Team** | Architect, contractor, client credits |
| **Costing** | Itemized open costing spreadsheet or Markdown tables |
| **Materials** | Material choices, sources, quantities (as documented) |
| **Methods** | Link to Learn section +30; cross-link to phase pages |

Note on site plans page: *"Site plans and detailed construction documentation shared under CC-BY-NC-SA-4.0 — learn from and adapt our methods; non-commercial, share-alike."*

### 7. About `/about`
Content from [The Lion-Roar of Advait](https://doublefree.in/lion-roar-advait):
- Project overview & philosophy
- Mother Earth conscious construction principles:
  - Respectful material sourcing
  - Zero waste construction
  - Regenerative design
  - Sacred geometry
  - Community stewardship
- Inspiration & references (Auroville, Hunnarshala)
- The Vivekananda quote (styled as a pull-quote block)
- Contact / collaboration (link to doublefree.in or email)

---

## Building phases (construction tracker)

Define phases in `data/phases.json`. Initial data:

```json
[
  {
    "id": "measurement",
    "title": "Measurement & Site Layout",
    "status": "completed",
    "order": 1,
    "summary": "Site survey, boundaries, and layout marking."
  },
  {
    "id": "excavation",
    "title": "Excavation",
    "status": "completed",
    "order": 2,
    "summary": "Earth cutting to required depth for foundation."
  },
  {
    "id": "foundation",
    "title": "Foundation",
    "status": "completed",
    "order": 3,
    "summary": "Plinth level reached — foundation work complete."
  },
  {
    "id": "plinth",
    "title": "Plinth / Plinth Beam",
    "status": "in_progress",
    "order": 4,
    "summary": "Plinth-level work — current focus."
  },
  {
    "id": "walls",
    "title": "Walls (CSEB / Stone)",
    "status": "upcoming",
    "order": 5,
    "summary": "Compressed earth blocks and stone masonry."
  },
  {
    "id": "roof",
    "title": "Roof Structure",
    "status": "upcoming",
    "order": 6,
    "summary": "Roof framing and covering."
  },
  {
    "id": "plaster",
    "title": "Lime Plaster & Finishes",
    "status": "upcoming",
    "order": 7,
    "summary": "Lime plaster, washes, and interior finishes."
  },
  {
    "id": "landscaping",
    "title": "Landscaping & Regeneration",
    "status": "upcoming",
    "order": 8,
    "summary": "Site restoration, planting, water management."
  }
]
```

> **Note:** Adjust phase names, order, and statuses to match actual construction. The plinth-related work (measurement → excavation → foundation) is **done**; plinth beam / next stage may be in progress.

Visual treatment: horizontal or vertical timeline with filled nodes for completed phases, pulsing node for in-progress, hollow for upcoming.

---

## Team (open credits)

| Role | Name | Location |
|------|------|----------|
| Architectural Design | Shri Adwait Patankar | Satara |
| Lead Contractor | Shri Vishal Walunj | Pune |
| Client | Shri Yogesh Ashok Powar | Pune |

---

## Content to migrate / include

### From [lion-roar-advait](https://doublefree.in/lion-roar-advait)
- [ ] Project overview & philosophy
- [ ] Mother Earth conscious construction (5 principles)
- [ ] Site plans section (placeholder until PDFs uploaded)
- [ ] Team credits
- [ ] Inspiration & references
- [ ] Timeline 2025–2026
- [ ] Contact & collaboration
- [ ] Vivekananda quote block

### From [MudSoilLime](https://doublefree.in/MudSoilLime/)
- [ ] Introduction to traditional construction
- [ ] Benefits: eco-friendly, energy efficient, cost effective, aesthetic
- [ ] Traditional mud construction methods (Cob, Rammed Earth, Adobe, Wattle & Daub)
- [ ] Lime integration methods
- [ ] Case studies: Hunnarshala, Auroville Earth Institute

### New / project-specific content to author over time
- [ ] Construction update posts (journal)
- [ ] Phase detail pages with photos
- [ ] Open costing tables
- [ ] Design files (plans, sections, details)
- [ ] Material specifications (CSEB mix, lime ratios, stone types)
- [ ] Photo galleries per phase

---

## Homepage wireframe (ASCII)

```
┌─────────────────────────────────────────────────────────┐
│  THE LION-ROAR OF ADWAIT                                │
│  Building in Harmony with Mother Earth                  │
│  Gorhe Khurd, Pune · 2025–2026                          │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ●───●───●───◉───○───○───○───○   ← phase timeline      │
│  Meas Exc Found Plinth Walls Roof ...                   │
│                                                         │
├─────────────────────────────────────────────────────────┤
│  LATEST UPDATES                                         │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐                │
│  │ May 2026 │ │ Apr 2026 │ │ Mar 2026 │                │
│  │ Found... │ │ Excav... │ │ Meas...  │                │
│  └──────────┘ └──────────┘ └──────────┘                │
├─────────────────────────────────────────────────────────┤
│  [ Learn how we build ]  [ Open designs & costing ]   │
└─────────────────────────────────────────────────────────┘
```

---

## Non-functional requirements

- **Maintainability:** Owner can add updates via Markdown + JSON edits
- **Portability:** No vendor lock-in; plain Git + static files
- **SEO:** Meta tags, Open Graph images, sitemap.xml
- **Analytics:** Optional privacy-friendly (Plausible / GoatCounter / none)
- **Comments:** Not required initially; GitHub Discussions or email contact is enough

---

## Out of scope (v1)

- User accounts / login
- E-commerce or donation flows
- Real-time webcams
- Multi-language (English only for v1; structure for i18n later is fine)
- Heavy animation libraries

---

## Acceptance criteria

1. Site deploys successfully to GitHub Pages
2. Homepage shows phase progress tracker with correct completed phases (measurement, excavation, foundation)
3. At least one sample update post renders correctly
4. Learn page includes adapted content from MudSoilLime page
5. About page includes content from lion-roar-advait page
6. Open Data page has structure for designs, team, costing (placeholders OK where data not yet available)
7. Site is responsive, loads fast, and feels minimal + artistic
8. README documents how to add a new update and change phase status

---

## Suggested tech stack (pick one)

| Option | Pros |
|--------|------|
| **Astro** | Fast, Markdown-native, great for content sites, easy GitHub Pages deploy |
| **Eleventy** | Minimal, flexible, pure static |
| **Jekyll** | Matches doublefree.in stack; GitHub Pages native |

**Recommendation:** Astro — modern, fast, excellent Markdown/content collections, simple deploy.

---

## First implementation steps

1. Initialize repo with chosen SSG + GitHub Pages workflow
2. Set up design tokens (colors, fonts, spacing)
3. Build layout shell: header nav, footer, page templates
4. Implement phase tracker component driven by `phases.json`
5. Create pages: Home, Progress, Learn, Open, About, Updates
6. Migrate/adapt content from the two Doublefree pages
7. Add 1–2 sample update posts
8. Add README with "How to publish an update"
9. Deploy to GitHub Pages and verify

---

*This prompt is the specification for building the site. Run the next session with: "Build the website according to PROMPT.md in this repository."*
