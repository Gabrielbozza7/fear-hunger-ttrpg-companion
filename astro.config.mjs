// @ts-check
import { unified } from '@astrojs/markdown-remark';
import { defineConfig } from 'astro/config';
import rehypeBaseLinks from './src/plugins/rehype-base-links.mjs';

/*
 * Where the site lives is NOT hardcoded here.
 *
 * - SITE_URL  : the origin, e.g. https://someone.github.io
 * - BASE_PATH : the sub-path, e.g. /some-repo-name  (GitHub project pages)
 *
 * The GitHub Actions deploy workflow fills both in automatically from the
 * repository's Pages settings, so after a repo transfer or rename nothing
 * here needs to change. Locally they default to http://localhost:4321 and "/".
 */
const site = process.env.SITE_URL || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  output: 'static',
  markdown: {
    processor: unified({
      // Lets Markdown files link to other pages as /downloads/ etc. without knowing the base path.
      rehypePlugins: [[rehypeBaseLinks, { base }]],
    }),
  },
});
