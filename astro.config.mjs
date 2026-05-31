// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import { visit } from 'unist-util-visit';

const base = process.env.BASE_PATH || '/TheLionLoarOfAdwait';
const site = process.env.SITE_URL || 'https://doublefree.github.io';
const basePath = base.endsWith('/') ? base : `${base}/`;

/** Rewrite root-relative markdown links for GitHub Pages base path */
function rehypeBasePath() {
  return (tree) => {
    visit(tree, 'element', (node) => {
      const href = node.properties?.href;
      if (
        node.tagName === 'a' &&
        typeof href === 'string' &&
        href.startsWith('/') &&
        !href.startsWith('//')
      ) {
        node.properties.href = basePath + href.slice(1);
      }
    });
  };
}

// https://astro.build/config
export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [sitemap()],
  markdown: {
    processor: unified({ rehypePlugins: [rehypeBasePath] }),
  },
});
