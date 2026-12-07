import Head from 'next/head'
import React from 'react'
import { ArrowRight, ListChecks } from 'lucide-react'
import { Container } from '../mmm/Container'
import { Button } from '../mmm/Button'
import { PixelViewContent } from '@/components/PixelViewContent'
import { ClosingCta, HeroBackdrop, LandingHeader, SOFT_BAND, SectionHeading, useLandingAttribution } from '../landing/kit'
import { Faq } from '../measurement/kit'

/**
 * A "best X for Y" roundup. Same rule as the compare pages: everything said
 * about another product comes from that company's own site, listed under the
 * tool with the date it was read, and where its site says nothing the page
 * says so. We make one of these tools, and every roundup says that up front
 * and says where the others are the better choice.
 */

export interface RoundupTool {
  id: string
  name: string
  /** Short name for "From X's own site" and "Halliard vs X" links. Defaults to name. */
  shortName?: string
  bestFor: string
  /** One cell per entry in Roundup.columns. A few words each. */
  cells: string[]
  summary: string
  strengths: string[]
  watchOut: string[]
  /** A Halliard vs X page, when there is one. */
  compare?: string
  sources: { label: string; href: string }[]
  checked: string
  ours?: boolean
}

export interface Roundup {
  slug: string
  title: string
  description: string
  updated: string
  heading: React.ReactNode
  intro: string
  /** Quick-picks columns after "Tool" and "Best for". */
  columns: string[]
  tools: RoundupTool[]
  chooseTitle: string
  choose: { title: string; body: string }[]
  faqTitle: string
  faq: { q: string; a: string }[]
  cta: string
  /** Where the page's buttons go, when not the planning sign-up. */
  ctaHref?: string
  closingTitle?: string
  closingSubtitle?: string
}

export function RoundupPage({ data }: { data: Roundup }) {
  const path = `/best/${data.slug}`
  const url = `https://www.halliardmedia.com${path}`
  const attribution = useLandingAttribution(path)
  const href = data.ctaHref ?? attribution.href
  const { track } = attribution
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ItemList',
        name: data.title,
        itemListElement: data.tools.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: data.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  }
  const count = data.tools.length

  return (
    <>
      <Head>
        <title>{data.title}</title>
        <meta name="description" content={data.description} />
        <link key="canonical" rel="canonical" href={url} />
        <meta property="og:title" content={data.title} />
        <meta property="og:description" content={data.description} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={url} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </Head>
      <LandingHeader href={href} cta={data.cta} onClick={() => track('header')} />
      <main>
        <PixelViewContent name={`best-${data.slug}`} category="roundup" />

        <section className="relative">
          <HeroBackdrop />
          <Container className="relative max-w-6xl pt-32 pb-14 lg:pt-40">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-tint px-4 py-1.5 text-sm font-medium text-primary">
                <ListChecks className="h-4 w-4" aria-hidden />
                Updated {data.updated}
              </p>
              <h1 className="font-display text-4xl font-medium tracking-tight text-slate-900 sm:text-6xl">{data.heading}</h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg tracking-tight text-slate-700">{data.intro}</p>
            </div>
          </Container>
        </section>

        <section className="pb-20 sm:pb-28">
          <Container className="max-w-6xl">
            <SectionHeading eyebrow="Quick picks" title={`All ${count} at a glance`} />
            <div className="mt-12 overflow-x-auto rounded-2xl border border-tint bg-white">
              <table className="w-full min-w-[720px] text-left text-sm sm:text-base">
                <thead>
                  <tr className="border-b border-tint text-xs uppercase tracking-wider text-slate-500">
                    <th scope="col" className="px-4 py-3 font-semibold">Tool</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Best for</th>
                    {data.columns.map(c => (
                      <th key={c} scope="col" className="px-4 py-3 font-semibold">{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.tools.map(t => (
                    <tr key={t.id}>
                      <th scope="row" className="px-4 py-3 align-top font-medium">
                        <a href={`#${t.id}`} className={t.ours ? 'text-primary hover:underline' : 'text-slate-900 hover:underline'}>
                          {t.name}
                        </a>
                      </th>
                      <td className="px-4 py-3 align-top text-slate-700">{t.bestFor}</td>
                      {t.cells.map((cell, i) => (
                        <td key={i} className="px-4 py-3 align-top text-slate-700">{cell}</td>
                      ))}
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
              {data.tools.map((t, i) => {
                const short = t.shortName ?? t.name
                return (
                  <article
                    key={t.id}
                    id={t.id}
                    className={`scroll-mt-28 rounded-2xl border bg-white p-6 sm:p-8 ${t.ours ? 'border-primary/40 shadow-lg shadow-primary/5' : 'border-tint'}`}
                  >
                    <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                      {i + 1} of {count}
                      {t.ours ? ' · We make this one' : ''}
                    </p>
                    <h2 className="mt-2 font-display text-2xl tracking-tight text-slate-900 sm:text-3xl">{t.name}</h2>
                    <p className="mt-1 text-slate-600">{t.bestFor}</p>
                    <p className="mt-4 text-lg text-slate-700">{t.summary}</p>
                    <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <List title="Where it is strong" items={t.strengths} dot="bg-primary" />
                      <List title="Watch out for" items={t.watchOut} dot="bg-slate-400" />
                    </div>
                    <p className="mt-6 text-sm text-slate-500">
                      {t.ours ? 'From our own pages' : `From ${short}'s own site`}, read {t.checked}:{' '}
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
                            Halliard vs {short}, line by line
                          </a>
                        </>
                      ) : null}
                    </p>
                  </article>
                )
              })}
            </div>
            <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-slate-500">
              If something here is out of date, <a href="/demo" className="underline hover:text-primary">tell us</a> and we will fix it.
            </p>
          </Container>
        </section>

        <section className="py-20 sm:py-28">
          <Container className="max-w-5xl">
            <SectionHeading eyebrow="How to choose" title={data.chooseTitle} />
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {data.choose.map(c => (
                <div key={c.title} className="rounded-2xl border border-tint bg-white p-6 sm:p-8">
                  <h3 className="font-display text-xl tracking-tight text-slate-900">{c.title}</h3>
                  <p className="mt-3 text-slate-700">{c.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 flex justify-center">
              <Button href={href} color="blue" className="px-6 py-3 text-base" onClick={() => track('choose')}>
                {data.cta}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
              </Button>
            </div>
          </Container>
        </section>

        <section className="py-20 sm:py-28" style={SOFT_BAND}>
          <Container className="max-w-6xl">
            <SectionHeading eyebrow="Questions" title={data.faqTitle} />
            <Faq items={data.faq} />
          </Container>
        </section>

        <ClosingCta
          title={data.closingTitle ?? 'Try it on a brief you already have.'}
          subtitle={data.closingSubtitle ?? 'See the plan before you decide.'}
          cta={data.cta}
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
