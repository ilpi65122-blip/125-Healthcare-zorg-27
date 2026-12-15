import { defineMiddleware } from 'astro:middleware';

/**
 * Security headers for server-rendered responses (docs/07-compliance.md).
 * Static files must get the same headers from the host / reverse proxy: see README.md.
 */
export const securityHeaders: Record<string, string> = {
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'self'; object-src 'none'",
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
};

export const onRequest = defineMiddleware(async (_ctx, next) => {
  const res = await next();
  for (const [k, v] of Object.entries(securityHeaders)) res.headers.set(k, v);
  return res;
});
