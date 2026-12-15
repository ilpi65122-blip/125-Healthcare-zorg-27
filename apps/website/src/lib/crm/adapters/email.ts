/**
 * M1 production fallback: personal data goes to an EU-hosted store and an internal email
 * carries the reference only. The store is not chosen yet, so this adapter refuses to run
 * rather than silently dropping or leaking submissions.
 * TODO(George: choose store)
 */
import type { CrmAdapter } from '../types';

const notConfigured = async (): Promise<never> => {
  throw new Error('email adapter: no EU-hosted store configured yet (TODO(George: choose store)).');
};

export const emailAdapter: CrmAdapter = {
  createReferralRequest: notConfigured,
  createContactMessage: notConfigured,
  createJobInterest: notConfigured,
};
