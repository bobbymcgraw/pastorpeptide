import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://pastorpeptide.com',
  redirects: {
    '/compounds/retatrutide': '/compounds/retatrutide-deep-dive',
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
  },
});
