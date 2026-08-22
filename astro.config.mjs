// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import { visit } from 'unist-util-visit';

const base = process.env.BASE_PATH || '/TheLionLoarOfAdwait';
const site = process.env.SITE_URL || 'https://doublefree.github.io';
const basePath = base.endsWith('/') ? base : `${base}/`;

/** Mark images under /images/logos/ (crests, symbols) as small, non-zoomable inline logos */
function remarkLogoImages() {
  return (tree) => {
    visit(tree, 'image', (node) => {
      if (typeof node.url === 'string' && node.url.includes('/images/logos/')) {
        node.data = node.data || {};
        node.data.hProperties = { ...(node.data.hProperties || {}), class: 'prose-logo' };
      }
    });
  };
}

/** Rewrite root-relative markdown images for GitHub Pages base path */
function remarkBasePath() {
  const prefix = (url) => basePath + url.slice(1);

  return (tree) => {
    visit(tree, 'image', (node) => {
      if (
        typeof node.url === 'string' &&
        node.url.startsWith('/') &&
        !node.url.startsWith('//')
      ) {
        node.url = prefix(node.url);
      }
    });
  };
}

/** Rewrite root-relative markdown links for GitHub Pages base path */
function rehypeBasePath() {
  const prefix = (url) => basePath + url.slice(1);

  return (tree) => {
    visit(tree, 'element', (node) => {
      const href = node.properties?.href;
      if (
        node.tagName === 'a' &&
        typeof href === 'string' &&
        href.startsWith('/') &&
        !href.startsWith('//')
      ) {
        node.properties.href = prefix(href);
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
    processor: unified({
      remarkPlugins: [remarkLogoImages, remarkBasePath],
      rehypePlugins: [rehypeBasePath],
    }),
  },
});
