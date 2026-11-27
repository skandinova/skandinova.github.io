// @ts-check
import { defineConfig } from 'astro/config';

// If this repo is skandinova.github.io, leave `base` out.
// If it's a project repo (e.g. github.com/skandinova/website), set base: '/website'.
export default defineConfig({
  site: 'https://skandinova.github.io',
  markdown: {
    shikiConfig: { theme: 'github-light' },
  },
});
