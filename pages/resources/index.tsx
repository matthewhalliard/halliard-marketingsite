import Link from 'next/link'
import React from 'react'
import { ArrowRight, Library } from 'lucide-react'
import { Container } from '../../components/mmm/Container'
import { Accent, SOFT_BAND } from '../../components/landing/kit'
import { ResearchShell } from '../../components/research/ResearchShell'
import { REPORTS, RESEARCH_PATH, reportPath } from '../../lib/research/reports'

// Everything Halliard publishes to help people plan and buy media, in one
// place. The guides, roundups and comparisons keep their own addresses; this
// page only gathers them, so nothing that links to them has to change.

type Item = { href: string; title: string; body: string }

const RESEARCH: Item[] = [
  ...REPORTS.map(r => ({ href: reportPath(r), title: r.title, body: r.headline })),
  {
    href: `${RESEARCH_PATH}/methodology`,
    title: 'How the Halliard Panel works',
    body: 'Who answers, how answers are checked and weighted, and what the numbers can and cannot tell you.',
  },
]

const GROUPS: { title: string; body: string; items: Item[] }[] = [
  {
    title: 'Guides and templates',
    body: 'How to build a media plan, step by step.',
    items: [
      { href: '/guide/media-planning-guide', title: 'The media planning guide', body: 'From objectives and audience to channels, frequency and measurement.' },
      { href: '/media-planning-templates', title: 'Media plan templates', body: 'A free Excel template with plan, budget and flowchart tabs, filled in with an example.' },
    ],
  },
  {
    title: "Buyer's guides",
    body: 'Tools compared side by side, sourced from each company’s own site.',
    items: [
      { href: '/best/media-planning-software-for-independent-agencies', title: 'Best media planning software for independent agencies', body: 'Six planning tools: what each does, who it suits and what it costs.' },
      { href: '/best/reach-and-frequency-planning-tools', title: 'Best reach and frequency planning tools', body: 'Six tools, the channels they plan and the data behind them.' },
      { href: '/best/media-buying-platforms-for-small-agencies', title: 'Best media buying platforms for small agencies', body: 'Self-serve or managed, minimums, channels and fees.' },
      { href: '/best/streaming-tv-advertising-platforms-for-small-business', title: 'Best streaming TV ad platforms for small business', body: 'Where ads run, the least you can spend, and who makes the ad.' },
    ],
  },
  {
    title: 'Comparisons',
    body: 'Halliard against each alternative, line by line.',
    items: [
      { href: '/compare/bionic', title: 'Halliard vs Bionic', body: 'Side by side, sourced from Bionic’s own site.' },
      { href: '/compare/camphouse', title: 'Halliard vs Camphouse (formerly Mediatool)', body: 'Side by side, sourced from Camphouse’s own site.' },
      { href: '/compare/guideline-mediatools', title: 'Halliard vs Guideline MediaTools', body: 'Side by side, sourced from Guideline’s own site.' },
      { href: '/compare/mediaocean', title: 'Halliard vs Mediaocean', body: 'Side by side, sourced from Mediaocean’s own site.' },
      { href: '/compare/nielsen-media-impact', title: 'Nielsen Media Impact alternative', body: 'Side by side, sourced from Nielsen’s own site.' },
    ],
  },
]

function Card({ item }: { item: Item }) {
  return (
    <Link href={item.href} className="group flex flex-col rounded-2xl border border-tint bg-white p-6 transition hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
      <h3 className="font-display text-lg tracking-tight text-slate-900 group-hover:text-primary">{item.title}</h3>
      <p className="mt-2 flex-1 text-slate-600">{item.body}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
        Read
        <ArrowRight className="h-4 w-4" aria-hidden />
      </span>
    </Link>
  )
}

function Group({ title, body, items, href }: { title: string; body: string; items: Item[]; href?: string }) {
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="font-display text-2xl tracking-tight text-slate-900 sm:text-3xl">{title}</h2>
          <p className="mt-1 text-slate-600">{body}</p>
        </div>
        {href ? (
          <Link href={href} className="text-sm font-semibold text-primary hover:underline">
            All research
          </Link>
        ) : null}
      </div>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(i => (
          <Card key={i.href} item={i} />
        ))}
      </div>
    </div>
  )
}

export default function ResourcesPage() {
  return (
    <ResearchShell
      path="/resources"
      title="Media Planning Resources: Research, Guides and Tool Comparisons | Halliard"
      description="Halliard's resources for media planners and buyers: original research from the Halliard Panel, the media planning guide, templates, buyer's guides and comparisons."
      eyebrow={
        <>
          <Library className="h-4 w-4" aria-hidden />
          Resources
        </>
      }
      heading={
        <>
          Everything we publish for <Accent>media planners.</Accent>
        </>
      }
      intro="Original research from the Halliard Panel, guides and templates, and honest comparisons of the tools you might use instead of us."
    >
      <section className="pb-20 sm:pb-28">
        <Container className="max-w-6xl space-y-16">
          <Group
            title="Research"
            body="What American viewers and listeners actually do, from Halliard's own survey panel."
            items={RESEARCH}
            href={REPORTS.length ? RESEARCH_PATH : undefined}
          />
        </Container>
      </section>
      <section className="py-20 sm:py-28" style={SOFT_BAND}>
        <Container className="max-w-6xl space-y-16">
          {GROUPS.map(g => (
            <Group key={g.title} title={g.title} body={g.body} items={g.items} />
          ))}
        </Container>
      </section>
    </ResearchShell>
  )
}

;(ResourcesPage as any).disableNavbar = true
;(ResourcesPage as any).fullWidth = true
;(ResourcesPage as any).siteBg = true
