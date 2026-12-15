// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

// Static output by default; only the form pages and the root redirect are
// server-rendered (they set `export const prerender = false`).
export default defineConfig({
  site: 'https://example.invalid', // TODO(content): final domain
  output: 'static',
  adapter: node({ mode: 'standalone' }),
  trailingSlash: 'always',
  build: { inlineStylesheets: 'auto' },
  security: { checkOrigin: true },
});
