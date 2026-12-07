import React from 'react'
import { Accent } from '../../components/landing/kit'
import { RoundupPage, type RoundupTool } from '../../components/best/RoundupPage'

// Everything said about another platform is from its own site, read on the
// date under its entry. Where a platform's own pages disagree, the entry says
// so rather than picking one.
const TOOLS: RoundupTool[] = [
  {
    id: 'halliard',
    name: 'Halliard',
    bestFor: 'A first TV test measured against sales, done for you',
    cells: ['Streaming apps on smart TVs, bought programmatically', 'From $10,000 over 4 weeks', 'No; a 15 or 30-second video you have'],
    summary:
      'We make Halliard, so read this entry with that in mind. Halliard plans and costs a first streaming TV test for free, buys it through its own programmatic seat at media cost plus a stated fee, and measures it against sales by holding some areas back. You approve every buy.',
    strengths: [
      'Done for you: no platform to learn.',
      'Measured against sales in test and holdout areas, not just views.',
      'No retainer or long contract; media at cost plus a stated fee.',
    ],
    watchOut: [
      'A higher starting budget than the self-serve platforms here.',
      'It does not make the ad; you need a 15 or 30-second video.',
      'The apps in your plan depend on audience and budget, not your pick.',
    ],
    sources: [{ label: 'Halliard streaming TV advertising', href: 'https://www.halliardmedia.com/streaming-tv-advertising' }],
    checked: 'December 6, 2026',
    ours: true,
  },
  {
    id: 'universal-ads',
    name: 'Universal Ads',
    bestFor: 'The lowest entry point, with ZIP targeting and an AI ad maker',
    cells: ['NBCUniversal, Fox, Paramount and more', 'No minimum; budgets from $100', 'Yes, AI video generator'],
    summary:
      'Universal Ads is Comcast’s self-serve TV platform, reaching up to 90% of US households through a network that includes NBCUniversal, Fox and Paramount. It is aimed at small businesses, direct-to-consumer brands and performance marketers.',
    strengths: [
      'No minimum spend and no agency fee; budgets from $100.',
      'Target by state, DMA or ZIP, plus interests and retargeting.',
      'Built-in AI video generator, and a pixel for conversions.',
    ],
    watchOut: [
      'CPM rates are not published.',
      'Self-serve: you run and watch the campaign yourself.',
      'How it measures sales lift is not stated.',
    ],
    sources: [
      { label: 'Universal Ads', href: 'https://www.universalads.com/' },
      { label: 'Advertise on TV without a big budget', href: 'https://www.universalads.com/article/advertise-on-tv-without-a-big-budget' },
    ],
    checked: 'December 6, 2026',
  },
  {
    id: 'vibe',
    name: 'Vibe',
    bestFor: 'Small businesses that want published CPMs and a free ad maker',
    cells: ['500+ channels, incl. Disney+, Hulu, YouTube', 'No minimum on its homepage', 'Yes, free Vibe Studio'],
    summary:
      'Vibe is a self-serve streaming TV platform with more than 500 channels. It publishes its CPMs, targets by ZIP code and radius, and offers incrementality testing and on-demand campaign management.',
    strengths: [
      'CPMs published: $15 to $35, with no platform fees or annual contract.',
      'ZIP and radius targeting for local businesses.',
      'Free ad maker that builds a TV ad from your website.',
    ],
    watchOut: [
      'Its homepage says no minimums, while one guide says pricing starts at $50 a day.',
      'Its homepage also speaks to enterprise teams.',
      'Self-serve unless you add its campaign management.',
    ],
    sources: [
      { label: 'Vibe pricing', href: 'https://www.vibe.co/pricing' },
      { label: 'Vibe for small business', href: 'https://www.vibe.co/by-size/small-business' },
      { label: 'Vibe Studio', href: 'https://www.vibe.co/studio' },
    ],
    checked: 'December 6, 2026',
  },
  {
    id: 'roku',
    name: 'Roku Ads Manager',
    bestFor: 'Marketers used to buying search and social ads',
    cells: ['100+ apps, incl. The Roku Channel', 'From $500 per campaign', 'Partners and AI upscaling'],
    summary:
      'Roku Ads Manager is a self-serve platform that runs non-skippable ads across more than 100 streaming apps in the US, built to feel familiar to anyone who buys search or social ads. You pay as the campaign delivers, never upfront.',
    strengths: [
      'Campaigns from $500, with no revenue requirements.',
      'Pay as it delivers, not upfront.',
      'Conversion tracking through a pixel and a Conversions API.',
    ],
    watchOut: [
      'US only, on the apps in its network.',
      'CPM rates are not stated.',
      'No built-in ad maker; it points to creative partners.',
    ],
    sources: [
      { label: 'Getting started with Roku Ads Manager', href: 'https://help.ads.roku.com/en/articles/7154107-getting-started-with-roku-ads-manager' },
      { label: 'Advertise on 100 streaming apps', href: 'https://advertising.roku.com/learn/resources/how-to-advertise-on-100-streaming-tv-apps-at-once' },
    ],
    checked: 'December 6, 2026',
  },
  {
    id: 'disney',
    name: 'Disney Campaign Manager',
    bestFor: 'Running on Hulu, Disney+ and ESPN specifically',
    cells: ['Hulu, Disney+, ESPN', '$500 per campaign', 'No; you upload the ad'],
    summary:
      'Disney Campaign Manager, formerly Hulu Ad Manager, is a self-serve platform for ads on Hulu, Disney+ and ESPN streaming, for brands and agencies of all sizes. It targets by ZIP code, age, gender and interests, with real-time reporting.',
    strengths: [
      'Premium apps people know by name.',
      'Minimum of $500 per campaign, with no subscription or setup fees.',
      'ZIP code targeting.',
    ],
    watchOut: [
      'Disney’s apps only.',
      'No creative tools; you upload a finished ad.',
      'Conversion and site-visit tracking are not stated.',
    ],
    sources: [
      { label: 'Disney Campaign Manager', href: 'https://www.disneycampaignmanager.com/' },
      { label: 'Getting started', href: 'https://www.disneycampaignmanager.com/faq/getting-started/' },
    ],
    checked: 'December 6, 2026',
  },
  {
    id: 'amazon',
    name: 'Amazon Ads streaming TV',
    shortName: 'Amazon Ads',
    bestFor: 'Amazon sellers who want TV tied to shopping',
    cells: ['Prime Video, Twitch, Fire TV', 'See note; $10K recommended', 'Yes, video generator in beta'],
    summary:
      'Amazon’s streaming TV ads run on Prime Video, Twitch and Fire TV and across the open internet, self-serve or managed. It measures branded searches, new-to-brand customers and product page views, and its video generator is in open beta at no extra cost.',
    strengths: [
      'Measured against Amazon shopping signals.',
      'More than 20,000 first-party audiences.',
      'Free video generator for streaming TV ads, in beta.',
    ],
    watchOut: [
      'Its pages disagree: one says no minimum, another recommends $10,000 for self-serve and $50,000 managed.',
      'Self-serve is for sellers in Amazon Brand Registry.',
      'Little use if you do not sell on Amazon.',
    ],
    sources: [
      { label: 'Amazon streaming TV ads', href: 'https://advertising.amazon.com/solutions/products/streaming-tv-ads' },
      { label: 'Sponsored TV guide', href: 'https://advertising.amazon.com/library/guides/sponsored-tv' },
    ],
    checked: 'December 6, 2026',
  },
  {
    id: 'mntn',
    name: 'MNTN',
    bestFor: 'Growth brands spending $5,000 a month or more',
    cells: ['Peacock, HBO Max, CBS, Bravo and more', 'Not stated; calculator starts at $5K a month', 'Yes, free AI TV ad'],
    summary:
      'MNTN is a self-serve performance TV platform with direct deals across premium streaming networks, its own matched audiences, and reporting into a dashboard and Google Analytics. It will make a TV ad for free with its AI tool.',
    strengths: [
      'Premium networks through direct deals.',
      'Reporting into Google Analytics.',
      'Free AI-made TV ad.',
    ],
    watchOut: [
      'Its site speaks to growth brands, enterprise and agencies, not small businesses.',
      'Sign-up asks whether you manage $100,000 or more a year in marketing.',
      'No published minimum or pricing.',
    ],
    sources: [
      { label: 'MNTN', href: 'https://mountain.com/' },
      { label: 'MNTN inventory', href: 'https://mountain.com/performance-tv/inventory/' },
    ],
    checked: 'December 6, 2026',
  },
]

const CHOOSE = [
  {
    title: 'You want to try TV for a few hundred dollars',
    body: 'Universal Ads says there is no minimum, with budgets from $100. Roku Ads Manager and Disney Campaign Manager start at $500 a campaign. All three are self-serve.',
  },
  {
    title: 'You have no TV ad yet',
    body: 'Universal Ads, Vibe and MNTN will make one with AI, and Amazon has a free video generator in beta. Otherwise, a 15 or 30-second cut of a social video often works.',
  },
  {
    title: 'You sell on Amazon',
    body: 'Amazon’s streaming TV ads are measured against branded searches and new-to-brand customers, which no one else here can see.',
  },
  {
    title: 'You want to know if TV sold anything, without running it',
    body: 'If you would rather approve a plan than run a platform, and want the result measured against sales with a holdout, Halliard plans the first test free. It costs more to start than the self-serve options.',
  },
]

const FAQ = [
  {
    q: 'How much does it cost to advertise on streaming TV as a small business?',
    a: 'Less than most people think. Universal Ads says there is no minimum, with budgets from $100. Roku Ads Manager and Disney Campaign Manager start at $500 a campaign. Vibe publishes CPMs of $15 to $35. Halliard’s managed test starts at $10,000 over four weeks.',
  },
  {
    q: 'Which platforms let me target by ZIP code?',
    a: 'Universal Ads (state, DMA or ZIP), Vibe (ZIP and radius) and Disney Campaign Manager (ZIP) all say so. Halliard targets the markets where you sell. Roku, Amazon and MNTN do not state ZIP targeting on the pages we read.',
  },
  {
    q: 'Do I need a TV commercial?',
    a: 'You need a 15 or 30-second video. Universal Ads, Vibe and MNTN will make one with AI, and Amazon’s video generator is in beta. Many businesses start with a cut of a video they already run on social.',
  },
  {
    q: 'Can I advertise on Hulu, Roku or Disney+ directly?',
    a: 'Yes. Disney Campaign Manager covers Hulu, Disney+ and ESPN, and Roku Ads Manager covers more than 100 apps on Roku. Platforms like Universal Ads, Vibe, MNTN and Halliard buy across many apps at once.',
  },
  {
    q: 'Is this list biased toward Halliard?',
    a: 'We make Halliard, so take that into account. Every claim about another platform comes from its own site, linked under its entry, and the page says plainly that the self-serve platforms cost less to start.',
  },
]

export default function BestStreamingTvPlatformsPage() {
  return (
    <RoundupPage
      data={{
        slug: 'streaming-tv-advertising-platforms-for-small-business',
        title: 'Best Streaming TV Advertising Platforms for Small Business (2026)',
        description:
          'Seven streaming TV ad platforms compared for small businesses: where ads run, minimum spend, targeting and who makes the ad. Sourced from each platform.',
        updated: 'December 2026',
        heading: (
          <>
            The best streaming TV ad platforms for <Accent>small businesses.</Accent>
          </>
        ),
        intro:
          'Seven ways to get a small business on TV: where the ads run, the least you can spend, how you target and whether they make the ad for you. We make one of them. Everything said about the others comes from their own sites.',
        columns: ['Where ads run', 'Minimum', 'Makes the ad'],
        tools: TOOLS,
        chooseTitle: 'Start with your budget and your time',
        choose: CHOOSE,
        faqTitle: 'Advertising on streaming TV',
        faq: FAQ,
        cta: 'Get a free TV test plan',
        ctaHref: '/streaming-tv-advertising',
        closingTitle: 'See what your first TV test would cost.',
        closingSubtitle: 'Planned and costed free. You approve every buy.',
      }}
    />
  )
}

;(BestStreamingTvPlatformsPage as any).disableNavbar = true
;(BestStreamingTvPlatformsPage as any).fullWidth = true
;(BestStreamingTvPlatformsPage as any).siteBg = true
