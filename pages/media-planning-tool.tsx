import Head from 'next/head'
import Link from 'next/link'
import React from 'react'
import { ArrowRight, BarChart3, CalendarRange, Check, FileSpreadsheet, Table2, Wrench } from 'lucide-react'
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
  StepRows,
  useLandingAttribution,
} from '../components/landing/kit'
import { PlanGridHero } from '../components/plan/plan-grid-hero'
import { PLAN_STEPS } from '../components/plan/steps'
import { LisaQuote } from '../components/plan/proof'
import { ChartsScene, FlowchartScene, TableScene } from '../components/plan/planner-visuals'

/**
 * The landing page for the search "media planning tool" and its variants (tools,
 * free, online, for agencies): the Google ad group "Media planning tool" lands
 * here and nowhere else.
 *
 * Quality Score follows how closely the page answers the words searched, so the
 * title, H1, first sentence and every section heading say "media planning tool".
 * It replaced /plan for these ads on Nov 30, 2026 (/plan's headline is about
 * reach, not the tool). Server-rendered, like every page here.
 */

const DOES: { title: string; body: string }[] = [
  { title: 'Drafts the plan from a brief', body: 'Paste a brief or an RFP. The media planning tool drafts audiences, strategy and channels in about six minutes.' },
  { title: 'Every channel in one table', body: 'TV, radio, streaming, social, search and out of home, each line with spend, CPM, impressions, reach and frequency.' },
  { title: 'Reach and frequency as you edit', body: 'Change a spend and reach recalculates for the line, the strategy and the whole plan, each person counted once.' },
  { title: 'A flowchart you drag', body: 'Flight the plan week by week, with live weekly dollars and reach under every week.' },
  { title: 'Exports to Excel', body: 'Hand the plan over as a workbook whose Flighting sheet matches the flowchart.' },
  { title: 'Free to start', body: 'No credit card. Try the media planning tool on a past brief or a made-up one.' },
]

const VIEWS: { icon: typeof Table2; title: string; frame: string; Scene: () => React.JSX.Element }[] = [
  { icon: Table2, title: 'The plan table', frame: 'Media planning tool · Table', Scene: TableScene },
  { icon: BarChart3, title: 'The reach curve', frame: 'Media planning tool · Charts', Scene: ChartsScene },
  { icon: CalendarRange, title: 'The flowchart', frame: 'Media planning tool · Flowchart', Scene: FlowchartScene },
]

const FAQ: { q: string; a: string }[] = [
  { q: 'Is the media planning tool free?', a: 'Yes, it is free to start, with no credit card.' },
  { q: 'Who is the media planning tool for?', a: 'Media planners at independent agencies and in-house brand teams. Agencies switch between every client in one login.' },
  { q: 'What channels can I plan?', a: 'TV, radio, streaming, social, search and out of home, in one plan.' },
  { q: 'Can I export the plan?', a: 'Yes. Export it to Excel; the Flighting sheet matches the flowchart block for block.' },
]

export default function MediaPlanningToolPage() {
  const { track, href } = useLandingAttribution('/media-planning-tool')

  return (
    <>
      <Head>
        <title>Media Planning Tool: Free to Start, Plan From One Brief | Halliard</title>
        <meta
          name="description"
          content="A media planning tool that drafts the plan from your brief, models reach and frequency as you edit, flights it week by week and exports to Excel. Free to start."
        />
        <link key="canonical" rel="canonical" href="https://www.halliardmedia.com/media-planning-tool" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.halliardmedia.com/media-planning-tool" />
        <meta property="og:title" content="Media Planning Tool: Free to Start, Plan From One Brief | Halliard" />
        <meta property="og:description" content="Paste a brief; the media planning tool drafts the plan in minutes, with reach and frequency modelled." />
      </Head>
      <LandingHeader href={href} cta="Try the tool free" onClick={() => track('header')} />
      <main>
        {/* HERO */}
        <section className="relative">
          <HeroBackdrop />
          <Container className="relative max-w-6xl pt-32 pb-20 lg:pt-40 lg:pb-28">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.25fr)] gap-12 items-center">
              <div className="text-center lg:text-left">
                <p className="inline-flex items-center gap-2 rounded-full bg-tint px-4 py-1.5 text-sm font-medium text-primary mb-6">
                  <Wrench className="h-4 w-4" aria-hidden />
                  Free media planning tool
                </p>
                <h1 className="font-display text-5xl font-medium tracking-tight text-slate-900 sm:text-6xl">
                  The media planning tool that drafts <Accent>your plan.</Accent>
                </h1>
                <p className="mx-auto lg:mx-0 mt-6 max-w-xl text-lg tracking-tight text-slate-700">
                  Halliard is a media planning tool for agency and in-house planners. Paste a brief and it drafts the
                  plan in about six minutes, with reach and frequency modelled for every line. Edit it, flight it and
                  export it to Excel.
                </p>
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6">
                  <Button href={href} color="blue" className="px-6 py-3 text-base" onClick={() => track('hero')}>
                    Try the tool free
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
                  </Button>
                  <Link href="/sample" className="text-base font-semibold text-primary hover:underline">
                    See a sample plan &rarr;
                  </Link>
                </div>
                <p className="mt-4 text-sm text-slate-600">Free. No credit card.</p>
              </div>
              <HeroVisual label="Media planning tool · Draft, edit any line">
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

        {/* WHAT THE TOOL DOES */}
        <section className="py-20 sm:py-28" style={SOFT_BAND}>
          <Container className="max-w-5xl">
            <SectionHeading
              eyebrow="What the media planning tool does"
              title="Everything a media plan needs, in one tool."
            />
            <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
              {DOES.map(({ title, body }) => (
                <li key={title} className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-900/5">
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-tint text-primary">
                    <Check className="h-4 w-4" aria-hidden />
                  </span>
                  <div>
                    <p className="font-display text-lg text-slate-900">{title}</p>
                    <p className="mt-1 text-slate-600">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* INSIDE THE TOOL */}
        <section className="py-20 sm:py-28">
          <Container className="max-w-6xl">
            <SectionHeading eyebrow="Inside the media planning tool" title="A table, a reach curve and a flowchart." />
            <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-3">
              {VIEWS.map(({ icon: Icon, title, frame, Scene }) => (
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
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-20 sm:py-28" style={SOFT_BAND}>
          <Container className="max-w-6xl">
            <SectionHeading
              eyebrow="How the media planning tool works"
              title="From brief to plan in minutes"
              body="Three steps. Anything the tool drafts, you can change."
            />
            <StepRows steps={PLAN_STEPS} />
          </Container>
        </section>

        {/* FAQ */}
        <section className="py-20 sm:py-24">
          <Container className="max-w-3xl">
            <SectionHeading eyebrow="Questions" title="About the media planning tool" />
            <dl className="mt-10 divide-y divide-slate-200">
              {FAQ.map(({ q, a }) => (
                <div key={q} className="py-6">
                  <dt className="font-display text-lg text-slate-900">{q}</dt>
                  <dd className="mt-2 text-slate-700">{a}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 flex items-center gap-2 text-sm text-slate-600">
              <FileSpreadsheet className="h-4 w-4 text-primary" aria-hidden />
              Prefer a spreadsheet?{' '}
              <Link href="/media-planning-templates" className="font-semibold text-primary hover:underline">
                Get free media plan templates
              </Link>
            </p>
          </Container>
        </section>

        <ClosingCta
          title="Try the media planning tool free."
          subtitle="Your first plan in about six minutes."
          cta="Try the tool free"
          href={href}
          onClick={() => track('closing')}
          note="Free to start. No credit card."
        />
      </main>
    </>
  )
}

;(MediaPlanningToolPage as any).disableNavbar = true
;(MediaPlanningToolPage as any).fullWidth = true
;(MediaPlanningToolPage as any).siteBg = true
