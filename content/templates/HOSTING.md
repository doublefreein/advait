# Keep repository storage low — hosting policy

## Videos → YouTube only (never commit to GitHub)

Upload construction clips to **YouTube** (free, unlimited storage).
Reference them in frontmatter with `type: youtube` and the video URL or ID.

```yaml
featured_video:
  type: youtube
  src: https://youtu.be/VIDEO_ID
  alt: "Plinth beam timelapse"
  caption: "May 2026"
```

Do **not** add `.mp4`, `.webm`, or `.mov` files to this repository.

## Images → GitHub first, external when needed

| Stage | Where | When |
|-------|-------|------|
| **Primary** | `public/images/` in this repo | Day-to-day updates, keep each photo **under 300 KB** (WebP/JPEG) |
| **Overflow** | X, Instagram, or similar | When repo approaches GitHub's soft limit (~1 GB) or individual images are large albums |

### GitHub (default)

```yaml
featured_image: /images/updates/2026-06-plinth/hero.webp
gallery:
  - src: /images/updates/2026-06-plinth/01-formwork.webp
    alt: "Plinth beam formwork"
    host: github
```

### External URL (overflow / social)

Post the photo on X or Instagram, then copy the **direct image URL** into frontmatter:

```yaml
gallery:
  - src: https://pbs.twimg.com/media/Example123?format=jpg&name=large
    alt: "Aerial view of completed plinth"
    host: external
    caption: "Also on @yourhandle — June 2026"
```

> **Note:** Social CDN URLs can change if the post is deleted. Prefer keeping hero/thumbnail images in GitHub; use external hosting for large galleries or archives.

## Size budget (guidelines)

- Hero / featured image: max **200 KB**, 1600 px wide
- Gallery photos: max **150 KB** each, 1200 px wide
- Diagrams (SVG): usually fine in-repo
- Target: **< 5 MB** total images per journal entry

See `content/templates/` for full copy-paste examples.
