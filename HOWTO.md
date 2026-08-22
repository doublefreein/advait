# HOWTO — Run the site locally

## Prerequisites

- **Node.js 22.12+** (`node --version`)
- npm (included with Node)

## First-time setup

From the project root:

```bash
npm install
```

## Development server

Start the Astro dev server with hot reload:

```bash
npm run dev
```

By default the site uses the GitHub Pages base path (`/TheLionLoarOfAdwait/`). Open:

`http://localhost:4321/TheLionLoarOfAdwait/`

To run at the site root instead (simpler local URLs):

```bash
BASE_PATH=/ npm run dev
```

Then open [http://localhost:4321](http://localhost:4321).

## Production build & preview

Build the static site into `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

With the default base path, open:

`http://localhost:4321/TheLionLoarOfAdwait/`

Or, to preview at the root:

```bash
BASE_PATH=/ npm run build
BASE_PATH=/ npm run preview
```

## Deploy

Pushing to `main` triggers the GitHub Actions workflow (`.github/workflows/deploy.yml`), which builds and publishes to GitHub Pages. See `README.md` for publishing updates and project structure.
