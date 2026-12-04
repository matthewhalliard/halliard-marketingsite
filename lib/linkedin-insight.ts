// LinkedIn Insight Tag: the base tag is loaded by Google Tag Manager
// (GTM-WHNZSG6), not by this repo, and it defines window.lintrk. Use this to
// send conversion events; if the tag isn't on the page they are dropped.

/**
 * The "Plan request submitted" conversion in LinkedIn ad account 503669210
 * (Campaign Manager > Measure > Conversion tracking), an event-specific
 * conversion that both plan forms fire.
 */
export const LINKEDIN_PLAN_REQUEST_CONVERSION_ID: number | null = 33202025

declare global {
  interface Window {
    lintrk?: (action: string, data: Record<string, unknown>) => void
  }
}

/** Fire a LinkedIn conversion by id. Never throws. */
export function trackLinkedInConversion(conversionId: number | null): void {
  if (typeof window === 'undefined' || !conversionId) return
  try {
    window.lintrk?.('track', { conversion_id: conversionId })
  } catch {
    // never break the page because of a tag error
  }
}
