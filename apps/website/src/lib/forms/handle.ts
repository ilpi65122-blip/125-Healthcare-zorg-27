import type { AstroGlobal } from 'astro';
import { isLikelySpam } from './spam';
import { notifyNewRequest } from '../crm/notify';
import type { Errors, Values } from './validate';

export type FormState = { errors: Errors; values: Values; formError?: string };

/**
 * Shared POST flow: spam check -> validate -> adapter -> notify (reference only) -> redirect
 * to the confirmation page. Returns the state to re-render the form, or a redirect Response.
 */
export async function handleForm<T>(
  Astro: AstroGlobal,
  kind: 'referral' | 'contact' | 'job',
  validate: (f: FormData, lang: string) => { ok: true; data: T; values: Values } | { ok: false; errors: Errors; values: Values },
  save: (data: T) => Promise<{ ref: string }>,
  msgs: { spam: string; failed: string },
): Promise<FormState | Response> {
  const lang = Astro.params.lang!;
  if (Astro.request.method !== 'POST') return { errors: {}, values: {} };
  const form = await Astro.request.formData();
  const res = validate(form, lang);
  if (!res.ok) { Astro.response.status = 400; return { errors: res.errors, values: res.values }; }
  // Spam check after validation, so a person who submits too early still sees field errors.
  if (isLikelySpam(form)) { Astro.response.status = 400; return { errors: {}, values: res.values, formError: msgs.spam }; }
  try {
    const { ref } = await save(res.data);
    await notifyNewRequest(kind, ref);
    return Astro.redirect(`/${lang}/thanks/?kind=${kind}&ref=${encodeURIComponent(ref)}`, 303);
  } catch (e) {
    console.error(`[forms] ${kind} could not be saved:`, e instanceof Error ? e.message : e);
    Astro.response.status = 500;
    return { errors: {}, values: res.values, formError: msgs.failed };
  }
}
