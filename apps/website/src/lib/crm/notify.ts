/**
 * Internal alert that a new request arrived. Carries the reference ONLY, never names or
 * care details (docs/07-compliance.md: messaging channels).
 * TODO(George): choose the mail provider (EU-hosted) and wire it here.
 */
export async function notifyNewRequest(kind: string, ref: string): Promise<void> {
  const text = `New ${kind} received (ref ${ref}). Open the CRM to view.`;
  console.info(`[notify] ${text}`);
}
