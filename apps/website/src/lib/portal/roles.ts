/**
 * Role model for the authenticated portal (milestone 3, docs/06-portal-and-data.md).
 * Shell only in M1: no screens read client data. Care data will be served from the CRM API.
 * M3 requirements: two-factor sign-in, session timeout, NEN 7513 audit log, EU hosting, DPIA.
 */
export const roles = {
  referrer: 'Status of their own referral requests',
  budgetHolder: 'Own care agreement, planned hours, declarations, documents to sign',
  client: 'Own support plan in plain language, appointments',
  staff: 'Assigned clients, daily reporting, schedule',
  behaviouralScientist: 'Support plans awaiting approval',
  admin: 'Users, roles, audit log',
} as const;
export type Role = keyof typeof roles;
