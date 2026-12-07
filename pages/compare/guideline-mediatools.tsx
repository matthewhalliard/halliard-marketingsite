import React from 'react'
import { Accent } from '../../components/landing/kit'
import { ComparePage, type Comparison } from '../../components/compare/ComparePage'

// Everything said about Guideline MediaTools is from guideline.ai, read on the
// date below. Where Guideline's site says nothing, the page says so.
const DATA: Comparison = {
  slug: 'guideline-mediatools',
  competitor: 'Guideline MediaTools',
  title: 'Halliard vs Guideline MediaTools: A MediaTools Alternative',
  description:
    'Guideline MediaTools governs plans, approvals and actuals across markets. Halliard drafts the plan from a brief with reach modelled, free to start.',
  heading: (
    <>
      Halliard or MediaTools? One governs the plan. One <Accent>writes it.</Accent>
    </>
  ),
  intro:
    'Guideline MediaTools keeps a plan in order once it exists: approvals, authority to spend, actuals and reporting, across markets and agencies. Halliard drafts the plan itself from a brief, with reach and frequency modelled, and can buy it. Here is where each one fits.',
  chooseThem: [
    'You run plans across many markets or several agencies and need one record of them.',
    'You need every approval timestamped and actuals reconciled against approved spend.',
    'You want daily pacing pulled in from many media and ad-tech platforms.',
  ],
  chooseUs: [
    'You want the first draft of the plan written for you from the brief.',
    'You want reach and frequency modelled across the whole plan.',
    'You want to start free today, or have someone buy the plan for you.',
  ],
  groups: [
    {
      group: 'Planning',
      rows: [
        ['Starting point', 'Capture the brief, then plan', 'Paste a brief and Halliard drafts it'],
        ['Reach and frequency', "Not stated on Guideline's site", 'Modelled for the whole plan'],
        ['Markets', 'Multi-market, multi-agency', 'Audiences sized to the ZIP'],
        ['AI assistants', 'MCP access', 'Works inside Claude'],
      ],
    },
    {
      group: 'Approvals and spend',
      rows: [
        ['Approvals', 'Timestamped and stored permanently', 'You approve every line before money is spent'],
        ['Buying', 'Authorizes the spend; buys are made elsewhere', 'Optional. Halliard buys on Meta and PubMatic'],
        ['Pacing', 'Daily, from 30+ platforms', 'Checked every six hours when Halliard buys'],
        ['Actuals against plan', 'Reconciled automatically', 'No'],
      ],
    },
    {
      group: 'Price',
      rows: [
        ['To start', 'Not published. Talk to a Guideline expert', 'Free to plan on your own'],
        ['Free trial', "Not stated on Guideline's site", 'Free, no credit card'],
        ['Whole agency', 'Not published', '$13,000 a year'],
        ['Buying', "Not stated on Guideline's site", 'Optional. A fee per campaign'],
      ],
    },
  ],
  both: {
    title: 'You can use both.',
    body: 'Draft the plan in Halliard, then put it through approvals, authority to spend and actuals in MediaTools. The plan exports to Excel, and it is yours whether or not Halliard buys it.',
  },
  faq: [
    {
      q: 'Is Halliard a replacement for Guideline MediaTools?',
      a: 'Not for a multi-market approvals workflow. MediaTools records approvals, authorizes spend and reconciles actuals across markets and agencies. Halliard drafts and models the plan, and can buy it on Meta and PubMatic.',
    },
    {
      q: 'How much does Guideline MediaTools cost?',
      a: "Guideline's site does not publish a price. It asks you to talk to a Guideline expert.",
    },
    {
      q: 'Does MediaTools model reach and frequency?',
      a: "Guideline's MediaTools pages do not say that it does. They describe briefs, plans, approvals, authorization, actuals and reporting.",
    },
    {
      q: 'Who is MediaTools for?',
      a: 'Guideline says it is for media planning and operations teams at agencies, holding companies and brands.',
    },
    {
      q: 'How much does Halliard cost?',
      a: 'Planning is free for a team planning on its own, with no credit card. An agency putting a whole planning team on it pays $13,000 a year. Buying is a fee per campaign.',
    },
    {
      q: 'Which is better for an independent agency?',
      a: 'It depends on the job. If the slow part is writing and defending the plan, start with Halliard, which is free. If the slow part is keeping approvals and spend in order across many markets, MediaTools is built for that.',
    },
  ],
  sources: [
    { label: 'Guideline MediaTools', href: 'https://www.guideline.ai/mpm-suite/media-tools' },
    { label: 'Guideline media plan management', href: 'https://www.guideline.ai/planning/media-plan-management' },
  ],
  checked: 'December 6, 2026',
}

export default function CompareGuidelineMediaToolsPage() {
  return <ComparePage data={DATA} />
}

;(CompareGuidelineMediaToolsPage as any).disableNavbar = true
;(CompareGuidelineMediaToolsPage as any).fullWidth = true
;(CompareGuidelineMediaToolsPage as any).siteBg = true
