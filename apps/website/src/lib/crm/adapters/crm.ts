/** Placeholder until the CRM API exists (built in its own part of this repository). */
import type { CrmAdapter } from '../types';

class NotImplemented extends Error { constructor() { super('CRM adapter not implemented yet'); } }
const fail = async (): Promise<never> => { throw new NotImplemented(); };

export const crmAdapter: CrmAdapter = {
  createReferralRequest: fail,
  createContactMessage: fail,
  createJobInterest: fail,
};
