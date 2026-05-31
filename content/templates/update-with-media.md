---
# ═══════════════════════════════════════════════════════════════════
# TEMPLATE: Construction journal update WITH images & YouTube
# ═══════════════════════════════════════════════════════════════════
#
# HOSTING POLICY (keep GitHub repo small):
#   • Videos  → YouTube only (never commit .mp4 to GitHub)
#   • Images  → public/images/ first; external URL when repo fills up
#   See content/templates/HOSTING.md for full guide
#
# HOW TO USE:
# 1. Copy to content/updates/ e.g. 2026-06-plinth-beam-started.md
# 2. Upload video to YouTube; compress photos to WebP (< 300 KB each)
# 3. Uncomment frontmatter below; push to main
#
# ───────────────────────────────────────────────────────────────────

title: "Your update title here"
date: 2026-06-15
phase: plinth
tags: [plinth, lime, beam]
summary: "One-line teaser for homepage and updates list."

# ── Featured image (GitHub — small WebP/JPEG in public/images/) ───

# featured_image: /images/updates/2026-06-plinth/hero.webp

# Or external image (X / Instagram CDN URL) when saving repo space:
# featured_image: https://pbs.twimg.com/media/Example?format=jpg&name=large

# ── Featured YouTube video (embed at top of post) ─────────────────

# featured_video:
#   type: youtube
#   src: https://youtu.be/VIDEO_ID
#   alt: "Timelapse of plinth beam formwork"
#   caption: "Three days compressed — full video on our YouTube channel"

# ── Gallery — mix GitHub images + YouTube embeds ──────────────────

gallery: []
# gallery:
#   - src: /images/updates/2026-06-plinth/01-formwork.webp
#     alt: "Plinth beam formwork in place"
#     host: github
#     caption: "Formwork ready — May 2026"
#   - src: /images/updates/2026-06-plinth/02-rebar.webp
#     alt: "Minimal reinforcement at beam junction"
#   - type: youtube
#     src: https://www.youtube.com/watch?v=VIDEO_ID
#     alt: "Lime mortar mixing on site"
#     caption: "Our lime-soil ratio for this pour"
#   - src: https://pbs.twimg.com/media/Example?format=jpg&name=large
#     alt: "Wide site photo from X post"
#     host: external
#     caption: "Posted @yourhandle"

---

Your journal entry body goes here.

## Inline GitHub image

![Plinth beam from the east side](/images/updates/2026-06-plinth/04-east-view.webp)

## Inline external image

![Site overview from Instagram](https://scontent.cdninstagram.com/v/example.jpg)

## Inline YouTube in body

Paste a link on its own line — or use frontmatter `gallery` / `featured_video` instead (recommended).

---

## Folder layout (images only — no videos in repo)

```
public/images/updates/2026-06-plinth/
├── hero.webp           ← featured + social preview (~200 KB)
├── 01-formwork.webp    ← gallery (~150 KB each)
└── 02-rebar.webp
```

YouTube: upload separately, paste URL in frontmatter.

**Valid phase ids:** measurement, excavation, foundation, plinth, walls, roof, plaster, landscaping
