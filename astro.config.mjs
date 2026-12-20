import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeBase from './src/rehype-base.mjs';
import { existsSync } from 'node:fs';

// SITE_URL / BASE_PATH are set by the GitHub Pages workflow. With a custom domain,
// set SITE_URL to it (e.g. https://wiki.example.com) and leave BASE_PATH as "/".
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site: process.env.SITE_URL || 'https://luckyowlmods.com',
  base,
  trailingSlash: 'always',
  // sitemap-index.xml for search engines. Pages marked noindex are left out: search, 404,
  // advancement pages, and item pages with no hand-written notes in src/content/items.
  integrations: [sitemap({ filter: inSitemap })],
  markdown: { rehypePlugins: [rehypeBase(base)] },
});

function inSitemap(page) {
  const path = new URL(page).pathname;
  if (/\/(search|404)\/?$/.test(path)) return false;
  if (/\/mods\/[^/]+\/advancements\//.test(path)) return false;
  const item = path.match(/\/mods\/([^/]+)\/items\/([^/]+)\/?$/);
  if (item) return existsSync(`./src/content/items/${item[1]}/${item[2]}.md`);
  return true;
}
