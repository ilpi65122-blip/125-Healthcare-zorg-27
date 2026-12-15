import { clientTypes, fundings, callbacks, topics, jobRoles, type ReferralRequest, type ContactMessage, type JobInterest } from '../crm/types';

export type Errors = Record<string, string>; // field -> error key
export type Values = Record<string, string>;
type Result<T> = { ok: true; data: T; values: Values } | { ok: false; errors: Errors; values: Values };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\d\s-]{8,20}$/;

function read(form: FormData, fields: string[]): Values {
  const v: Values = {};
  for (const f of fields) v[f] = String(form.get(f) ?? '').trim().slice(0, 2000);
  return v;
}
const oneOf = <T extends readonly string[]>(list: T, v: string): v is T[number] => (list as readonly string[]).includes(v);

class Check {
  errors: Errors = {};
  constructor(public v: Values) {}
  required(f: string) { if (!this.v[f]) this.errors[f] ??= 'required'; return this; }
  max(f: string, n: number) { if ((this.v[f] ?? '').length > n) this.errors[f] ??= 'tooLong'; return this; }
  email(f: string) { if (this.v[f] && !EMAIL.test(this.v[f]!)) this.errors[f] ??= 'email'; return this; }
  phone(f: string) { if (this.v[f] && !PHONE.test(this.v[f]!)) this.errors[f] ??= 'phone'; return this; }
  enumOf(f: string, list: readonly string[]) { if (this.v[f] && !list.includes(this.v[f]!)) this.errors[f] ??= 'choice'; return this; }
}

const opt = (s: string | undefined) => (s ? s : undefined);

export function validateReferral(form: FormData, lang: string): Result<ReferralRequest> {
  const v = read(form, ['referrerName', 'referrerOrganisation', 'referrerRole', 'referrerEmail', 'referrerPhone', 'municipality', 'clientType', 'funding', 'preferredCallback', 'note', 'consent']);
  const c = new Check(v)
    .required('referrerName').max('referrerName', 120)
    .required('referrerOrganisation').max('referrerOrganisation', 160)
    .max('referrerRole', 120)
    .required('referrerEmail').email('referrerEmail')
    .required('referrerPhone').phone('referrerPhone')
    .required('municipality').max('municipality', 120)
    .required('clientType').enumOf('clientType', clientTypes)
    .required('funding').enumOf('funding', fundings)
    .enumOf('preferredCallback', callbacks)
    .max('note', 300)
    .required('consent');
  if (Object.keys(c.errors).length || !oneOf(clientTypes, v.clientType!) || !oneOf(fundings, v.funding!)) return { ok: false, errors: c.errors, values: v };
  return {
    ok: true, values: v,
    data: {
      referrerName: v.referrerName!, referrerOrganisation: v.referrerOrganisation!, referrerRole: opt(v.referrerRole),
      referrerEmail: v.referrerEmail!, referrerPhone: v.referrerPhone!, municipality: v.municipality!,
      clientType: v.clientType, funding: v.funding,
      preferredCallback: oneOf(callbacks, v.preferredCallback!) ? v.preferredCallback : undefined,
      note: opt(v.note), consent: true, lang,
    },
  };
}

export function validateContact(form: FormData, lang: string): Result<ContactMessage> {
  const v = read(form, ['name', 'email', 'phone', 'topic', 'message', 'consent']);
  const c = new Check(v)
    .required('name').max('name', 120)
    .required('email').email('email')
    .phone('phone')
    .required('topic').enumOf('topic', topics)
    .required('message').max('message', 1000)
    .required('consent');
  if (Object.keys(c.errors).length || !oneOf(topics, v.topic!)) return { ok: false, errors: c.errors, values: v };
  return { ok: true, values: v, data: { name: v.name!, email: v.email!, phone: opt(v.phone), topic: v.topic, message: v.message!, consent: true, lang } };
}

export function validateJob(form: FormData, lang: string): Result<JobInterest> {
  const v = read(form, ['name', 'email', 'phone', 'role', 'registrationNumber', 'message', 'consent']);
  const c = new Check(v)
    .required('name').max('name', 120)
    .required('email').email('email')
    .required('phone').phone('phone')
    .required('role').enumOf('role', jobRoles)
    .max('registrationNumber', 40)
    .max('message', 1000)
    .required('consent');
  if (Object.keys(c.errors).length || !oneOf(jobRoles, v.role!)) return { ok: false, errors: c.errors, values: v };
  return { ok: true, values: v, data: { name: v.name!, email: v.email!, phone: v.phone!, role: v.role, registrationNumber: opt(v.registrationNumber), message: opt(v.message), consent: true, lang } };
}
