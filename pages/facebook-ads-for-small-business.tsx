import Head from 'next/head'
import React from 'react'
import { ArrowRight, BadgeDollarSign, CalendarCheck, Check, Link2, ReceiptText, ShieldCheck } from 'lucide-react'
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
  type Step,
} from '../components/landing/kit'
import { ConnectScene, PlanScene, PlatformLogo, ReceiptsScene } from '../components/brand/scenes'

/**
 * The landing page for small businesses searching for help with Facebook and
 * Instagram ads ("facebook ads for small business", "instagram ads for small
 * business", "meta ads management"): the Google ad group of the same name lands
 * here. It says the words searched in the title, H1 and first sentence, and
 * leads with Meta; the free audit reads Google Ads only, so the call to action
 * is a plan, not an audit. Claims match the homepage's.
 */

const STEPS: Step[] = [
  {
    icon: Link2,
    label: 'Connect',
    title: 'Connect Facebook and Instagram, or use ours.',
    body: 'Sign in to Meta so we can read your ad account. Nothing changes until you approve a plan. No ad account yet? We can run your Facebook and Instagram ads in ours.',
    points: [{ icon: ShieldCheck, text: 'Read-only until you approve' }],
    frame: 'Connect',
    Scene: ConnectScene,
  },
  {
    icon: CalendarCheck,
    label: 'Approve a plan',
    title: 'Tell us the goal. Approve the plan.',
    body: 'Give us your goal and monthly budget. We draft the Facebook and Instagram ads plan, and you approve it, and the month’s fee, in one step.',
    points: [{ icon: BadgeDollarSign, text: 'Your ad budget goes to Meta at cost' }],
    frame: 'Plan',
    Scene: PlanScene,
  },
  {
    icon: ReceiptText,
    label: 'We run it',
    title: 'We run your ads and show our work.',
    body: 'We launch the ads and keep them on pace. Anything that matters waits for your approval, and every change has a receipt.',
    points: [{ icon: ReceiptText, text: 'A receipt for every change' }],
    frame: 'Receipts',
    Scene: ReceiptsScene,
  },
]

const WHY = [
  'Facebook and Instagram ads run for you, not another tool to learn',
  'One flat monthly fee from $149, never a percentage of your ad spend',
  'You approve the plan before anything runs',
  'Google Search ads too, in the same plan, if you want them',
  'A person on our team checks each plan before it goes live',
  'Monthly, cancel any time, and the ad accounts stay yours',
]

const FAQ: { q: string; a: string }[] = [
  {
    q: 'How much do Facebook ads cost for a small business?',
    a: 'You set the ad budget, and Meta bills it at cost. Running the ads with Halliard is a flat monthly fee: $149 up to $2,000 a month of ad budget, $399 up to $10,000, $999 up to $30,000.',
  },
  {
    q: 'Do you run Instagram ads too?',
    a: 'Yes. Facebook and Instagram ads run from the same Meta account, so one plan covers both.',
  },
  { q: 'Do I need my own Facebook ad account?', a: 'No. Connect yours if you have one. If not, we can run your ads in ours.' },
  { q: 'Can I stop any time?', a: 'Yes. Plans are monthly, with no contract.' },
]

export default function FacebookAdsForSmallBusinessPage() {
  const { track, href } = useLandingAttribution('/facebook-ads-for-small-business')

  return (
    <>
      <Head>
        <title>Facebook and Instagram Ads for Small Business, Run for You | Halliard</title>
        <meta
          name="description"
          content="Facebook and Instagram ads for small business, planned and run for you for a flat fee from $149 a month. You approve the plan; every change has a receipt."
        />
        <link key="canonical" rel="canonical" href="https://www.halliardmedia.com/facebook-ads-for-small-business" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.halliardmedia.com/facebook-ads-for-small-business" />
        <meta property="og:title" content="Facebook and Instagram Ads for Small Business, Run for You | Halliard" />
        <meta property="og:description" content="Your Facebook and Instagram ads, run for you for a flat monthly fee." />
      </Head>
      <LandingHeader href={href} cta="Get started" onClick={() => track('header')} />
      <main>
        {/* HERO */}
        <section className="relative">
          <HeroBackdrop />
          <Container className="relative max-w-6xl pt-36 pb-20 lg:pt-44 lg:pb-28">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
              <div className="text-center lg:text-left">
                <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-tint px-4 py-1.5 text-sm font-medium text-primary">
                  <PlatformLogo name="facebook" size={16} />
                  <PlatformLogo name="instagram" size={16} />
                  Facebook and Instagram ads
                </p>
                <h1 className="font-display text-5xl font-medium tracking-tight text-slate-900 sm:text-6xl">
                  Facebook and Instagram ads for small business, <Accent>run for you.</Accent>
                </h1>
                <p className="mx-auto mt-6 max-w-xl text-lg tracking-tight text-slate-700 lg:mx-0">
                  Halliard runs Facebook and Instagram ads for small businesses for a flat monthly fee from $149. Tell us the goal
                  and budget, approve the plan, and we run it, with a receipt for every change.
                </p>
                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6 lg:justify-start">
                  <Button href={href} color="blue" className="px-6 py-3 text-base" onClick={() => track('hero')}>
                    Get your Facebook ads plan
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
                  </Button>
                </div>
                <p className="mt-4 text-sm text-slate-600">No card to start. Monthly, cancel any time.</p>
              </div>
              <HeroVisual label="Your plan · example">
                <PlanScene />
              </HeroVisual>
            </div>
          </Container>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-20 sm:py-28" style={SOFT_BAND}>
          <Container className="max-w-6xl">
            <SectionHeading
              eyebrow="How it works"
              title="Facebook and Instagram ads, run for you, with you in charge."
            />
            <StepRows steps={STEPS} />
          </Container>
        </section>

        {/* WHY */}
        <section className="py-20 sm:py-24">
          <Container className="max-w-5xl">
            <SectionHeading eyebrow="Why small businesses choose Halliard" title="Your Facebook ads, handled." />
            <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
              {WHY.map(item => (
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

        {/* FAQ */}
        <section className="py-20 sm:py-24" style={SOFT_BAND}>
          <Container className="max-w-3xl">
            <SectionHeading eyebrow="Questions" title="Facebook ads for small business, answered" />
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
          title="Your Facebook and Instagram ads, run for you."
          subtitle="One flat fee. You approve every plan."
          cta="Get started"
          href={href}
          onClick={() => track('closing')}
          note="No card to start. Monthly, cancel any time."
        />
      </main>
    </>
  )
}

;(FacebookAdsForSmallBusinessPage as any).disableNavbar = true
;(FacebookAdsForSmallBusinessPage as any).fullWidth = true
;(FacebookAdsForSmallBusinessPage as any).siteBg = true
