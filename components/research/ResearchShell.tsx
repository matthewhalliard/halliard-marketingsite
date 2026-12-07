import Head from 'next/head'
import React from 'react'
import { Container } from '../mmm/Container'
import { ClosingCta, HeroBackdrop, LandingHeader, useLandingAttribution } from '../landing/kit'
import { SITE_URL } from '@/lib/research/reports'

// The frame every /resources page shares: header, hero, the page, and the
// closing call to action. Pages that hold sample data pass noindex.

export function ResearchShell({
  path,
  title,
  description,
  eyebrow,
  heading,
  intro,
  noindex = false,
  ogImage,
  schema,
  children,
}: {
  path: string
  title: string
  description: string
  eyebrow: React.ReactNode
  heading: React.ReactNode
  intro?: React.ReactNode
  noindex?: boolean
  /** Path of the social preview image, when the page has its own. */
  ogImage?: string
  schema?: object
  children: React.ReactNode
}) {
  const url = `${SITE_URL}${path}`
  const { href, track } = useLandingAttribution(path)
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link key="canonical" rel="canonical" href={url} />
        {noindex ? <meta name="robots" content="noindex, nofollow" /> : null}
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={url} />
        {ogImage ? <meta property="og:image" content={`${SITE_URL}${ogImage}`} /> : null}
        {ogImage ? <meta name="twitter:card" content="summary_large_image" /> : null}
        {schema ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /> : null}
      </Head>
      <LandingHeader href={href} cta="Start planning free" onClick={() => track('header')} />
      <main>
        <section className="relative">
          <HeroBackdrop />
          <Container className="relative max-w-6xl pt-32 pb-12 lg:pt-40">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-tint px-4 py-1.5 text-sm font-medium text-primary">{eyebrow}</p>
              <h1 className="font-display text-4xl font-medium tracking-tight text-slate-900 sm:text-5xl">{heading}</h1>
              {intro ? <div className="mx-auto mt-6 max-w-2xl text-lg tracking-tight text-slate-700">{intro}</div> : null}
            </div>
          </Container>
        </section>
        {children}
        <ClosingCta
          title="Plan your next campaign in Halliard."
          subtitle="Reach and frequency modelled for every line."
          cta="Start planning free"
          href={href}
          onClick={() => track('closing')}
        />
      </main>
    </>
  )
}
