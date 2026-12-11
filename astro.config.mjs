// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

const site = process.env.SITE_URL?.trim() || 'https://vishesh-panghal.github.io';
const base = process.env.BASE_PATH?.trim() || undefined;

// https://astro.build/config
export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  site,
  ...(base ? { base } : {}),
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
