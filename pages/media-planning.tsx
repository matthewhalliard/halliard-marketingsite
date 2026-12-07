import Head from 'next/head'
import Link from 'next/link'
import React from 'react'
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CalendarRange,
  CircleDollarSign,
  FileSpreadsheet,
  type LucideIcon,
  Radio,
  Target,
  Users,
} from 'lucide-react'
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
  StepRows,
  useLandingAttribution,
} from '../components/landing/kit'
import { PlanGridHero } from '../components/plan/plan-grid-hero'
import { PLAN_STEPS } from '../components/plan/steps'
import { LisaQuote } from '../components/plan/proof'

/**
 * The landing page for the search "media planning" and its close variants.
 *
 * Google scores an ad's landing page on how well it answers the search. Those
 * searching "media planning" are often still learning what it involves, so the
 * page says what media planning is and walks its stages, each with what
 * Halliard does for it, before asking for a sign-up. /plan answers "media
 * planning tool" and keeps that ad group; this page is for the broader search,
 * which scored a below-average landing page on /plan (Quality Score 3, Nov 2026)
 * and an average one on the 2024 "Hyper-fast Media Planning" homepage (5).
 *
 * Rendered on the server like every page here: Google's landing-page check reads
 * the HTML it is sent, and a page drawn only in the browser reads as empty.
 */

// The stages of a media plan, in the order a planner works them. Each names
// the job, then what Halliard does about it. Kept to the stages the planner
// actually covers today.
const STAGES: { icon: LucideIcon; stage: string; what: string; halliard: string }[] = [
  {
    icon: Users,
    stage: 'Audience',
    what: 'Who the campaign has to reach, and where they are.',
    halliard: 'Halliard reads the brief and drafts the audiences, sized for the markets you name.',
  },
  {
    icon: Target,
    stage: 'Strategy',
    what: 'What each part of the plan is for: awareness, consideration, sales.',
    halliard: 'Each strategy gets its own goal, audience and channels, and you can edit every one.',
  },
  {
    icon: Radio,
    stage: 'Channels',
    what: 'Which media carry it: TV, radio, streaming, social, search, out of home.',
    halliard: 'Channels and properties are picked per strategy, with CPMs to start from.',
  },
  {
    icon: CircleDollarSign,
    stage: 'Budget',
    what: 'How the money splits across strategies and channels.',
    halliard: 'Change any line’s spend in one table; the totals and reach update with it.',
  },
  {
    icon: BarChart3,
    stage: 'Reach and frequency',
    what: 'How many people the plan reaches, and how often.',
    halliard: 'Reach and frequency are modelled for every line, and for the whole plan with each person counted once.',
  },
  {
    icon: CalendarRange,
    stage: 'Flighting',
    what: 'When each part runs, week by week.',
    halliard: 'A flowchart you drag to flight the plan, with reach under every week.',
  },
]

const FAQ: { q: string; a: string }[] = [
  {
    q: 'What is media planning?',
    a: 'Media planning is deciding where, when and how often an advertiser’s message runs, and how the budget is split to do it. A media plan sets the audience, the channels, the spend on each and the weeks it runs, and estimates the reach and frequency that buys.',
  },
  {
    q: 'What is the difference between media planning and media buying?',
    a: 'Planning decides what to run; buying places it with the media owners and keeps it pacing. Halliard does the planning, and can buy an approved plan too if you want it to. The plan is yours either way.',
  },
  {
    q: 'Who is Halliard for?',
    a: 'Media planners at independent agencies and brands’ own in-house teams. Agencies switch between every client in one login.',
  },
  {
    q: 'How much does it cost?',
    a: 'Planning is free to start, with no credit card. Try it on a past brief or a made-up one.',
  },
]

export default function MediaPlanningPage() {
  const { track, href } = useLandingAttribution('/media-planning')

  return (
    <>
      <Head>
        <title>Media Planning: From Brief to Media Plan in Minutes | Halliard</title>
        <meta
          name="description"
          content="Media planning without the spreadsheets. Paste a brief and Halliard drafts the audiences, channels, budget and flighting, with reach and frequency modelled for every line. Free to start."
        />
        <link key="canonical" rel="canonical" href="https://www.halliardmedia.com/media-planning" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.halliardmedia.com/media-planning" />
        <meta property="og:title" content="Media Planning: From Brief to Media Plan in Minutes | Halliard" />
        <meta
          property="og:description"
          content="Audiences, channels, budget, reach and flighting: the whole media plan, drafted from your brief and yours to edit."
        />
      </Head>
      <LandingHeader href={href} cta="Start planning free" onClick={() => track('header')} />
      <main>
        {/* HERO */}
        <section className="relative">
          <HeroBackdrop />
          <Container className="relative max-w-6xl pt-32 pb-20 lg:pt-40 lg:pb-28">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.25fr)] gap-12 items-center">
              <div className="text-center lg:text-left">
                <p className="inline-flex items-center gap-2 rounded-full bg-tint px-4 py-1.5 text-sm font-medium text-primary mb-6">
                  <BarChart3 className="h-4 w-4" aria-hidden />
                  Media planning for agencies and brands
                </p>
                <h1 className="font-display text-5xl font-medium tracking-tight text-slate-900 sm:text-6xl">
                  Media planning, from brief to plan <Accent>in minutes.</Accent>
                </h1>
                <p className="mx-auto lg:mx-0 mt-6 max-w-xl text-lg tracking-tight text-slate-700">
                  Media planning decides who to reach, on which media, with how much budget and in which weeks. Paste a
                  brief and Halliard drafts every part of the media plan, with reach and frequency modelled for each line.
                  Then edit it the way you already work.
                </p>
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6">
                  <Button href={href} color="blue" className="px-6 py-3 text-base" onClick={() => track('hero')}>
                    Start planning free
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
                  </Button>
                  <Link href="/sample" className="text-base font-semibold text-primary hover:underline">
                    See a sample media plan &rarr;
                  </Link>
                </div>
                <p className="mt-4 text-sm text-slate-600">Free. No credit card. Try it on a past brief or a made-up one.</p>
              </div>
              <HeroVisual label="Media plan · Draft, edit any line">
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

        {/* WHAT MEDIA PLANNING INVOLVES */}
        <section className="py-20 sm:py-28" style={SOFT_BAND}>
          <Container className="max-w-6xl">
            <SectionHeading
              eyebrow="The media planning process"
              title="Six parts of a media plan, drafted for you."
              body="Every media plan answers the same questions. Here is each one, and what Halliard does about it."
            />
            <ol className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {STAGES.map(({ icon: Icon, stage, what, halliard }, i) => (
                <li key={stage} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-tint text-primary">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <h3 className="font-display text-lg text-slate-900">
                      {i + 1}. {stage}
                    </h3>
                  </div>
                  <p className="mt-4 text-slate-600">{what}</p>
                  <p className="mt-3 flex items-start gap-2 text-slate-900">
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
                    <span>{halliard}</span>
                  </p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-20 sm:py-28">
          <Container className="max-w-6xl">
            <SectionHeading
              eyebrow="How it works"
              title="From brief to media plan in minutes"
              body="Three steps. Anything Halliard drafts, you can change."
            />
            <StepRows steps={PLAN_STEPS} />
          </Container>
        </section>

        {/* LEARN MORE */}
        <section className="py-16 sm:py-20" style={SOFT_BAND}>
          <Container className="max-w-5xl">
            <SectionHeading eyebrow="Learn media planning" title="Planning your first media plan?" />
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              <Link
                href="/guide/media-planning-guide"
                className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5 hover:ring-primary/40"
              >
                <BookOpen className="h-6 w-6 text-primary" aria-hidden />
                <p className="mt-4 font-display text-lg text-slate-900">The media planning guide</p>
                <p className="mt-2 text-slate-600">How a media plan comes together, step by step.</p>
                <p className="mt-4 text-sm font-semibold text-primary group-hover:underline">Read the guide &rarr;</p>
              </Link>
              <Link
                href="/media-planning-templates"
                className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5 hover:ring-primary/40"
              >
                <FileSpreadsheet className="h-6 w-6 text-primary" aria-hidden />
                <p className="mt-4 font-display text-lg text-slate-900">Media plan templates</p>
                <p className="mt-2 text-slate-600">Free templates to start a media plan in a spreadsheet.</p>
                <p className="mt-4 text-sm font-semibold text-primary group-hover:underline">Get the templates &rarr;</p>
              </Link>
            </div>
          </Container>
        </section>

        {/* FAQ */}
        <section className="py-20 sm:py-24">
          <Container className="max-w-3xl">
            <SectionHeading eyebrow="Questions" title="Media planning, answered" />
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
          title="Your next media plan, drafted in minutes."
          subtitle="Edit it, flight it, export it. You make the calls."
          cta="Start planning free"
          href={href}
          onClick={() => track('closing')}
        />
      </main>
    </>
  )
}

;(MediaPlanningPage as any).disableNavbar = true
;(MediaPlanningPage as any).fullWidth = true
;(MediaPlanningPage as any).siteBg = true
