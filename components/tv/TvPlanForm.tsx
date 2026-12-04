import React, { useState } from 'react'
import { ArrowRight, CalendarCheck, CheckCircle2, Loader2 } from 'lucide-react'
import { trackPixel } from '../../lib/meta-pixel'
import { trackUet } from '../../lib/microsoft-uet'
import { LINKEDIN_PLAN_REQUEST_CONVERSION_ID, trackLinkedInConversion } from '../../lib/linkedin-insight'
import { BOOKING_URL } from '../buying/PlanRequestForm'

const CONTACT_EMAIL = 'matthew@halliardmedia.com'

// The same Google Ads lead action the buying desk's form sends (account
// 8086399946, "Demo Request (trytoday form)"). Swap in a "TV plan requested"
// action's label once one exists, so the TV campaign can bid on its own leads.
const GOOGLE_ADS_LEAD = 'AW-672346912/qEmHCJ6L_pgcEKDmzMAC'

const SPEND = ['Under $10,000 a month', '$10,000 – $50,000 a month', '$50,000 – $200,000 a month', 'Over $200,000 a month']

function newTransactionId() {
  try {
    return crypto.randomUUID()
  } catch {
    return `${Date.now()}-${Math.random().toString(36).slice(2)}`
  }
}

function trackGoogleAdsLead() {
  try {
    const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag
    if (typeof gtag === 'function') {
      gtag('event', 'conversion', { send_to: GOOGLE_ADS_LEAD, value: 100.0, currency: 'USD', transaction_id: newTransactionId() })
    }
  } catch {
    // Never let a tag error stop the confirmation showing.
  }
}

/**
 * /streaming-tv-advertising's offer: a brand's first streaming TV test,
 * planned and costed for free. One step, because these visitors are brands,
 * not agencies with a brief ready. It goes through /api/lead to the enquiry
 * Formspark form, marked `offer: first-tv`; give it a form of its own in
 * /api/lead once there is one.
 */
export function TvPlanForm({
  utms,
  capture,
}: {
  utms: Record<string, string>
  capture: (name: string, props?: Record<string, unknown>) => void
}) {
  const [sent, setSent] = useState<string | null>(null)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const email = String(data.get('email') || '').trim()
    if (String(data.get('company_site') || '')) {
      setSent(email) // a bot filled the hidden field
      return
    }
    const spend = String(data.get('spend') || '')
    setError(null)
    setSending(true)
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form: 'enquiry',
          offer: 'first-tv',
          email,
          website: String(data.get('site') || '').trim(),
          name: String(data.get('name') || '').trim(),
          spend,
          notes: String(data.get('notes') || '').trim(),
          ...utms,
          page: '/streaming-tv-advertising',
          submitted_at: new Date().toISOString(),
        }),
      })
      if (!res.ok) throw new Error(`Status ${res.status}`)
      capture('first_tv_plan_requested', { spend })
      trackPixel('Lead', { content_name: 'first_tv_plan' })
      trackGoogleAdsLead()
      trackUet('submit_lead_form', { event_category: 'first_tv', event_label: 'tv_plan', revenue_value: 100, currency: 'USD' })
      trackLinkedInConversion(LINKEDIN_PLAN_REQUEST_CONVERSION_ID)
      setSent(email)
    } catch (err) {
      console.error('First TV plan request failed', err)
      setError(`That didn't send. Try again, or email us at ${CONTACT_EMAIL}.`)
    }
    setSending(false)
  }

  const field =
    'block w-full rounded-xl border-0 bg-white px-4 py-3 text-base text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-primary'
  const label = 'block text-sm font-semibold text-slate-900'

  if (sent !== null) {
    return (
      <div className="rounded-3xl bg-white p-6 text-left shadow-xl ring-1 ring-slate-900/5 sm:p-8">
        <CheckCircle2 className="h-8 w-8 text-primary" aria-hidden />
        <h3 className="mt-4 font-display text-2xl tracking-tight text-slate-900">Your TV plan is on its way.</h3>
        <p className="mt-3 text-base text-slate-700">
          Within two working days, <span className="font-semibold text-slate-900">{sent || 'your inbox'}</span> gets a costed
          first test: the streaming apps, the homes it reaches, the weeks it runs, and how we&rsquo;ll measure it against your
          sales. Nothing is bought unless you approve it.
        </p>
        <div className="mt-6 rounded-2xl bg-tint p-5">
          <p className="font-semibold text-slate-900">Rather talk it through?</p>
          <p className="mt-1 text-sm text-slate-700">Book 15 minutes and we&rsquo;ll build the plan with you.</p>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => capture('first_tv_call_booking_clicked', { location: 'confirmation' })}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary/90"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden />
            Pick a time
          </a>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="relative flex flex-col gap-5 rounded-3xl bg-white p-6 text-left shadow-xl ring-1 ring-slate-900/5 sm:p-8">
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="tv-company-site">Company site</label>
        <input id="tv-company-site" name="company_site" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <label htmlFor="tv-email" className={label}>
          Work email
        </label>
        <input id="tv-email" name="email" type="email" required autoComplete="email" placeholder="you@brand.com" className={`mt-2 ${field}`} />
      </div>
      <div>
        <label htmlFor="tv-site" className={label}>
          Your website
        </label>
        <input id="tv-site" name="site" type="text" required autoComplete="url" placeholder="brand.com" className={`mt-2 ${field}`} />
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="tv-spend" className={label}>
            Ad spend today
          </label>
          <select id="tv-spend" name="spend" defaultValue="" className={`mt-2 ${field}`}>
            <option value="" disabled>
              Choose one
            </option>
            {SPEND.map(s => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="tv-name" className={label}>
            Your name <span className="font-normal text-slate-500">(optional)</span>
          </label>
          <input id="tv-name" name="name" type="text" autoComplete="name" className={`mt-2 ${field}`} />
        </div>
      </div>
      <div>
        <label htmlFor="tv-notes" className={label}>
          Anything we should know <span className="font-normal text-slate-500">(optional)</span>
        </label>
        <textarea
          id="tv-notes"
          name="notes"
          rows={3}
          placeholder="Where you sell, who buys, whether you have a video ad already."
          className={`mt-2 ${field}`}
        />
      </div>
      <button
        type="submit"
        disabled={sending}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-base font-semibold text-white hover:bg-primary/90 disabled:opacity-70"
      >
        {sending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
        Get my free TV plan
        <ArrowRight className="h-4 w-4" aria-hidden />
      </button>
      {error ? (
        <p role="alert" className="text-sm font-medium text-red-700">
          {error}
        </p>
      ) : (
        <p className="text-sm text-slate-500">Free, no call needed. Nothing is bought unless you approve it.</p>
      )}
    </form>
  )
}
