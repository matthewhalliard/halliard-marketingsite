// Microsoft Ads (Bing) UET tag: the base tag is installed in pages/_document.tsx,
// held back like the Meta Pixel until /api/ad-consent allows it. Use this to
// send conversion events; before consent, or when refused, they are dropped.

/** The UET tag "Halliard marketing site" in Microsoft Ads account G120S9B1. */
export const UET_TAG_ID = '97297272'

declare global {
  interface Window {
    uetq?: { push: (...args: unknown[]) => void } | unknown[]
  }
}

/**
 * A UET custom event, e.g. a click on a sign-up button. Never throws.
 * Lead forms send `submit_lead_form` (event_category says which form); a
 * Microsoft Ads conversion goal on that action counts them.
 */
export function trackUet(action: string, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return
  try {
    window.uetq = window.uetq || []
    ;(window.uetq as { push: (...args: unknown[]) => void }).push('event', action, params)
  } catch {
    // never break the page because of a tag error
  }
}
