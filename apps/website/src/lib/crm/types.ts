/** Minimal records the public forms collect (docs/06-portal-and-data.md). No health data, ever. */
export const clientTypes = ['youth', 'parent-with-child', 'adult'] as const;
export const fundings = ['personal-budget', 'municipal-contract', 'unknown'] as const;
export const callbacks = ['morning', 'afternoon', 'any'] as const;
export const topics = ['general', 'personal-budget', 'partnership', 'other'] as const;
export const jobRoles = ['youth-care-professional', 'behavioural-scientist', 'support-worker', 'other'] as const;

export interface ReferralRequest {
  referrerName: string;
  referrerOrganisation: string;
  referrerRole?: string;
  referrerEmail: string;
  referrerPhone: string;
  municipality: string;
  clientType: (typeof clientTypes)[number];
  funding: (typeof fundings)[number];
  preferredCallback?: (typeof callbacks)[number];
  note?: string;
  consent: true;
  lang: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  phone?: string;
  topic: (typeof topics)[number];
  message: string;
  consent: true;
  lang: string;
}

export interface JobInterest {
  name: string;
  email: string;
  phone: string;
  role: (typeof jobRoles)[number];
  registrationNumber?: string;
  message?: string;
  consent: true;
  lang: string;
}

export interface CrmAdapter {
  createReferralRequest(r: ReferralRequest): Promise<{ ref: string }>;
  createContactMessage(m: ContactMessage): Promise<{ ref: string }>;
  createJobInterest(j: JobInterest): Promise<{ ref: string }>;
}
