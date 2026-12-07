import Head from 'next/head'
import Link from 'next/link'
import React from 'react'
import {
  ArrowRight,
  BarChart3,
  Building2,
  CalendarRange,
  Check,
  Layers,
  ScrollText,
  ShieldCheck,
  Table2,
} from 'lucide-react'
import { Container } from '../components/mmm/Container'
import { Button } from '../components/mmm/Button'
import {
  Accent,
  ClosingCta,
  Frame,
  HeroBackdrop,
  HeroVisual,
  LandingHeader,
  SOFT_BAND,
  SectionHeading,
  useLandingAttribution,
} from '../components/landing/kit'
import { PlanGridHero } from '../components/plan/plan-grid-hero'
import { BuysOnBanner, LisaQuote } from '../components/plan/proof'
import { ChartsScene, FlowchartScene, TableScene } from '../components/plan/planner-visuals'

/**
 * The landing page for the search "media planning software" and its variants
 * (platform, software for agencies). In 2024 that keyword reached a Quality
 * Score of 7, the account's best, on a page that led with the words searched;
 * this page does the same and answers what a buyer of planning software checks
 * for, item by item.
 *
 * Server-rendered, like every page here, so Google's landing-page check reads it.
 */

// What a planner comparing media planning software checks for, each with what
// Halliard has. Only what the planner does today.
const CHECKLIST: { need: string; has: string }[] = [
  { need: 'Plans every channel in one place', has: 'TV, radio, streaming, social, search and out of home in one table.' },
  { need: 'Models reach and frequency', has: 'For every line, and for the whole plan with each person counted once.' },
  { need: 'Flighting and a flowchart', has: 'Drag blocks week by week; reach updates under every week.' },
  { need: 'Exports the client can open', has: 'An Excel workbook whose Flighting sheet matches the flowchart.' },
  { need: 'Works across many clients', has: 'Agencies switch between every client in one login.' },
  { need: 'Fast to start', has: 'Paste a brief; a draft plan is ready in about six minutes. Free to start.' },
]

const VIEWS: { icon: typeof Table2; title: string; body: string; frame: string; Scene: () => React.JSX.Element }[] = [
  {
    icon: Table2,
    title: 'One grid for the whole plan',
    body: 'Each strategy, channel and property in one table with spend, CPM, impressions, reach and frequency. Change a spend and reach recalculates.',
    frame: 'Plan · Table',
    Scene: TableScene,
  },
  {
    icon: BarChart3,
    title: 'Charts that defend the budget',
    body: 'The reach curve shows where more spend stops buying reach, with audience overlap between channels.',
    frame: 'Plan · Charts',
    Scene: ChartsScene,
  },
  {
    icon: CalendarRange,
    title: 'A flowchart you drag',
    body: 'Move, resize and split blocks week by week, with live weekly dollars and reach under each channel.',
    frame: 'Plan · Flowchart',
    Scene: FlowchartScene,
  },
]

export default function MediaPlanningSoftwarePage() {
  const { track, href } = useLandingAttribution('/media-planning-software')

  return (
    <>
      <Head>
        <title>Media Planning Software for Agencies, Free to Start | Halliard</title>
        <meta
          name="description"
          content="Media planning software that plans every channel in one table, models reach and frequency as you edit, flights it week by week and exports to Excel. Free to start."
        />
        <link key="canonical" rel="canonical" href="https://www.halliardmedia.com/media-planning-software" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.halliardmedia.com/media-planning-software" />
        <meta property="og:title" content="Media Planning Software for Agencies, Free to Start | Halliard" />
        <meta
          property="og:description"
          content="Plan every channel in one table, with reach and frequency modelled as you edit. Free to start."
        />
      </Head>
      <LandingHeader href={href} cta="Try the software free" onClick={() => track('header')} />
      <main>
        {/* HERO */}
        <section className="relative">
          <HeroBackdrop />
          <Container className="relative max-w-6xl pt-32 pb-20 lg:pt-40 lg:pb-28">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.25fr)] gap-12 items-center">
              <div className="text-center lg:text-left">
                <p className="inline-flex items-center gap-2 rounded-full bg-tint px-4 py-1.5 text-sm font-medium text-primary mb-6">
                  <Layers className="h-4 w-4" aria-hidden />
                  Media planning software
                </p>
                <h1 className="font-display text-5xl font-medium tracking-tight text-slate-900 sm:text-6xl">
                  Media planning software that models reach <Accent>as you plan.</Accent>
                </h1>
                <p className="mx-auto lg:mx-0 mt-6 max-w-xl text-lg tracking-tight text-slate-700">
                  Halliard is media planning software for agency and in-house planners. Plan every channel in one table,
                  see reach and frequency for every line as you edit, flight it week by week and export it to Excel.
                </p>
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6">
                  <Button href={href} color="blue" className="px-6 py-3 text-base" onClick={() => track('hero')}>
                    Try the software free
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
                  </Button>
                  <Link href="/sample" className="text-base font-semibold text-primary hover:underline">
                    See a sample plan &rarr;
                  </Link>
                </div>
                <p className="mt-4 text-sm text-slate-600">Free to start. No credit card.</p>
              </div>
              <HeroVisual label="Media planning software · Plan table">
                <PlanGridHero />
              </HeroVisual>
            </div>
          </Container>
        </section>

        {/* SOCIAL PROOF */}
        <section className="pb-12 sm:pb-16">
          <Container className="">
            <div className="mx-auto max-w-3xl">
              <LisaQuote />
            </div>
          </Container>
        </section>

        {/* WHAT TO LOOK FOR */}
        <section className="py-20 sm:py-28" style={SOFT_BAND}>
          <Container className="max-w-5xl">
            <SectionHeading
              eyebrow="Choosing media planning software"
              title="What to look for, and what Halliard has."
              body="The checks planners run when they compare media planning software."
            />
            <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
              {CHECKLIST.map(({ need, has }) => (
                <li key={need} className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-900/5">
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-tint text-primary">
                    <Check className="h-4 w-4" aria-hidden />
                  </span>
                  <div>
                    <p className="font-display text-lg text-slate-900">{need}</p>
                    <p className="mt-1 text-slate-600">{has}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* INSIDE THE SOFTWARE */}
        <section className="py-20 sm:py-28">
          <Container className="max-w-6xl">
            <SectionHeading
              eyebrow="Inside the software"
              title="The views planners use every day."
              body="A table to edit, charts to defend the budget and a flowchart to flight it."
            />
            <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-3">
              {VIEWS.map(({ icon: Icon, title, body, frame, Scene }) => (
                <div key={title} className="min-w-0">
                  <Frame label={frame}>
                    <Scene />
                  </Frame>
                  <div className="mt-5 flex items-center gap-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-tint text-primary">
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    <h3 className="font-display text-lg text-slate-900">{title}</h3>
                  </div>
                  <p className="mt-2 text-slate-600">{body}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* TRUST */}
        <section className="py-16 sm:py-20" style={SOFT_BAND}>
          <Container className="max-w-5xl">
            <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                { icon: ShieldCheck, title: 'Nothing buys without you', body: 'Planning is yours. If Halliard buys a plan, a person approves every line first.' },
                { icon: ScrollText, title: 'Every action on the record', body: 'What was planned, bought and why, kept for you and your client.' },
                { icon: Building2, title: 'Built for agencies and brands', body: 'One login for every client, or every plan for your own brand.' },
              ].map(({ icon: Icon, title, body }) => (
                <li key={title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5">
                  <Icon className="h-5 w-5 text-primary" aria-hidden />
                  <p className="mt-3 font-display text-lg text-slate-900">{title}</p>
                  <p className="mt-2 text-slate-600">{body}</p>
                </li>
              ))}
            </ul>
            <div className="mt-12">
              <BuysOnBanner />
            </div>
          </Container>
        </section>

        <ClosingCta
          title="Try the media planning software free."
          subtitle="Your first plan in about six minutes."
          cta="Try the software free"
          href={href}
          onClick={() => track('closing')}
          note="Free to start. No credit card."
        />
      </main>
    </>
  )
}

;(MediaPlanningSoftwarePage as any).disableNavbar = true
;(MediaPlanningSoftwarePage as any).fullWidth = true
;(MediaPlanningSoftwarePage as any).siteBg = true
