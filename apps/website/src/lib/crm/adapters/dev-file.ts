/** Local development only: appends JSON lines to ./.data/ (gitignored). */
import { mkdir, readFile, appendFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { CrmAdapter } from '../types';
import { formatRef, type RefKind } from '../ref';

const dir = join(process.cwd(), '.data');

async function write(kind: RefKind, file: string, record: object): Promise<{ ref: string }> {
  await mkdir(dir, { recursive: true });
  const path = join(dir, file);
  const year = new Date().getFullYear();
  let count = 0;
  try {
    count = (await readFile(path, 'utf8')).split('\n').filter((l) => l.includes(`"${kind}-${year}-`)).length;
  } catch { /* first record */ }
  const ref = formatRef(kind, year, count + 1);
  await appendFile(path, JSON.stringify({ ref, receivedAt: new Date().toISOString(), ...record }) + '\n', 'utf8');
  return { ref };
}

export const devFileAdapter: CrmAdapter = {
  createReferralRequest: (r) => write('R', 'referrals.jsonl', r),
  createContactMessage: (m) => write('C', 'contact.jsonl', m),
  createJobInterest: (j) => write('J', 'jobs.jsonl', j),
};
