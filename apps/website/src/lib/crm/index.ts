import type { CrmAdapter } from './types';
import { devFileAdapter } from './adapters/dev-file';
import { emailAdapter } from './adapters/email';
import { crmAdapter } from './adapters/crm';

/** Select the adapter with CRM_ADAPTER (dev-file | email | crm). Defaults to dev-file. */
export function getCrm(): CrmAdapter {
  const name = process.env.CRM_ADAPTER ?? 'dev-file';
  switch (name) {
    case 'email': return emailAdapter;
    case 'crm': return crmAdapter;
    default: return devFileAdapter;
  }
}
export * from './types';
