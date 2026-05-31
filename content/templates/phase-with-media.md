---
# ═══════════════════════════════════════════════════════════════════
# TEMPLATE: Building phase page WITH images & YouTube
# ═══════════════════════════════════════════════════════════════════
#
# HOSTING: Videos on YouTube · Images in public/images/ (or external URL)
# See content/templates/HOSTING.md
#
# ───────────────────────────────────────────────────────────────────

title: "Plinth / Plinth Beam"
phase_id: plinth
order: 4
methods:
  - Plinth beam formwork and reinforcement (where required)
  - Lime-concrete or minimal cement at beam only
materials:
  - Stone / brick for plinth wall
  - Lime mortar
lessons:
  - Plinth beam work bridges foundation and wall — precision here saves alignment issues

# ── Hero image (GitHub or external URL) ───────────────────────────

# hero_image: /images/phases/plinth/hero-overview.webp

# hero_image: https://pbs.twimg.com/media/Example?format=jpg&name=large

# ── Hero YouTube (alternative to hero_image) ──────────────────────

# hero_video:
#   type: youtube
#   src: https://youtu.be/VIDEO_ID
#   alt: "Overview of plinth beam construction"
#   caption: "Plinth phase — Gorhe Khurd, May 2026"

# ── Diagrams (keep SVG/PNG small in repo) ─────────────────────────

diagrams: []
# diagrams:
#   - src: /images/phases/plinth/plinth-section.svg
#     alt: "Cross-section of plinth beam detail"
#     caption: "Section A-A — minimal concrete at beam only"

# ── Gallery — GitHub images + YouTube ─────────────────────────────

gallery: []
# gallery:
#   - src: /images/phases/plinth/01-formwork.webp
#     alt: "Formwork for plinth beam"
#   - type: youtube
#     src: https://youtu.be/VIDEO_ID
#     alt: "Plinth beam pour"
#     caption: "Full pour sequence on YouTube"
#   - src: https://scontent.cdninstagram.com/v/example.jpg
#     alt: "Completed plinth wall"
#     host: external

---

Phase description and narrative go here.

---

## Image folders (no video files in repo)

```
public/images/phases/plinth/
├── hero-overview.webp
├── plinth-section.svg
├── 01-formwork.webp
└── 02-curing.webp
```

Videos: upload to YouTube, reference URL in `hero_video` or `gallery`.

| Phase id    | Image folder                      |
|-------------|-----------------------------------|
| measurement | public/images/phases/measurement/ |
| excavation  | public/images/phases/excavation/  |
| foundation  | public/images/phases/foundation/  |
| plinth      | public/images/phases/plinth/      |
| walls       | public/images/phases/walls/       |
| roof        | public/images/phases/roof/        |
| plaster     | public/images/phases/plaster/     |
| landscaping | public/images/phases/landscaping/ |
