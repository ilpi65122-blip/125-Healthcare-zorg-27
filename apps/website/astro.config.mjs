// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

/**
 * Two build targets:
 * - default: static pages + Node server for the three form pages and the `/` language redirect.
 * - PAGES=true: fully static preview for GitHub Pages (no server). Forms render but cannot send;
 *   they show a preview notice instead (PUBLIC_STATIC_PREVIEW=true).
 */
const pages = process.env.PAGES === 'true';
const repoBase = process.env.PAGES_BASE ?? '/125-Healthcare-zorg-27';
const base = pages ? repoBase : '/';

/** In the static preview every route is prerendered, including the form pages. */
const prerenderAll = {
  name: 'prerender-all-for-pages',
  hooks: {
    /** @param {{ route: { prerender?: boolean } }} o */
    'astro:route:setup': ({ route }) => { if (pages) route.prerender = true; },
  },
};

export default defineConfig({
  site: pages ? 'https://ilpi65122-blip.github.io' : 'https://example.invalid', // TODO(content): final domain
  base,
  output: 'static',
  adapter: pages ? undefined : node({ mode: 'standalone' }),
  integrations: [prerenderAll],
  trailingSlash: 'always',
  build: { inlineStylesheets: 'auto' },
  security: { checkOrigin: true },
});
