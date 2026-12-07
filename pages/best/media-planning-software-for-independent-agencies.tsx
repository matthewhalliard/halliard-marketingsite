import Head from 'next/head'
import React from 'react'
import { ArrowRight, ListChecks } from 'lucide-react'
import { Container } from '../../components/mmm/Container'
import { Button } from '../../components/mmm/Button'
import { PixelViewContent } from '@/components/PixelViewContent'
import { Accent, ClosingCta, HeroBackdrop, LandingHeader, SOFT_BAND, SectionHeading, useLandingAttribution } from '../../components/landing/kit'
import { Faq } from '../../components/measurement/kit'

/**
 * A "best X for Y" roundup. Same rule as the compare pages: everything said
 * about another product comes from that company's own site, listed under the
 * tool with the date it was read, and where its site says nothing the page
 * says so. We make one of these tools, and the page says that up front.
 */

const PATH = '/best/media-planning-software-for-independent-agencies'
const URL = `https://www.halliardmedia.com${PATH}`
const TITLE = 'Best Media Planning Software for Independent Agencies (2026)'
const DESCRIPTION =
  'Six media planning tools compared for independent agencies: what each does, who it is built for, what it costs, and where it falls short. Sourced from each vendor.'

interface Tool {
  id: string
  name: string
  bestFor: string
  /** Quick-picks columns. A few words each. */
  starts: string
  reach: string
  buys: string
  summary: string
  strengths: string[]
  watchOut: string[]
  compare?: string
  sources: { label: string; href: string }[]
  checked: string
  ours?: boolean
}

const TOOLS: Tool[] = [
  {
    id: 'halliard',
    name: 'Halliard',
    bestFor: 'Drafting the plan from a brief, with reach modelled',
    starts: 'Free',
    reach: 'Yes, whole plan',
    buys: 'Optional, Meta and PubMatic',
    summary:
      'We make Halliard, so read this entry with that in mind. You paste a brief or RFP and Halliard drafts the plan: audiences sized to the ZIP, each budget checked against its job, and reach and frequency modelled for every strategy. You can buy the plan yourself, or hand it to Halliard to buy.',
    strengths: [
      'Writes the first draft of the plan, not just a place to type it.',
      'Reach and frequency modelled across the whole plan.',
      'Free for a team planning on its own; $13,000 a year for a whole agency.',
    ],
    watchOut: [
      'No insertion orders, trafficking or vendor bill reconciliation.',
      'Buys only on Meta and PubMatic.',
      'Plans export to Excel; no built-in flowchart.',
    ],
    sources: [{ label: 'Halliard pricing', href: 'https://www.halliardmedia.com/pricing' }],
    checked: 'December 6, 2026',
    ours: true,
  },
  {
    id: 'bionic',
    name: 'Bionic',
    bestFor: 'Running the paperwork from RFP to bill',
    starts: '$199 a user a month',
    reach: 'KPI forecasting',
    buys: 'No, you place buys',
    summary:
      'Bionic runs the operations of a media buy: RFPs, insertion orders, ad server trafficking, pacing and vendor bill reconciliation, with flowcharts and client dashboards. It covers digital, TV, radio, print and outdoor.',
    strengths: [
      'RFPs, insertion orders and bill reconciliation in one tool.',
      'Flowcharts and client dashboards built in.',
      'Published pricing.',
    ],
    watchOut: [
      'Five-user minimum, so $995 a month to start.',
      'No free trial; it offers a refund if you cancel instead.',
      'You build the plan yourself.',
    ],
    compare: '/compare/bionic',
    sources: [
      { label: 'Bionic media planning software', href: 'https://www.bionic-ads.com/planner/' },
      { label: 'Bionic pricing', href: 'https://www.bionic-ads.com/planner/pricing/' },
    ],
    checked: 'November 16, 2026',
  },
  {
    id: 'camphouse',
    name: 'Camphouse (formerly Mediatool)',
    bestFor: 'One home for plans and budgets on big media teams',
    starts: 'Contact sales',
    reach: 'Forecasting on Enterprise',
    buys: 'Pushes plans to your ad accounts',
    summary:
      'Camphouse, which used to be Mediatool, gives a media team one place for plans, approvals and budgets, sets planned spend against actual spend, and pushes approved plans to Google Ads, Meta, LinkedIn, TikTok and Amazon Ads.',
    strengths: [
      'Approval workflows across teams and markets.',
      'Planned spend against actual spend across ad accounts.',
      'Connects to the major ad platforms.',
    ],
    watchOut: [
      'Built for teams managing $10 million to $500 million or more in media.',
      'No published prices on any of its plans.',
      'Setup takes a few weeks for most teams.',
    ],
    compare: '/compare/camphouse',
    sources: [
      { label: 'Camphouse', href: 'https://camphouse.io/' },
      { label: 'Camphouse pricing', href: 'https://camphouse.io/pricing' },
    ],
    checked: 'November 16, 2026',
  },
  {
    id: 'guideline-mediatools',
    name: 'Guideline MediaTools',
    bestFor: 'Approvals and spend control across markets',
    starts: 'Not published',
    reach: 'Not stated',
    buys: 'Authorizes spend only',
    summary:
      'Guideline MediaTools takes a plan from brief through approval, authority to spend, actuals and reporting. Guideline says it is for planning and operations teams at agencies, holding companies and brands, across markets and agencies.',
    strengths: [
      'Every approval timestamped and stored.',
      'Actuals reconciled against approved spend.',
      'Daily pacing from more than 30 platforms.',
    ],
    watchOut: [
      'No published price; you talk to a Guideline expert.',
      'Reach and frequency modelling is not mentioned on its site.',
      'Its site points to global, multi-market teams.',
    ],
    compare: '/compare/guideline-mediatools',
    sources: [
      { label: 'Guideline MediaTools', href: 'https://www.guideline.ai/mpm-suite/media-tools' },
      { label: 'Guideline media plan management', href: 'https://www.guideline.ai/planning/media-plan-management' },
    ],
    checked: 'December 6, 2026',
  },
  {
    id: 'basis',
    name: 'Basis',
    bestFor: 'Planning and buying programmatic, search and social in one place',
    starts: 'Not published',
    reach: 'Not stated',
    buys: 'Yes, its own DSP and platform APIs',
    summary:
      'Basis combines planning with buying: its Compass assistant turns briefs into campaign strategies, and buys run through the Basis DSP and direct integrations with search, social and site-direct platforms. It also automates billing and pushes actuals into finance systems.',
    strengths: [
      'Plans from a brief with its Compass assistant.',
      'Buys programmatic, CTV, audio, DOOH, search and social.',
      'Billing automation and unified reporting.',
    ],
    watchOut: [
      'Basis says it serves mid-to-large agencies and major brands.',
      'No published price; contact Basis.',
      'Reach and frequency modelling is not mentioned on its site.',
    ],
    sources: [{ label: 'Basis platform', href: 'https://basis.com/technology/platform' }],
    checked: 'December 6, 2026',
  },
  {
    id: 'mediaocean',
    name: 'Mediaocean Prisma',
    bestFor: 'Buying and finance at holding-company scale',
    starts: 'Not published',
    reach: 'TV forecasting',
    buys: 'Yes, orders through its workflows',
    summary:
      'Mediaocean Prisma automates media buying and finance: proposals and negotiation with sellers, orders, trafficking, planned against actual spend, and reporting, across broadcast, cable, radio, print, digital and programmatic.',
    strengths: [
      'Covers traditional media as well as digital.',
      'Orders, trafficking and invoice reconciliation at scale.',
      'TV forecasting with machine learning.',
    ],
    watchOut: [
      'Mediaocean says the largest brands and agencies use it.',
      'No published price; you schedule a demo.',
      'Reach and frequency modelling is not mentioned on its site.',
    ],
    compare: '/compare/mediaocean',
    sources: [
      { label: 'Mediaocean Prisma', href: 'https://www.mediaocean.com/prisma' },
      { label: 'Mediaocean platform', href: 'https://www.mediaocean.com/platform' },
    ],
    checked: 'December 6, 2026',
  },
]

const CHOOSE: { title: string; body: string }[] = [
  {
    title: 'The slow part is writing the plan',
    body: 'If your planners spend their week turning briefs into plans and defending the numbers, start with a tool that drafts the plan and models reach. Halliard does that, and it is free to try.',
  },
  {
    title: 'The slow part is the paperwork',
    body: 'If plans are fine but RFPs, insertion orders and vendor bills eat the week, look at Bionic. It publishes its prices, which most tools here do not.',
  },
  {
    title: 'You need control across many markets',
    body: 'If several markets or agencies touch one budget and you need every approval and dollar on record, look at Guideline MediaTools or Camphouse.',
  },
  {
    title: 'You buy at scale, traditional media included',
    body: 'If you buy broadcast, radio and print alongside digital and need orders and invoices reconciled, Mediaocean Prisma and Basis are built for that size of operation.',
  },
]

const FAQ = [
  {
    q: 'What is the best media planning software for a small independent agency?',
    a: 'It depends on what slows you down. For writing plans and modelling reach, Halliard is free to start. For RFPs, insertion orders and billing, Bionic has published pricing from $199 a user a month with a five-user minimum. Most other tools in this list are built for larger teams and do not publish prices.',
  },
  {
    q: 'Which media planning tools publish their prices?',
    a: 'Of the six here, Halliard and Bionic publish prices. Camphouse, Guideline MediaTools, Basis and Mediaocean ask you to contact sales or book a demo.',
  },
  {
    q: 'Which tools model reach and frequency?',
    a: 'Halliard models reach and frequency for the whole plan. Camphouse lists forecasting on its Enterprise plan, Bionic lists KPI forecasting, and Mediaocean mentions TV forecasting. Guideline MediaTools and Basis do not mention reach and frequency modelling on their sites.',
  },
  {
    q: 'Can media planning software also buy the media?',
    a: 'Some can. Basis buys through its own DSP and platform integrations, Mediaocean Prisma handles orders, Camphouse pushes approved plans to your ad accounts, and Halliard can buy on Meta and PubMatic if you hand it the plan.',
  },
  {
    q: 'Is this list biased toward Halliard?',
    a: 'We make Halliard, so take that into account. Every claim about another tool comes from that company\'s own site, linked under its entry, and each entry says where that tool is the better choice. If something is out of date, tell us and we will fix it.',
  },
]

export default function BestMediaPlanningSoftwarePage() {
  const { href, track } = useLandingAttribution(PATH)
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ItemList',
        name: TITLE,
        itemListElement: TOOLS.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  }

  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link key="canonical" rel="canonical" href={URL} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={URL} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </Head>
      <LandingHeader href={href} cta="Start planning free" onClick={() => track('header')} />
      <main>
        <PixelViewContent name="best-media-planning-software-agencies" category="roundup" />

        <section className="relative">
          <HeroBackdrop />
          <Container className="relative max-w-6xl pt-32 pb-14 lg:pt-40">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-tint px-4 py-1.5 text-sm font-medium text-primary">
                <ListChecks className="h-4 w-4" aria-hidden />
                Updated December 2026
              </p>
              <h1 className="font-display text-4xl font-medium tracking-tight text-slate-900 sm:text-6xl">
                The best media planning software for <Accent>independent agencies.</Accent>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg tracking-tight text-slate-700">
                Six tools, what each one is built for, what it costs and where it falls short. We make one of them,
                Halliard. Everything said about the others comes from their own sites, linked under each entry.
              </p>
            </div>
          </Container>
        </section>

        <section className="pb-20 sm:pb-28">
          <Container className="max-w-6xl">
            <SectionHeading eyebrow="Quick picks" title="All six at a glance" />
            <div className="mt-12 overflow-x-auto rounded-2xl border border-tint bg-white">
              <table className="w-full min-w-[720px] text-left text-sm sm:text-base">
                <thead>
                  <tr className="border-b border-tint text-xs uppercase tracking-wider text-slate-500">
                    <th scope="col" className="px-4 py-3 font-semibold">Tool</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Best for</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Starts at</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Reach and frequency</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Buys media</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {TOOLS.map(t => (
                    <tr key={t.id}>
                      <th scope="row" className="px-4 py-3 align-top font-medium">
                        <a href={`#${t.id}`} className={t.ours ? 'text-primary hover:underline' : 'text-slate-900 hover:underline'}>
                          {t.name}
                        </a>
                      </th>
                      <td className="px-4 py-3 align-top text-slate-700">{t.bestFor}</td>
                      <td className="px-4 py-3 align-top text-slate-700">{t.starts}</td>
                      <td className="px-4 py-3 align-top text-slate-700">{t.reach}</td>
                      <td className="px-4 py-3 align-top text-slate-700">{t.buys}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Container>
        </section>

        <section className="py-20 sm:py-28" style={SOFT_BAND}>
          <Container className="max-w-4xl">
            <SectionHeading eyebrow="The tools" title="Each one, in detail" />
            <div className="mt-12 space-y-8">
              {TOOLS.map((t, i) => (
                <article
                  key={t.id}
                  id={t.id}
                  className={`scroll-mt-28 rounded-2xl border bg-white p-6 sm:p-8 ${t.ours ? 'border-primary/40 shadow-lg shadow-primary/5' : 'border-tint'}`}
                >
                  <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                    {i + 1} of {TOOLS.length}{t.ours ? ' · We make this one' : ''}
                  </p>
                  <h2 className="mt-2 font-display text-2xl tracking-tight text-slate-900 sm:text-3xl">{t.name}</h2>
                  <p className="mt-1 text-slate-600">{t.bestFor}</p>
                  <p className="mt-4 text-lg text-slate-700">{t.summary}</p>
                  <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <List title="Where it is strong" items={t.strengths} dot="bg-primary" />
                    <List title="Watch out for" items={t.watchOut} dot="bg-slate-400" />
                  </div>
                  <p className="mt-6 text-sm text-slate-500">
                    {t.ours ? 'From our own pricing page' : `From ${t.name.split(' (')[0]}'s own site`}, read {t.checked}:{' '}
                    {t.sources.map((s, j) => (
                      <React.Fragment key={s.href}>
                        {j > 0 ? ', ' : ''}
                        <a href={s.href} rel={t.ours ? undefined : 'nofollow noopener'} target="_blank" className="underline hover:text-primary">
                          {s.label}
                        </a>
                      </React.Fragment>
                    ))}
                    .
                    {t.compare ? (
                      <>
                        {' '}
                        <a href={t.compare} className="font-semibold text-primary hover:underline">
                          Halliard vs {t.name.split(' (')[0]}, line by line
                        </a>
                      </>
                    ) : null}
                  </p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="py-20 sm:py-28">
          <Container className="max-w-5xl">
            <SectionHeading eyebrow="How to choose" title="Start with what slows your team down" />
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {CHOOSE.map(c => (
                <div key={c.title} className="rounded-2xl border border-tint bg-white p-6 sm:p-8">
                  <h3 className="font-display text-xl tracking-tight text-slate-900">{c.title}</h3>
                  <p className="mt-3 text-slate-700">{c.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 flex justify-center">
              <Button href={href} color="blue" className="px-6 py-3 text-base" onClick={() => track('choose')}>
                Try Halliard on a brief
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
              </Button>
            </div>
          </Container>
        </section>

        <section className="py-20 sm:py-28" style={SOFT_BAND}>
          <Container className="max-w-6xl">
            <SectionHeading eyebrow="Questions" title="Choosing media planning software" />
            <Faq items={FAQ} />
          </Container>
        </section>

        <ClosingCta
          title="Try it on a brief you already have."
          subtitle="See the plan before you decide."
          cta="Start planning free"
          href={href}
          onClick={() => track('closing')}
        />
      </main>
    </>
  )
}

function List({ title, items, dot }: { title: string; items: string[]; dot: string }) {
  return (
    <div>
      <h3 className="font-semibold text-slate-900">{title}</h3>
      <ul className="mt-3 space-y-2 text-slate-700">
        {items.map(item => (
          <li key={item} className="flex gap-3">
            <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${dot}`} aria-hidden />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

;(BestMediaPlanningSoftwarePage as any).disableNavbar = true
;(BestMediaPlanningSoftwarePage as any).fullWidth = true
;(BestMediaPlanningSoftwarePage as any).siteBg = true
