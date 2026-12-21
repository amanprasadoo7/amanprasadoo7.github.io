import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://amanprasadoo7.github.io',

  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.endsWith('/resume/') && !page.endsWith('/resume'),
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});