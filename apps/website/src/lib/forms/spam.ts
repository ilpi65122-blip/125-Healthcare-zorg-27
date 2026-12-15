/** Spam protection without third parties: a honeypot field plus a signed time check. */
import { createHmac, timingSafeEqual } from 'node:crypto';

const secret = () => process.env.FORM_SECRET || 'dev-only-secret';
const MIN_MS = 3000; // humans need more than 3 seconds to fill a form
const MAX_MS = 1000 * 60 * 60 * 6;

const sign = (ts: string) => createHmac('sha256', secret()).update(ts).digest('hex').slice(0, 32);

export const issueToken = (now = Date.now()): string => `${now}.${sign(String(now))}`;

export function isLikelySpam(form: FormData, now = Date.now()): boolean {
  if (String(form.get('website') ?? '').trim() !== '') return true; // honeypot
  const [ts, sig] = String(form.get('t') ?? '').split('.');
  if (!ts || !sig) return true;
  const expected = sign(ts);
  if (sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return true;
  const age = now - Number(ts);
  return !(age >= MIN_MS && age <= MAX_MS);
}
