import type { APIRoute } from 'astro';
export const prerender = false;

/** `/` -> `/nl/` when the browser prefers Dutch, otherwise `/en/`. */
export const GET: APIRoute = ({ request, redirect }) => {
  const al = (request.headers.get('accept-language') ?? '').trim().toLowerCase();
  return redirect(al.startsWith('nl') ? '/nl/' : '/en/', 302);
};
