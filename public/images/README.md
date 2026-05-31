# Site images (GitHub-hosted)

Keep the repo small: **WebP or JPEG, under 300 KB each.**

## Hosting policy

| Media | Host | In this repo? |
|-------|------|---------------|
| **Photos** | GitHub (`public/images/`) | Yes — compressed WebP |
| **Overflow photos** | X, Instagram CDN URL | No — paste URL in frontmatter |
| **Videos** | YouTube | No — never commit video files |

Full guide: `content/templates/HOSTING.md`

## Folders

| Folder | Used on |
|--------|---------|
| `hero/` | Homepage banner |
| `phases/<phase-id>/` | Phase detail pages |
| `updates/<YYYY-MM-topic>/` | Journal entries |
| `learn/` `about/` `open/` | Static pages |

## Before committing

1. Resize to max **1600 px** wide (heroes) or **1200 px** (gallery)
2. Export as **WebP** quality ~80, or JPEG quality ~85
3. Check file size: `ls -lh yourfile.webp`

## External image (when repo is full)

Post on X or Instagram → copy direct image URL → use in frontmatter:

```yaml
src: https://pbs.twimg.com/media/…?format=jpg&name=large
host: external
```
