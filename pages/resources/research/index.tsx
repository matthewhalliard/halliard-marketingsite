import Link from 'next/link'
import React from 'react'
import { ArrowRight, BarChart3, Mail } from 'lucide-react'
import { Container } from '../../../components/mmm/Container'
import { Accent, SOFT_BAND } from '../../../components/landing/kit'
import { ResearchShell } from '../../../components/research/ResearchShell'
import { PANEL_NAME, PRESS_EMAIL, RESEARCH_PATH, REPORTS, reportPath, servableReports } from '../../../lib/research/reports'
import type { ResearchReport } from '../../../lib/research/types'

// Every Halliard Panel report, with its headline number, and what a journalist
// needs: how to cite it, the method, and who to ask. Until the first report is
// published the page says so and asks not to be indexed.

export async function getStaticProps() {
  // The sample shows here when developing, never in production.
  return { props: { reports: servableReports() } }
}

function ReportCard({ report }: { report: ResearchReport }) {
  return (
    <Link href={reportPath(report)} className="group flex flex-col rounded-2xl border border-tint bg-white p-6 transition hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-wider text-primary">
        {report.sample ? 'Sample, not real data' : `${PANEL_NAME} · ${report.dataDate}`}
      </p>
      <h2 className="mt-2 font-display text-2xl tracking-tight text-slate-900 group-hover:text-primary">{report.title}</h2>
      <p className="mt-3 flex-1 text-lg text-slate-700">{report.headline}</p>
      <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
        Read the report
        <ArrowRight className="h-4 w-4" aria-hidden />
      </span>
    </Link>
  )
}

export default function ResearchIndex({ reports }: { reports: ResearchReport[] }) {
  const published = REPORTS.length > 0
  return (
    <ResearchShell
      path={RESEARCH_PATH}
      title="Halliard Panel Research: TV, Streaming and Media Habits | Halliard"
      description="Original research on what American viewers and listeners actually do, from the Halliard Panel. Free to cite, with the method and every question published."
      noindex={!published}
      eyebrow={
        <>
          <BarChart3 className="h-4 w-4" aria-hidden />
          Research
        </>
      }
      heading={
        <>
          What viewers and listeners <Accent>actually do.</Accent>
        </>
      }
      intro={`Original research from the ${PANEL_NAME}, Halliard's own survey of American adults. Every report publishes its method and the exact questions, and every number is free to cite.`}
    >
      <section className="pb-20 sm:pb-28">
        <Container className="max-w-5xl">
          {reports.length ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {reports.map(r => (
                <ReportCard key={r.slug} report={r} />
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-2xl rounded-2xl border border-tint bg-white p-8 text-center">
              <h2 className="font-display text-2xl tracking-tight text-slate-900">Our first report is on its way.</h2>
              <p className="mt-3 text-slate-700">
                It covers how Americans really watch TV. Until it is out, you can read how the panel works.
              </p>
            </div>
          )}
        </Container>
      </section>

      <section className="py-20 sm:py-28" style={SOFT_BAND}>
        <Container className="max-w-5xl">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-tint bg-white p-6">
              <h2 className="font-display text-xl tracking-tight text-slate-900">How the panel works</h2>
              <p className="mt-2 text-slate-700">Who answers, how answers are checked and weighted, and the limits of the numbers.</p>
              <Link href={`${RESEARCH_PATH}/methodology`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                Read the method
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <div className="rounded-2xl border border-tint bg-white p-6">
              <h2 className="font-display text-xl tracking-tight text-slate-900">Using our numbers</h2>
              <p className="mt-2 text-slate-700">
                Quote any figure with credit to the {PANEL_NAME} and a link to its report. Each chart has a download and an embed code.
              </p>
            </div>
            <div className="rounded-2xl border border-tint bg-white p-6">
              <h2 className="font-display text-xl tracking-tight text-slate-900">For journalists</h2>
              <p className="mt-2 text-slate-700">For a breakdown we haven&rsquo;t published, or someone to talk to about the findings, email us.</p>
              <a href={`mailto:${PRESS_EMAIL}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                <Mail className="h-4 w-4" aria-hidden />
                {PRESS_EMAIL}
              </a>
            </div>
          </div>
        </Container>
      </section>
    </ResearchShell>
  )
}

;(ResearchIndex as any).disableNavbar = true
;(ResearchIndex as any).fullWidth = true
;(ResearchIndex as any).siteBg = true
