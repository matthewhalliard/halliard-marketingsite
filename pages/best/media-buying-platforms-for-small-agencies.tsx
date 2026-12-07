import React from 'react'
import { Accent } from '../../components/landing/kit'
import { RoundupPage, type RoundupTool } from '../../components/best/RoundupPage'

// Everything said about another platform is from its own site, read on the
// date under its entry. "Not stated" means its site does not say.
const TOOLS: RoundupTool[] = [
  {
    id: 'halliard',
    name: 'Halliard Buying Desk',
    shortName: 'Halliard',
    bestFor: 'Agencies with no buyer on staff',
    cells: ['Done for you; you approve each line', 'Free plan; a fee per campaign', 'Meta and streaming TV'],
    summary:
      'We make Halliard, so read this entry with that in mind. You send the brief and get a costed plan back within 24 hours, free. Approve it line by line and Halliard builds the campaigns, launches them and keeps them pacing. You keep the client and the relationship.',
    strengths: [
      'No platform to learn and no buyer to hire.',
      'One fee per campaign, shown before you approve: 30% of what a freelance buyer would cost.',
      'Delivery checked every six hours; bigger changes wait for your approval.',
    ],
    watchOut: [
      'Buys only Meta and streaming TV through PubMatic.',
      'No search, display retargeting, audio or out-of-home.',
      'Not a self-serve DSP: you approve, Halliard operates.',
    ],
    sources: [{ label: 'Halliard Buying Desk', href: 'https://www.halliardmedia.com/buying-desk' }],
    checked: 'December 6, 2026',
    ours: true,
  },
  {
    id: 'stackadapt',
    name: 'StackAdapt',
    bestFor: 'Self-serve programmatic with room to grow',
    cells: ['Self-serve; managed on higher plans', 'No minimum to start', 'Display, video, CTV, audio, DOOH, native'],
    summary:
      'StackAdapt is a programmatic platform with five plans. The first two are self-serve, and higher plans can be self-serve or managed. It buys display, video, CTV, audio, DOOH and native, plus email, direct mail and in-game, and its Ivy Studio builds forecasts from your audience, budget and goals.',
    strengths: [
      'No minimum spend to get started, and no hidden tech fees, it says.',
      'Basic plan pays by credit card; higher plans get net terms.',
      'Wide channel range, including CTV and DOOH.',
    ],
    watchOut: [
      'Self-serve access needs an application and approval.',
      'No dollar prices published; only Basic signs up directly.',
      'No social or search on its channel list.',
    ],
    sources: [
      { label: 'StackAdapt plans', href: 'https://www.stackadapt.com/plans-and-packages' },
      { label: 'Ivy Studio', href: 'https://www.stackadapt.com/ivy-studio' },
    ],
    checked: 'December 6, 2026',
  },
  {
    id: 'adroll',
    name: 'AdRoll',
    bestFor: 'Retargeting and display across many client accounts',
    cells: ['Self-serve or managed', 'No minimum for self-serve', 'Display, native, video, CTV, social'],
    summary:
      'AdRoll offers self-service and managed services across display, native, video, CTV, DOOH, mobile and social. Its agency view lets you watch performance and budgets across all client accounts in one place.',
    strengths: [
      'No minimum spend for self-serve.',
      'Agency view across every client account.',
      'Social sits alongside display and CTV.',
    ],
    watchOut: [
      'Managed service needs qualifying spend, which it does not define.',
      'The Advanced package needs a one-year commitment.',
      'No planning or forecasting on its site.',
    ],
    sources: [
      { label: 'AdRoll for agencies', href: 'https://www.adroll.com/agency' },
      { label: 'AdRoll pricing', href: 'https://www.adroll.com/pricing' },
    ],
    checked: 'December 6, 2026',
  },
  {
    id: 'simpli-fi',
    name: 'Simpli.fi',
    bestFor: 'Local campaigns with search and social in the mix',
    cells: ['Not stated', 'Not stated', 'CTV, search, social, programmatic, audio, DOOH'],
    summary:
      'Simpli.fi buys CTV, Google paid search, paid social, programmatic, native, audio and DOOH, and sells separate media planning software that measures reach and frequency and makes client-ready flowcharts.',
    strengths: [
      'Search and social alongside programmatic and CTV.',
      'Separate planning software with reach, frequency and flowcharts.',
      'Its contact form has an option for agencies of 10 or fewer people.',
    ],
    watchOut: [
      'No prices on its site; you talk to its team.',
      'Whether it is self-serve or managed is not stated.',
      'Its no-minimum claim comes from a January 2025 release about one tool.',
    ],
    sources: [
      { label: 'Simpli.fi', href: 'https://simpli.fi/' },
      { label: 'Simpli.fi media planning', href: 'https://simpli.fi/software/media-planning' },
    ],
    checked: 'December 6, 2026',
  },
  {
    id: 'choozle',
    name: 'Choozle',
    bestFor: 'Mid-market agencies that want clear minimums',
    cells: ['Self-serve or managed', '$15,000 over 90 days self-serve', 'Display, video, CTV, audio, search, social'],
    summary:
      'Choozle offers self-service and managed service for mid-market agencies and brands, across display, DOOH, video, audio, CTV and native, with search and social as managed services only.',
    strengths: [
      'Publishes its minimums, which most platforms here do not.',
      'No contract commitments on self-serve.',
      'Search and social available, managed.',
    ],
    watchOut: [
      'Self-serve needs $15,000 in media over 90 days.',
      'Managed service needs $10,000 a month.',
      'Forecasting is not stated on its site.',
    ],
    sources: [
      { label: 'Choozle pricing', href: 'https://choozle.com/pricing/' },
      { label: 'Choozle managed and self-service', href: 'https://choozle.com/managed-self-service/' },
    ],
    checked: 'December 6, 2026',
  },
  {
    id: 'the-trade-desk',
    name: 'The Trade Desk',
    bestFor: 'Agencies with trained programmatic traders',
    cells: ['Self-serve', 'Not stated; contact sales', 'Display, video, CTV, audio, DOOH, native'],
    summary:
      'The Trade Desk is a self-serve demand-side platform for display, video, CTV, audio, DOOH, mobile and native, with real-time forecasts before campaigns go live. It says it is trusted by the world’s biggest brands and agencies.',
    strengths: [
      'Deep programmatic inventory, CTV included.',
      'Forecasts spend, reach and CPMs before launch.',
      'Full control for a team that knows programmatic.',
    ],
    watchOut: [
      'No prices or minimums on its site; you go through a contact form.',
      'No social or search.',
      'Its site speaks to the biggest brands and agencies, not small ones.',
    ],
    sources: [
      { label: 'The Trade Desk platform', href: 'https://www.thetradedesk.com/our-demand-side-platform' },
      { label: 'Programmatic buying', href: 'https://www.thetradedesk.com/our-demand-side-platform/programmatic-buying-solutions' },
    ],
    checked: 'December 6, 2026',
  },
  {
    id: 'basis',
    name: 'Basis',
    bestFor: 'Planning, buying and billing in one system',
    cells: ['Self-serve, with help as needed', 'Not stated; contact Basis', 'Display, CTV, video, audio, DOOH, search, social'],
    summary:
      'Basis runs its own DSP for display, DOOH, CTV, video, audio and native, and brings in search and social through APIs. Its Compass assistant turns briefs into campaign strategies, and it automates billing.',
    strengths: [
      'Plans, buys and bills in one place.',
      'Search and social alongside programmatic.',
      'Manage as much or as little as you like with its team.',
    ],
    watchOut: [
      'Basis says it is used by mid-to-large agencies.',
      'No prices or minimums on its site.',
      'Reach and frequency modelling is not mentioned.',
    ],
    sources: [
      { label: 'Basis DSP', href: 'https://basis.com/technology/dsp' },
      { label: 'Basis platform', href: 'https://basis.com/technology/platform' },
    ],
    checked: 'December 6, 2026',
  },
]

const CHOOSE = [
  {
    title: 'You have no buyer and no time to learn a platform',
    body: 'Hand the buying to someone else and keep approval. Halliard’s Buying Desk does that for Meta and streaming TV, with the fee shown before you say yes.',
  },
  {
    title: 'You want to buy it yourself, starting small',
    body: 'StackAdapt and AdRoll both say there is no minimum to start self-serve. StackAdapt goes wider on channels; AdRoll is strong on retargeting and has a view across client accounts.',
  },
  {
    title: 'Your clients are local and need search and social too',
    body: 'Simpli.fi and Choozle both buy search and social alongside programmatic. Choozle publishes its minimums; Simpli.fi asks you to talk to its team.',
  },
  {
    title: 'You have traders and want full control',
    body: 'The Trade Desk and Basis give a trained team the most control. Both speak to larger agencies and do not publish prices.',
  },
]

const FAQ = [
  {
    q: 'What is the best media buying platform for a small agency?',
    a: 'If you have no buyer, a done-for-you desk like Halliard’s keeps you from hiring one. If you want to buy yourself, StackAdapt and AdRoll both say there is no minimum to start self-serve. Choozle publishes clear minimums: $15,000 over 90 days self-serve.',
  },
  {
    q: 'Which platforms have no minimum spend?',
    a: 'StackAdapt says there is no minimum spend to get started, and AdRoll says there is no minimum for self-serve. Choozle self-serve needs $15,000 in media over 90 days. The Trade Desk, Simpli.fi and Basis do not state minimums on their sites.',
  },
  {
    q: 'Self-serve or managed: which should a small agency choose?',
    a: 'Self-serve is cheaper if someone on your team will learn the platform and watch campaigns daily. Managed or done-for-you costs a fee but needs no buyer. Several platforms here offer both.',
  },
  {
    q: 'Can I buy search and social in the same place as programmatic?',
    a: 'Simpli.fi, Choozle and Basis all list search and social. AdRoll lists social. StackAdapt and The Trade Desk do not list either. Halliard buys Meta (Facebook and Instagram) and streaming TV.',
  },
  {
    q: 'Is this list biased toward Halliard?',
    a: 'We make Halliard, so take that into account. Every claim about another platform comes from its own site, linked under its entry, and the page says where each one is the better choice.',
  },
]

export default function BestMediaBuyingPlatformsPage() {
  return (
    <RoundupPage
      data={{
        slug: 'media-buying-platforms-for-small-agencies',
        title: 'Best Media Buying Platforms for Small Agencies (2026)',
        description:
          'Seven media buying platforms compared for small and independent agencies: self-serve or managed, minimum spend, channels and fees. Sourced from each vendor.',
        updated: 'December 2026',
        heading: (
          <>
            The best media buying platforms for <Accent>small agencies.</Accent>
          </>
        ),
        intro:
          'Seven ways to buy media without a holding company behind you: what each buys, whether you run it or they do, and what it takes to start. We make one of them. Everything said about the others comes from their own sites.',
        columns: ['How you buy', 'Minimum or price', 'Channels'],
        tools: TOOLS,
        chooseTitle: 'Start with who will do the buying',
        choose: CHOOSE,
        faqTitle: 'Choosing a media buying platform',
        faq: FAQ,
        cta: 'Get a free costed plan',
        ctaHref: '/buying-desk#get-plan',
        closingTitle: 'Send a brief. Get a costed plan back.',
        closingSubtitle: 'Free, within 24 hours. Approve it and we buy it.',
      }}
    />
  )
}

;(BestMediaBuyingPlatformsPage as any).disableNavbar = true
;(BestMediaBuyingPlatformsPage as any).fullWidth = true
;(BestMediaBuyingPlatformsPage as any).siteBg = true
