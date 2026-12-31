import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { glob, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

// Article images never display wider than the 700px text column. Say so in
// `sizes`, or browsers pick a file as wide as the whole window.
const columnSizes = {
  name: 'column-image-sizes',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const root = fileURLToPath(dir);
      for await (const file of glob('**/*.html', { cwd: root })) {
        const html = await readFile(root + file, 'utf8');
        const fixed = html.replace(/sizes="\(min-width: (\d+)px\) \1px, 100vw"/g, (match, width) =>
          Number(width) > 700 ? 'sizes="(min-width: 740px) 700px, 100vw"' : match
        );
        if (fixed !== html) await writeFile(root + file, fixed);
      }
    },
  },
};

export default defineConfig({
  site: 'https://pastorpeptide.com',
  // Keep the spaces between inline elements (links, bold text) in templates.
  compressHTML: true,
  image: { layout: 'constrained' },
  integrations: [sitemap(), columnSizes],
  redirects: {
    '/compounds/retatrutide': '/compounds/retatrutide-deep-dive',
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
  },
});
