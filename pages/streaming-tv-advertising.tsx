import Head from 'next/head'
import Link from 'next/link'
import React from 'react'
import { ArrowRight, BarChart3, Check, ShieldCheck, Tv, Wallet } from 'lucide-react'
import { Container } from '../components/mmm/Container'
import { Button } from '../components/mmm/Button'
import { Accent, HeroBackdrop, HeroVisual, LandingHeader, SOFT_BAND, SectionHeading, useLandingAttribution } from '../components/landing/kit'
import { TvPlanForm } from '../components/tv/TvPlanForm'

/**
 * The landing page for a brand's first streaming TV campaign. The Google
 * campaign "Brands' first TV" lands here: searches about what TV advertising
 * costs, how to advertise on Hulu, Roku or TV, and CTV/OTT advertising. Those
 * searchers are mostly brands that have never run TV, so the page answers the
 * cost question first, then offers a free costed test plan. Halliard buys the
 * media through its own programmatic seat; the brand approves every buy.
 *
 * MIN_TEST and the CPM range are commercial claims: change them here only.
 */

const MIN_TEST = '$10,000'
const CPM_RANGE = '$25–$45'

const PLAN_ROWS: { label: string; value: string }[] = [
  { label: 'Test budget', value: `${MIN_TEST} over 4 weeks` },
  { label: 'Where it plays', value: 'Streaming apps on smart TVs' },
  { label: 'Who sees it', value: 'Homes like your buyers, in your markets' },
  { label: 'Complete views', value: 'About 250,000–400,000' },
  { label: 'Measured by', value: 'Sales in test vs. holdout areas' },
]

const STEPS: { icon: typeof Tv; title: string; body: string }[] = [
  {
    icon: Wallet,
    title: 'A costed plan, free',
    body: 'Tell us your website and what you spend on ads today. We send back a first test: the apps, the homes it reaches, the weeks it runs and the price.',
  },
  {
    icon: ShieldCheck,
    title: 'You approve every buy',
    body: 'Nothing is bought until you say yes. You see the apps and the cost before it runs, and every change after it starts.',
  },
  {
    icon: BarChart3,
    title: 'Measured against sales',
    body: 'We hold some areas back and compare sales where the ad ran with where it didn’t, so you see what TV added, not just how many saw it.',
  },
]

const INCLUDED = [
  'Planning: audience, markets, apps and flighting, built around your sales data',
  'Buying through our own programmatic seat, so you pay media at cost plus a stated fee',
  'Spend paced daily and moved to the apps and areas that sell',
  'A holdout test so the result is sales, not impressions',
  'A receipt for every buy and change: what, when and why',
  'No retainer, no long contract. Run the test, then decide',
]

const FAQ: { q: string; a: string }[] = [
  {
    q: 'How much does streaming TV advertising cost?',
    a: `Streaming TV ads are bought per thousand views. On smart TVs that usually runs ${CPM_RANGE} per thousand, so a ${MIN_TEST} test buys roughly 250,000 to 400,000 complete views. Our fee is shown on the plan before you approve anything.`,
  },
  {
    q: 'What is the smallest budget that works?',
    a: `A first test from ${MIN_TEST} over about four weeks, in the markets where you already sell. Smaller than that and the result is too noisy to read against sales.`,
  },
  {
    q: 'Can I advertise on Hulu, Roku or Netflix through you?',
    a: 'We buy streaming TV across the major apps and devices programmatically, and the plan lists where your ad can run before you approve it. Which apps are in it depends on your audience and budget.',
  },
  {
    q: 'Do I need a TV commercial?',
    a: 'You need a 15 or 30-second video. Many brands start with a cut of a video ad they already run on social. We’ll tell you if what you have will work.',
  },
  {
    q: 'How do I know if it worked?',
    a: 'Before launch we pick areas to hold back. After the test, we compare sales in the areas that saw the ad with the ones that didn’t, and show you the difference.',
  },
  {
    q: 'Is Halliard an agency?',
    a: 'No. Halliard is a buying desk: software that plans and buys the media, with a person on our team checking each plan. You keep control and approve every buy.',
  },
]

// The eyebrow names what the visitor searched for, matched from the ad's
// utm_term: one of the streaming apps, or local cable (Spectrum Reach,
// Effectv). The app names stay out of the ads themselves; here they only
// echo the search, and the FAQ says which apps a plan includes depends on
// the audience and budget.
const APPS: [RegExp, string][] = [
  [/hulu/, 'Hulu'],
  [/netflix/, 'Netflix'],
  [/peacock/, 'Peacock'],
  [/youtube/, 'YouTube TV'],
  [/prime|amazon/, 'Prime Video'],
  [/tubi/, 'Tubi'],
  [/pluto/, 'Pluto TV'],
  [/paramount/, 'Paramount+'],
  [/roku/, 'Roku'],
]

function eyebrowFor(params: Record<string, string>): string {
  const term = (params.utm_term || '').toLowerCase()
  if (/spectrum|effectv|comcast|cable/.test(term)) return 'Local TV, on streaming'
  if (/cost|price|how much/.test(term)) return 'What streaming TV costs'
  const app = APPS.find(([re]) => re.test(term))
  if (app) return `Advertising on ${app[1]}?`
  return 'Streaming TV advertising'
}

function TestPlanCard() {
  return (
    <div className="flex flex-col gap-2 text-left">
      {PLAN_ROWS.map(r => (
        <div key={r.label} className="flex items-baseline justify-between gap-4 rounded-lg border border-slate-200 bg-white px-3 py-2.5">
          <span className="text-[12px] font-medium uppercase tracking-wider text-slate-500">{r.label}</span>
          <span className="text-right text-[14px] font-medium text-slate-900">{r.value}</span>
        </div>
      ))}
      <div className="mt-1 flex items-center gap-2 rounded-lg border border-primary/40 bg-tint/40 px-3 py-2.5">
        <ShieldCheck className="h-4 w-4 text-primary" aria-hidden />
        <span className="text-[13px] font-medium text-slate-900">Waiting for your approval</span>
      </div>
    </div>
  )
}

export default function StreamingTvAdvertisingPage() {
  const { track, capture, utms } = useLandingAttribution('/streaming-tv-advertising')
  const toForm = (location: string) => () => track(location)

  return (
    <>
      <Head>
        <title>Streaming TV Advertising for Brands: Your First TV Test | Halliard</title>
        <meta
          name="description"
          content={`Run your first streaming TV ads without an agency. A free costed plan, tests from ${MIN_TEST}, every buy approved by you, and results measured against your sales.`}
        />
        <link key="canonical" rel="canonical" href="https://www.halliardmedia.com/streaming-tv-advertising" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.halliardmedia.com/streaming-tv-advertising" />
        <meta property="og:title" content="Streaming TV Advertising for Brands: Your First TV Test | Halliard" />
        <meta property="og:description" content="Your first streaming TV test, planned and costed free. You approve every buy; we measure it against sales." />
      </Head>
      <LandingHeader href="#plan" cta="Get a free TV plan" onClick={toForm('header')} track="brand" />
      <main>
        {/* HERO */}
        <section className="relative">
          <HeroBackdrop />
          <Container className="relative max-w-6xl pt-36 pb-20 lg:pt-44 lg:pb-28">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
              <div className="text-center lg:text-left">
                <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-tint px-4 py-1.5 text-sm font-medium text-primary">
                  <Tv className="h-4 w-4" aria-hidden />
                  {eyebrowFor(utms)}
                </p>
                <h1 className="font-display text-5xl font-medium tracking-tight text-slate-900 sm:text-6xl lg:text-5xl xl:text-6xl">
                  Your first TV ad, <Accent>measured in sales.</Accent>
                </h1>
                <p className="mx-auto mt-6 max-w-xl text-lg tracking-tight text-slate-700 lg:mx-0">
                  Halliard plans and buys streaming TV for brands that have never run it. Start with a test from {MIN_TEST},
                  approve every buy, and see what it added to sales.
                </p>
                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6 lg:justify-start">
                  <Button href="#plan" color="blue" className="px-6 py-3 text-base" onClick={toForm('hero')}>
                    Get a free TV plan
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
                  </Button>
                  <Link href="#cost" className="text-base font-semibold text-primary hover:underline">
                    What it costs &darr;
                  </Link>
                </div>
                <p className="mt-4 text-sm text-slate-600">No agency, no retainer. Media billed at cost plus a stated fee.</p>
              </div>
              <HeroVisual label="Your first TV test">
                <TestPlanCard />
              </HeroVisual>
            </div>
          </Container>
        </section>

        {/* COST */}
        <section id="cost" className="py-20 sm:py-28" style={SOFT_BAND}>
          <Container className="max-w-5xl">
            <SectionHeading
              eyebrow="What streaming TV costs"
              title={`A real TV test starts around ${MIN_TEST}.`}
              body={`Streaming TV is bought per thousand views, usually ${CPM_RANGE} on smart TVs. No upfronts, no minimum flight, and you can stop any time.`}
            />
            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                { k: CPM_RANGE, v: 'per thousand complete views on smart TVs' },
                { k: MIN_TEST, v: 'a four-week test in the markets you sell in' },
                { k: '250k–400k', v: 'complete views that budget usually buys' },
              ].map(s => (
                <div key={s.v} className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-slate-900/5">
                  <p className="font-display text-3xl text-slate-900">{s.k}</p>
                  <p className="mt-2 text-slate-600">{s.v}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-20 sm:py-24">
          <Container className="max-w-5xl">
            <SectionHeading eyebrow="How it works" title="TV without an agency or a big upfront." />
            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
              {STEPS.map(s => (
                <div key={s.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5">
                  <s.icon className="h-5 w-5 text-primary" aria-hidden />
                  <p className="mt-3 font-display text-lg text-slate-900">{s.title}</p>
                  <p className="mt-2 text-slate-600">{s.body}</p>
                </div>
              ))}
            </div>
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
          </Container>
        </section>

        {/* FORM */}
        <section id="plan" className="scroll-mt-24 py-20 sm:py-24" style={SOFT_BAND}>
          <Container className="max-w-5xl">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
              <div>
                <SectionHeading
                  eyebrow="Free TV plan"
                  title="See your first TV test before you spend a dollar."
                  body="Send your website and what you spend on ads now. Within two working days you get a costed plan: where it runs, who it reaches, what it costs, and how we'll measure it."
                />
                <p className="mt-6 text-slate-600">
                  Already running Google or Meta with us?{' '}
                  <Link href="/" className="font-semibold text-primary hover:underline">
                    TV plugs into the same account.
                  </Link>
                </p>
              </div>
              <TvPlanForm utms={utms} capture={capture} />
            </div>
          </Container>
        </section>

        {/* FAQ */}
        <section className="py-20 sm:py-24">
          <Container className="max-w-3xl">
            <SectionHeading eyebrow="Questions" title="Streaming TV advertising, answered" />
            <dl className="mt-10 divide-y divide-slate-200">
              {FAQ.map(({ q, a }) => (
                <div key={q} className="py-6">
                  <dt className="font-display text-lg text-slate-900">{q}</dt>
                  <dd className="mt-2 text-slate-700">{a}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 text-center">
              <Button href="#plan" color="blue" className="px-6 py-3 text-base" onClick={toForm('faq')}>
                Get a free TV plan
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
              </Button>
            </div>
          </Container>
        </section>
      </main>
    </>
  )
}

;(StreamingTvAdvertisingPage as any).disableNavbar = true
;(StreamingTvAdvertisingPage as any).fullWidth = true
;(StreamingTvAdvertisingPage as any).siteBg = true
