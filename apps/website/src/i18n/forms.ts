import type { Lang } from './ui';

const en = {
  required: 'required',
  optional: 'optional',
  errorsTitle: 'Please check the following fields:',
  errors: {
    required: 'This field is required.',
    email: 'Enter a valid email address.',
    phone: 'Enter a valid phone number.',
    tooLong: 'This text is too long.',
    choice: 'Choose one of the options.',
  } as Record<string, string>,
  preview: 'This is a preview of the website. The forms are not connected yet, so nothing is sent. To reach us now, email',
  failed: 'Something went wrong on our side. Your message was not sent. Please try again later or email us.',
  spam: 'Your message could not be sent. Please wait a moment and try again.',
  noHealth: 'Please do not include medical or personal details about the client. We will discuss these by phone.',
  consent: 'I agree that my details are used to handle this request, as described in the',
  privacyLink: 'privacy statement',
  honeypot: 'Leave this field empty',
  choose: 'Choose…',
  other: 'Other / not listed',
  referral: {
    aboutYou: 'About you',
    aboutClient: 'About the request',
    referrerName: 'Your name',
    referrerOrganisation: 'Organisation',
    referrerOrganisationHint: 'For example youth protection, municipality or neighbourhood team.',
    referrerRole: 'Your role',
    referrerEmail: 'Email',
    referrerPhone: 'Phone',
    municipality: 'Municipality of the client',
    municipalityOther: 'Name of the municipality',
    clientType: 'Who is the support for?',
    clientTypes: { youth: 'A young person', 'parent-with-child': 'A parent with a child', adult: 'An adult' } as Record<string, string>,
    funding: 'Funding',
    fundings: { 'personal-budget': 'Personal budget (PGB)', 'municipal-contract': 'Municipal contract', unknown: 'Not known yet' } as Record<string, string>,
    preferredCallback: 'Best time to call you back',
    callbacks: { morning: 'Morning', afternoon: 'Afternoon', any: 'Any time' } as Record<string, string>,
    note: 'Short note',
  },
  contact: {
    name: 'Name', email: 'Email', phone: 'Phone', topic: 'Topic', message: 'Message',
    topics: { general: 'General question', 'personal-budget': 'Personal budget (PGB)', partnership: 'Partnership or municipality', other: 'Other' } as Record<string, string>,
  },
  job: {
    name: 'Name', email: 'Email', phone: 'Phone', role: 'Role', registrationNumber: 'SKJ or BIG registration number', message: 'Message',
    roles: { 'youth-care-professional': 'Youth care professional (SKJ)', 'behavioural-scientist': 'Behavioural scientist', 'support-worker': 'Support worker', other: 'Other' } as Record<string, string>,
  },
  thanks: {
    title: 'Thank you.',
    referral: 'We received your referral request. A care professional will call you back.',
    contact: 'We received your message and will get back to you.',
    job: 'We received your details and will contact you.',
    ref: 'Your reference',
    keep: 'Please keep this reference. Use it when you contact us about this request.',
    home: 'Back to home',
  },
};
export type FormDict = typeof en;

const nl: FormDict = {
  ...en,
  // TODO(nl-translation): helper texts, consent and confirmation messages are legal/care wording.
  required: 'verplicht',
  optional: 'optioneel',
  errorsTitle: 'Controleer de volgende velden:',
  errors: { required: 'Dit veld is verplicht.', email: 'Vul een geldig e-mailadres in.', phone: 'Vul een geldig telefoonnummer in.', tooLong: 'Deze tekst is te lang.', choice: 'Kies een van de opties.' },
  choose: 'Kies…',
  preview: 'Dit is een voorbeeldversie van de website. De formulieren zijn nog niet gekoppeld, er wordt niets verstuurd. Mail ons op',
  other: 'Anders / staat er niet bij',
  referral: {
    ...en.referral,
    aboutYou: 'Over u', aboutClient: 'Over de aanvraag', referrerName: 'Uw naam', referrerOrganisation: 'Organisatie',
    referrerRole: 'Uw functie', referrerEmail: 'E-mail', referrerPhone: 'Telefoon', municipality: 'Gemeente van de cliënt',
    municipalityOther: 'Naam van de gemeente', funding: 'Financiering', preferredCallback: 'Beste moment om terug te bellen',
    callbacks: { morning: 'Ochtend', afternoon: 'Middag', any: 'Maakt niet uit' }, note: 'Korte toelichting',
  },
  contact: { ...en.contact, name: 'Naam', email: 'E-mail', phone: 'Telefoon', topic: 'Onderwerp', message: 'Bericht' },
  job: { ...en.job, name: 'Naam', email: 'E-mail', phone: 'Telefoon', role: 'Functie', registrationNumber: 'SKJ- of BIG-registratienummer', message: 'Bericht' },
  thanks: { ...en.thanks, title: 'Dank u wel.', ref: 'Uw referentie', home: 'Terug naar home' },
};

export const formsUi: Record<Lang, FormDict> = { en, nl };
