import Head from 'next/head'
import Link from 'next/link'
import React from 'react'
import { ArrowRight, BadgeDollarSign, Check, ReceiptText, ShieldCheck } from 'lucide-react'
import { Container } from '../components/mmm/Container'
import { Button } from '../components/mmm/Button'
import {
  Accent,
  ClosingCta,
  HeroBackdrop,
  HeroVisual,
  LandingHeader,
  SOFT_BAND,
  SectionHeading,
  useLandingAttribution,
} from '../components/landing/kit'
import { ReceiptsScene } from '../components/brand/scenes'

/**
 * The landing page for searches about what Google Ads management costs
 * ("google ads management pricing", "ppc management cost", "affordable ppc
 * management"): the Google ad group "Google Ads management pricing" lands here.
 * Those searchers are comparing fees, so the page answers with the fee table
 * first. Prices match the homepage FAQ; change both together.
 */

const TIERS: { budget: string; fee: string; note: string }[] = [
  { budget: 'Up to $2,000 a month', fee: '$149', note: 'Small and local businesses' },
  { budget: 'Up to $10,000 a month', fee: '$399', note: 'Growing budgets' },
  { budget: 'Up to $30,000 a month', fee: '$999', note: 'Larger budgets' },
  { budget: 'Above $30,000 a month', fee: 'Agreed', note: 'A fee we set together' },
]

const INCLUDED = [
  'A free audit of your last 90 days of Google Ads first',
  'A plan for Google Search and Meta that you approve before anything runs',
  'Campaigns built, watched every six hours and kept on pace',
  'A person on our team checks each plan before it goes live',
  'A receipt for every change: what changed, why, and what Google said back',
  'Monthly, cancel any time, and the ad accounts stay yours',
]

const FAQ: { q: string; a: string }[] = [
  {
    q: 'How much does Google Ads management cost with Halliard?',
    a: 'A flat monthly fee set by your ad budget: $149 up to $2,000 a month, $399 up to $10,000, $999 up to $30,000. Above that we agree a fee.',
  },
  {
    q: 'Do you take a percentage of my ad spend?',
    a: 'No. The fee is flat. Your ad budget is billed by Google and Meta at cost, and none of it comes to us.',
  },
  { q: 'Is there a setup fee or a contract?', a: 'No setup fee and no contract. Plans are monthly and you can cancel any time.' },
  { q: 'What does it cost to start?', a: 'Nothing. The Google Ads audit is free, whether or not you sign up for more.' },
]

export default function GoogleAdsManagementPricingPage() {
  const { track, href } = useLandingAttribution('/google-ads-management-pricing')

  return (
    <>
      <Head>
        <title>Google Ads Management Pricing: Flat Fee From $149 a Month | Halliard</title>
        <meta
          name="description"
          content="Google Ads management pricing with one flat monthly fee: $149 up to $2,000 of ad spend, never a percentage of your budget. No setup fee, cancel any time. Start with a free audit."
        />
        <link key="canonical" rel="canonical" href="https://www.halliardmedia.com/google-ads-management-pricing" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.halliardmedia.com/google-ads-management-pricing" />
        <meta property="og:title" content="Google Ads Management Pricing: Flat Fee From $149 a Month | Halliard" />
        <meta property="og:description" content="One flat monthly fee for Google Ads management, never a percentage of your spend." />
      </Head>
      <LandingHeader href={href} cta="Get your free audit" onClick={() => track('header')} />
      <main>
        {/* HERO */}
        <section className="relative">
          <HeroBackdrop />
          <Container className="relative max-w-6xl pt-36 pb-20 lg:pt-44 lg:pb-28">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
              <div className="text-center lg:text-left">
                <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-tint px-4 py-1.5 text-sm font-medium text-primary">
                  <BadgeDollarSign className="h-4 w-4" aria-hidden />
                  Google Ads management pricing
                </p>
                <h1 className="font-display text-5xl font-medium tracking-tight text-slate-900 sm:text-6xl">
                  Google Ads management pricing: <Accent>one flat fee.</Accent>
                </h1>
                <p className="mx-auto mt-6 max-w-xl text-lg tracking-tight text-slate-700 lg:mx-0">
                  Halliard manages your Google Ads for a flat monthly fee from $149, set by your ad budget. Never a percentage of
                  your spend, no setup fee, no contract. Start with a free audit of what your ads wasted.
                </p>
                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6 lg:justify-start">
                  <Button href={href} color="blue" className="px-6 py-3 text-base" onClick={() => track('hero')}>
                    Get your free Google Ads audit
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
                  </Button>
                  <Link href="#fees" className="text-base font-semibold text-primary hover:underline">
                    See the fees &darr;
                  </Link>
                </div>
                <p className="mt-4 text-sm text-slate-600">Monthly. Cancel any time. Your ad budget is billed by Google at cost.</p>
              </div>
              <HeroVisual label="Every change, with a receipt">
                <ReceiptsScene />
              </HeroVisual>
            </div>
          </Container>
        </section>

        {/* FEES */}
        <section id="fees" className="py-20 sm:py-28" style={SOFT_BAND}>
          <Container className="max-w-5xl">
            <SectionHeading
              eyebrow="Google Ads management fees"
              title="A flat monthly fee, set by your ad budget."
              body="Your ad budget goes to Google and Meta at cost. The fee is the only thing we charge."
            />
            <div className="mt-12 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-900/5">
              <table className="w-full text-left">
                <thead className="bg-tint/60 text-sm text-slate-600">
                  <tr>
                    <th scope="col" className="px-6 py-4 font-medium">Monthly ad budget</th>
                    <th scope="col" className="px-6 py-4 font-medium">Management fee</th>
                    <th scope="col" className="hidden px-6 py-4 font-medium sm:table-cell">Suits</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {TIERS.map(t => (
                    <tr key={t.budget}>
                      <td className="px-6 py-4 text-slate-900">{t.budget}</td>
                      <td className="px-6 py-4 font-display text-xl text-slate-900">
                        {t.fee}
                        {t.fee.startsWith('$') ? <span className="text-sm text-slate-500"> / month</span> : null}
                      </td>
                      <td className="hidden px-6 py-4 text-slate-600 sm:table-cell">{t.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 text-center text-sm text-slate-600">
              Many Google Ads managers charge a percentage of your ad spend, so their fee rises when your budget does. Ours
              doesn&rsquo;t.
            </p>
          </Container>
        </section>

        {/* WHAT THE FEE COVERS */}
        <section className="py-20 sm:py-24">
          <Container className="max-w-5xl">
            <SectionHeading eyebrow="What the fee covers" title="Everything it takes to run your Google Ads." />
            <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
              {INCLUDED.map(item => (
                <li key={item} className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-900/5">
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-tint text-primary">
                    <Check className="h-4 w-4" aria-hidden />
                  </span>
                  <p className="text-slate-800">{item}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5">
                <ShieldCheck className="h-5 w-5 text-primary" aria-hidden />
                <p className="mt-3 font-display text-lg text-slate-900">Nothing launches without you</p>
                <p className="mt-2 text-slate-600">You approve the plan and the month&rsquo;s fee in one step.</p>
              </div>
              <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5">
                <ReceiptText className="h-5 w-5 text-primary" aria-hidden />
                <p className="mt-3 font-display text-lg text-slate-900">Every dollar accounted for</p>
                <p className="mt-2 text-slate-600">Ask why anything changed and see the record.</p>
              </div>
            </div>
          </Container>
        </section>

        {/* FAQ */}
        <section className="py-20 sm:py-24" style={SOFT_BAND}>
          <Container className="max-w-3xl">
            <SectionHeading eyebrow="Questions" title="Google Ads management pricing, answered" />
            <dl className="mt-10 divide-y divide-slate-200">
              {FAQ.map(({ q, a }) => (
                <div key={q} className="py-6">
                  <dt className="font-display text-lg text-slate-900">{q}</dt>
                  <dd className="mt-2 text-slate-700">{a}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>

        <ClosingCta
          title="See what your Google Ads wasted."
          subtitle="Free. Then a flat fee if you want us to fix it."
          cta="Get your free audit"
          href={href}
          onClick={() => track('closing')}
          note="Read-only. No card."
        />
      </main>
    </>
  )
}

;(GoogleAdsManagementPricingPage as any).disableNavbar = true
;(GoogleAdsManagementPricingPage as any).fullWidth = true
;(GoogleAdsManagementPricingPage as any).siteBg = true
