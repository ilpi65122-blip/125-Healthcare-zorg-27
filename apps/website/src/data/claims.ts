/**
 * Quality and licence claims. Every flag stays `false` until George confirms it in writing.
 * Components render a claim ONLY when its flag is `true` (see docs/07-compliance.md).
 *
 * Context: providers that deliver only Wmo or Youth Act care need no Wtza licence, but the
 * CIBG notification duty applies. Source:
 * https://ondernemersplein.overheid.nl/wetten-en-regels/eisen-aan-zorginstellingen/
 */
export const claims: Record<
  | 'cibgNotified' | 'skjRegisteredStaff' | 'plansApprovedByBehaviouralScientist' | 'dailyReporting'
  | 'qualityManual' | 'iso9001' | 'municipalContracts',
  boolean
> = {
  cibgNotified: false,
  skjRegisteredStaff: false,
  plansApprovedByBehaviouralScientist: false,
  dailyReporting: false,
  qualityManual: false,
  iso9001: false,
  municipalContracts: false,
};

export type ClaimKey = keyof typeof claims;
export const hasClaim = (k: ClaimKey): boolean => claims[k] === true;
