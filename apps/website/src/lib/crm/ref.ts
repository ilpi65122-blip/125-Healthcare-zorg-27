/** Reference numbers: R-YYYY-NNNN (referral), C-YYYY-NNNN (contact), J-YYYY-NNNN (job interest). */
export type RefKind = 'R' | 'C' | 'J';
export const formatRef = (kind: RefKind, year: number, n: number) => `${kind}-${year}-${String(n).padStart(4, '0')}`;
