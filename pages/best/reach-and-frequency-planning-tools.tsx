import React from 'react'
import { Accent } from '../../components/landing/kit'
import { RoundupPage, type RoundupTool } from '../../components/best/RoundupPage'

// Everything said about another tool is from its own site, read on the date
// under its entry. "Not stated" means its site does not say.
const TOOLS: RoundupTool[] = [
  {
    id: 'halliard',
    name: 'Halliard',
    bestFor: 'Reach modelled inside a plan drafted from the brief',
    cells: ['TV, streaming, social, outdoor', 'Own survey panel, weighted to the Census', 'Free to start'],
    summary:
      'We make Halliard, so read this entry with that in mind. Halliard drafts the whole plan from a brief and models reach and frequency for every strategy in it, down to the channel and the property. Edit any line and the plan rebalances. It runs in the browser and needs no research licence.',
    strengths: [
      'Reach and frequency for the whole plan, not a separate exercise.',
      'No data subscription or analyst needed.',
      'Free for a team planning on its own; it can also buy the plan.',
    ],
    watchOut: [
      'Its own panel, not Nielsen or Comscore currency.',
      'Weighted to the US Census, so built for US markets.',
      'If a client requires Nielsen numbers, use Nielsen for that plan.',
    ],
    sources: [
      { label: 'Halliard planning', href: 'https://www.halliardmedia.com/planning' },
      { label: 'Halliard pricing', href: 'https://www.halliardmedia.com/pricing' },
    ],
    checked: 'December 6, 2026',
    ours: true,
  },
  {
    id: 'nielsen-media-impact',
    name: 'Nielsen Media Impact',
    bestFor: 'Plans that must stand on Nielsen numbers',
    cells: ['TV, CTV, digital, audio', 'Nielsen panel, respondent-level', 'Not published'],
    summary:
      'Nielsen Media Impact simulates strategies, optimizes budgets and plans reach and frequency across TV, CTV, digital and audio, using Nielsen panel data at respondent level. Coverage varies by market.',
    strengths: [
      'Nielsen’s panel, which many clients and sellers trade on.',
      'Cross-media scenarios compared side by side.',
      'International markets as well as the US.',
    ],
    watchOut: [
      'No published price; request a demo.',
      'An installed application with its own training and certification.',
      'Planning only; it does not buy.',
    ],
    compare: '/compare/nielsen-media-impact',
    sources: [{ label: 'Nielsen Media Impact', href: 'https://www.nielsen.com/solutions/media-planning/media-impact/' }],
    checked: 'December 6, 2026',
  },
  {
    id: 'telmarhelixa',
    name: 'TelmarHelixa Plan',
    shortName: 'TelmarHelixa',
    bestFor: 'Multi-media plans across many countries',
    cells: ['70+ media types, TV to print and retail', 'The survey data you license', 'Not published'],
    summary:
      'Telmar, now TelmarHelixa, sells Plan for multi-media reach and frequency across TV, digital, social, out-of-home, radio, print and retail media, in 46 countries. Which channels you can plan depends on the consumer survey datasets your organisation licenses.',
    strengths: [
      'More than 70 media types, print and radio included.',
      '46 countries.',
      'Population bases from official census data.',
    ],
    watchOut: [
      'You need licensed survey data for the channels you plan.',
      'No published price; book a demo.',
      'Its free trial is for a different product, Discover+, not Plan.',
    ],
    sources: [
      { label: 'TelmarHelixa Plan', href: 'https://telmarhelixa.com/plan' },
      { label: 'TelmarHelixa demo', href: 'https://telmarhelixa.com/demo' },
    ],
    checked: 'December 6, 2026',
  },
  {
    id: 'comscore',
    name: 'Comscore Reach/Frequency Multi-Platform',
    shortName: 'Comscore',
    bestFor: 'Digital-only reach planning on Comscore data',
    cells: ['Display, video, app on desktop and mobile', 'Comscore panels and census network', 'Not published'],
    summary:
      'Comscore’s Reach/Frequency Multi-Platform allocates spend for the highest reach and frequency across display, video and app content on desktop, smartphone and tablet, using Comscore panels, its census network and partners. For TV and digital together, Comscore sells campaign measurement that de-duplicates reach across screens.',
    strengths: [
      'Comscore data, a currency some publishers trade on.',
      'Spend allocation across digital properties.',
      'Cross-platform measurement available for TV and digital.',
    ],
    watchOut: [
      'The planning tool covers digital only.',
      'No published price; get a demo.',
      'Countries covered are not stated.',
    ],
    sources: [
      { label: 'Comscore Reach/Frequency Multi-Platform', href: 'https://www.comscore.com/Products/Digital/Multi-Platform-Digital-Planning' },
      { label: 'Comscore Cross-Platform Campaign Results', href: 'https://www.comscore.com/Products/Advertising/Cross-Platform-Campaign-Results' },
    ],
    checked: 'December 6, 2026',
  },
  {
    id: 'mediaocean',
    name: 'Mediaocean TV Reach Extension',
    shortName: 'Mediaocean',
    bestFor: 'Extending a linear TV plan into CTV and social',
    cells: ['Linear TV, CTV, social', 'Its own audience intelligence', 'Not published'],
    summary:
      'Mediaocean’s TV Reach Extension, part of Scope, de-duplicates video audiences across linear TV, CTV and social, and plans CTV and social toward the people a linear TV plan misses. It forecasts, builds campaigns and reports reach after the campaign.',
    strengths: [
      'Built for the TV-plus-CTV problem specifically.',
      'Forecasting and post-campaign reach reporting.',
      'Sits inside Mediaocean if you already use it.',
    ],
    watchOut: [
      'Video channels only.',
      'Its data source is not named beyond its own audience intelligence.',
      'No published price; request a demo.',
    ],
    compare: '/compare/mediaocean',
    sources: [{ label: 'Mediaocean planning and measurement', href: 'https://www.mediaocean.com/planning-and-measurement' }],
    checked: 'December 6, 2026',
  },
  {
    id: 'fifty5blue',
    name: 'Fifty5Blue (formerly Kantar Media)',
    shortName: 'Fifty5Blue',
    bestFor: 'Cross-media measurement in markets outside the US',
    cells: ['Broadcast, streaming, digital', 'Person-level panels', 'Not published'],
    summary:
      'Kantar Media became Fifty5Blue in 2026. It measures cross-media reach and frequency with de-duplicated, person-level panel data in more than 80 countries, and its TechEdge tool lets planners view and compare local and global audience data.',
    strengths: [
      'More than 80 countries.',
      'De-duplicated cross-media reach from person-level panels.',
      'Keeps the TGI and TechEdge products.',
    ],
    watchOut: [
      'Its site describes measurement, not a dedicated reach and frequency planner.',
      'No pricing or demo page; contact only.',
      'Mostly relevant where it runs the local TV measurement.',
    ],
    sources: [
      { label: 'Fifty5Blue cross-media measurement', href: 'https://www.fifty5blue.com/services/audience-measurement/cross-media-and-cross-platform-measurement' },
      { label: 'Kantar Media becomes Fifty5Blue', href: 'https://www.fifty5blue.com/news-and-resources/kantar-media-rebrands-as-fifty5blue' },
    ],
    checked: 'December 6, 2026',
  },
]

const CHOOSE = [
  {
    title: 'A client or seller requires a currency',
    body: 'If the plan must stand on Nielsen or Comscore numbers, use that company’s tool for that plan. Nielsen Media Impact covers TV, CTV, digital and audio; Comscore’s planner covers digital.',
  },
  {
    title: 'You plan many countries or traditional media',
    body: 'TelmarHelixa Plan covers 46 countries and more than 70 media types, print and radio included, on survey data you license. Fifty5Blue measures in more than 80 countries.',
  },
  {
    title: 'You are extending TV into CTV and social',
    body: 'Mediaocean’s TV Reach Extension is built for finding the people a linear TV plan misses, especially if you already run Mediaocean.',
  },
  {
    title: 'You want reach inside the plan, without a licence',
    body: 'If nobody is asking for a research currency and you do not have an analyst to run one, Halliard models reach and frequency as it drafts the plan, and it is free to try.',
  },
]

const FAQ = [
  {
    q: 'What is a reach and frequency planning tool?',
    a: 'It estimates how many people in your audience a media plan will reach, and how many times on average, before you spend. Planners use it to compare plans and to stop paying for the same people over and over.',
  },
  {
    q: 'Which reach and frequency tools publish their prices?',
    a: 'Of the six here, only Halliard publishes a price: free for a team planning on its own, $13,000 a year for an agency. Nielsen, TelmarHelixa, Comscore, Mediaocean and Fifty5Blue ask you to book a demo or contact them.',
  },
  {
    q: 'Do I need Nielsen data to plan reach and frequency?',
    a: 'Only if your client or the seller requires it. Tools differ in the data behind them: Nielsen’s panel, Comscore’s panels and census network, licensed survey data in TelmarHelixa, or Halliard’s own survey panel weighted to the Census.',
  },
  {
    q: 'Which tools plan TV and digital together?',
    a: 'Nielsen Media Impact covers TV, CTV, digital and audio. TelmarHelixa Plan covers TV, digital, social and more. Mediaocean’s TV Reach Extension covers linear TV, CTV and social. Halliard covers TV, streaming, social and outdoor. Comscore’s planner is digital only.',
  },
  {
    q: 'Is this list biased toward Halliard?',
    a: 'We make Halliard, so take that into account. Every claim about another tool comes from its own site, linked under its entry, and the page says where each one is the better choice, including when a client needs Nielsen numbers.',
  },
]

export default function BestReachFrequencyToolsPage() {
  return (
    <RoundupPage
      data={{
        slug: 'reach-and-frequency-planning-tools',
        title: 'Best Reach and Frequency Planning Tools (2026)',
        description:
          'Six reach and frequency planning tools compared: the channels each plans, the data behind it, who it suits and what it costs. Sourced from each vendor.',
        updated: 'December 2026',
        heading: (
          <>
            The best reach and frequency <Accent>planning tools.</Accent>
          </>
        ),
        intro:
          'Six tools for planning reach and frequency: which channels each covers, whose data is behind it, and what it takes to get access. We make one of them. Everything said about the others comes from their own sites.',
        columns: ['Channels', 'Data behind it', 'Price'],
        tools: TOOLS,
        chooseTitle: 'Start with whose numbers the plan must stand on',
        choose: CHOOSE,
        faqTitle: 'Choosing a reach and frequency tool',
        faq: FAQ,
        cta: 'Start planning free',
      }}
    />
  )
}

;(BestReachFrequencyToolsPage as any).disableNavbar = true
;(BestReachFrequencyToolsPage as any).fullWidth = true
;(BestReachFrequencyToolsPage as any).siteBg = true
