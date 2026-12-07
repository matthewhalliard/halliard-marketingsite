import React from 'react'
import { Accent } from '../../components/landing/kit'
import { ComparePage, type Comparison } from '../../components/compare/ComparePage'

// Everything said about Mediaocean is from mediaocean.com, read on the date
// below. Where Mediaocean's site says nothing, the page says so.
const DATA: Comparison = {
  slug: 'mediaocean',
  competitor: 'Mediaocean',
  title: 'Halliard vs Mediaocean Prisma: A Prisma Alternative',
  description:
    'Mediaocean Prisma automates media buying and finance for big agencies and brands. Halliard drafts the plan from a brief with reach modelled, free to start.',
  heading: (
    <>
      Halliard or Prisma? Built for <Accent>different agencies.</Accent>
    </>
  ),
  intro:
    'Mediaocean Prisma runs the buying and finance side of media at scale: orders, trafficking, actuals and reporting across traditional and digital channels. Halliard drafts the plan from a brief, with reach and frequency modelled, and can buy it. Here is where each one fits.',
  chooseThem: [
    'You buy broadcast, cable, radio and print as well as digital, and need it all in one workflow.',
    'You need orders, trafficking and planned-versus-actual reconciliation at scale.',
    'You are a large agency or brand ready for an enterprise rollout.',
  ],
  chooseUs: [
    'You want the first draft of the plan written for you from the brief.',
    'You want reach and frequency modelled across the whole plan.',
    'You want to start free today, without a sales process.',
  ],
  groups: [
    {
      group: 'Planning',
      rows: [
        ['Starting point', 'Proposals and negotiation with sellers', 'Paste a brief and Halliard drafts it'],
        ['Reach and frequency', "Not stated on Mediaocean's site", 'Modelled for the whole plan'],
        ['Forecasting', 'TV forecasting with machine learning', 'Reach modelled for every strategy'],
        ['Channels', 'Broadcast, cable, radio, print, digital, programmatic', 'TV, streaming, social, outdoor'],
      ],
    },
    {
      group: 'Buying and operations',
      rows: [
        ['Orders', 'Through integrated workflows and APIs', 'Halliard places buys on Meta and PubMatic'],
        ['Trafficking', 'Digital campaigns and broadcast schedules', 'Campaigns set up when Halliard buys'],
        ['Planned versus actual', 'Side by side', 'Pacing checked every six hours when Halliard buys'],
        ['Invoice reconciliation', 'Yes', 'No'],
      ],
    },
    {
      group: 'Price',
      rows: [
        ['To start', 'Not published. Schedule a demo', 'Free to plan on your own'],
        ['Free trial', "Not stated on Mediaocean's site", 'Free, no credit card'],
        ['Whole agency', 'Not published', '$13,000 a year'],
        ['Buying', 'You place the buys', 'Optional. A fee per campaign'],
      ],
    },
  ],
  both: {
    title: 'You can use both.',
    body: 'Draft and model the plan in Halliard, then buy and reconcile it in Prisma. The plan exports to Excel, and it is yours whether or not Halliard buys it.',
  },
  faq: [
    {
      q: 'Is Halliard a replacement for Mediaocean Prisma?',
      a: 'Not for a large buying and finance operation. Prisma handles orders, trafficking and reconciliation across traditional and digital channels. Halliard drafts and models the plan, and can buy it on Meta and PubMatic.',
    },
    {
      q: 'How much does Mediaocean Prisma cost?',
      a: "Mediaocean's site does not publish a price. It asks you to schedule a demo.",
    },
    {
      q: 'Does Prisma model reach and frequency?',
      a: "Mediaocean's Prisma pages do not say that it does. They mention TV forecasting with machine learning and AI-driven buying and optimization.",
    },
    {
      q: 'Who is Prisma for?',
      a: 'Mediaocean says Prisma is for brands and agencies, and that the largest brands and agencies use it to manage their media.',
    },
    {
      q: 'How much does Halliard cost?',
      a: 'Planning is free for a team planning on its own, with no credit card. An agency putting a whole planning team on it pays $13,000 a year. Buying is a fee per campaign.',
    },
    {
      q: 'Which is better for an independent agency?',
      a: 'It depends on the job. If the slow part is writing and defending the plan, start with Halliard, which is free. If you buy a lot of traditional media and need orders and invoices reconciled at scale, Prisma is built for that.',
    },
  ],
  sources: [
    { label: 'Mediaocean Prisma', href: 'https://www.mediaocean.com/prisma' },
    { label: 'Mediaocean platform', href: 'https://www.mediaocean.com/platform' },
  ],
  checked: 'December 6, 2026',
}

export default function CompareMediaoceanPage() {
  return <ComparePage data={DATA} />
}

;(CompareMediaoceanPage as any).disableNavbar = true
;(CompareMediaoceanPage as any).fullWidth = true
;(CompareMediaoceanPage as any).siteBg = true
