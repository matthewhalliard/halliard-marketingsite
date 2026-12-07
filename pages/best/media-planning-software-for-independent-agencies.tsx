import React from 'react'
import { Accent } from '../../components/landing/kit'
import { RoundupPage, type RoundupTool } from '../../components/best/RoundupPage'

const TOOLS: RoundupTool[] = [
  {
    id: 'halliard',
    name: 'Halliard',
    bestFor: 'Drafting the plan from a brief, with reach modelled',
    cells: ['Free', 'Yes, whole plan', 'Optional, Meta and PubMatic'],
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
    cells: ['$199 a user a month', 'KPI forecasting', 'No, you place buys'],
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
    shortName: 'Camphouse',
    bestFor: 'One home for plans and budgets on big media teams',
    cells: ['Contact sales', 'Forecasting on Enterprise', 'Pushes plans to your ad accounts'],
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
    cells: ['Not published', 'Not stated', 'Authorizes spend only'],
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
    cells: ['Not published', 'Not stated', 'Yes, its own DSP and platform APIs'],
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
    cells: ['Not published', 'TV forecasting', 'Yes, orders through its workflows'],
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
  return (
    <RoundupPage
      data={{
        slug: 'media-planning-software-for-independent-agencies',
        title: 'Best Media Planning Software for Independent Agencies (2026)',
        description:
          'Six media planning tools compared for independent agencies: what each does, who it is built for, what it costs, and where it falls short. Sourced from each vendor.',
        updated: 'December 2026',
        heading: (
          <>
            The best media planning software for <Accent>independent agencies.</Accent>
          </>
        ),
        intro:
          'Six tools, what each one is built for, what it costs and where it falls short. We make one of them, Halliard. Everything said about the others comes from their own sites, linked under each entry.',
        columns: ['Starts at', 'Reach and frequency', 'Buys media'],
        tools: TOOLS,
        chooseTitle: 'Start with what slows your team down',
        choose: CHOOSE,
        faqTitle: 'Choosing media planning software',
        faq: FAQ,
        cta: 'Start planning free',
      }}
    />
  )
}

;(BestMediaPlanningSoftwarePage as any).disableNavbar = true
;(BestMediaPlanningSoftwarePage as any).fullWidth = true
;(BestMediaPlanningSoftwarePage as any).siteBg = true
