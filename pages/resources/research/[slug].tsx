import Link from 'next/link'
import React from 'react'
import type { GetStaticPaths, GetStaticProps } from 'next'
import { AlertTriangle, ArrowRight, BarChart3, Quote } from 'lucide-react'
import { Container } from '../../../components/mmm/Container'
import { SOFT_BAND, SectionHeading } from '../../../components/landing/kit'
import { ResearchShell } from '../../../components/research/ResearchShell'
import { ResearchChartFigure } from '../../../components/research/Chart'
import {
  PANEL_NAME,
  PRESS_EMAIL,
  RESEARCH_PATH,
  REPORTS,
  SITE_URL,
  chartImagePath,
  citation,
  findReport,
  reportPath,
  reportUrl,
} from '../../../lib/research/reports'
import type { ResearchReport } from '../../../lib/research/types'

// One Halliard Panel report: the headline number first, the findings as
// sentences that can be quoted on their own, a chart and data table for each,
// then the method and how to cite it. Everything comes from the report's entry
// in lib/research/reports.ts.

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: REPORTS.map(r => ({ params: { slug: r.slug } })),
  // The sample report is built on request when developing; findReport never returns it in production.
  fallback: 'blocking',
})

export const getStaticProps: GetStaticProps<{ report: ResearchReport }> = async ({ params }) => {
  const report = findReport(String(params?.slug ?? ''))
  return report ? { props: { report } } : { notFound: true }
}

function datasetSchema(r: ResearchReport) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: r.title,
    description: r.description,
    url: reportUrl(r),
    datePublished: r.published,
    dateModified: r.updated,
    creator: { '@type': 'Organization', name: 'Halliard', url: SITE_URL },
    measurementTechnique: 'Online survey of U.S. adults, weighted to Census Bureau population figures',
    variableMeasured: r.charts.map(c => c.title),
    isAccessibleForFree: true,
    license: 'https://creativecommons.org/licenses/by/4.0/',
    image: r.charts[0] ? `${SITE_URL}${chartImagePath(r, r.charts[0])}` : undefined,
  }
}

export default function ResearchReportPage({ report }: { report: ResearchReport }) {
  const path = reportPath(report)
  const first = report.charts[0]
  return (
    <ResearchShell
      path={path}
      title={`${report.title} | ${PANEL_NAME} Research`}
      description={report.description}
      noindex={report.sample}
      ogImage={first ? chartImagePath(report, first) : undefined}
      schema={report.sample ? undefined : datasetSchema(report)}
      eyebrow={
        <>
          <BarChart3 className="h-4 w-4" aria-hidden />
          {PANEL_NAME} · {report.dataDate}
        </>
      }
      heading={report.title}
      intro={
        <>
          <p className="font-display text-2xl tracking-tight text-primary sm:text-3xl">{report.headline}</p>
          <p className="mt-6">{report.intro}</p>
        </>
      }
    >
      {report.sample ? (
        <Container className="max-w-4xl pb-8">
          <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 text-red-800">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
            <p>
              <strong>Sample page with made-up numbers.</strong> It shows the layout of a {PANEL_NAME} report and exists only on development builds. Nothing here is survey data.
            </p>
          </div>
        </Container>
      ) : null}

      <section className="pb-16 sm:pb-20">
        <Container className="max-w-4xl">
          <h2 className="font-display text-2xl tracking-tight text-slate-900 sm:text-3xl">Key findings</h2>
          <ol className="mt-6 space-y-4">
            {report.findings.map((f, i) => (
              <li key={i} className="flex gap-4 rounded-2xl border border-tint bg-white p-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-tint font-semibold text-primary">{i + 1}</span>
                <p className="text-lg text-slate-800">
                  {f.text}
                  {f.chartId ? (
                    <>
                      {' '}
                      <a href={`#${f.chartId}`} className="whitespace-nowrap text-sm font-semibold text-primary hover:underline">
                        See the chart
                      </a>
                    </>
                  ) : null}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-16 sm:py-20" style={SOFT_BAND}>
        <Container className="max-w-4xl space-y-8">
          {report.charts.map(c => (
            <ResearchChartFigure key={c.id} report={report} chart={c} />
          ))}
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="max-w-4xl">
          <SectionHeading eyebrow="Method" title="How this survey was done" />
          <dl className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-tint bg-white p-5">
              <dt className="text-sm text-slate-500">Adults surveyed</dt>
              <dd className="mt-1 font-display text-2xl text-slate-900">{report.method.sample.toLocaleString('en-US')}</dd>
            </div>
            <div className="rounded-2xl border border-tint bg-white p-5">
              <dt className="text-sm text-slate-500">In the field</dt>
              <dd className="mt-1 font-display text-xl text-slate-900">{report.method.fielded}</dd>
            </div>
            <div className="rounded-2xl border border-tint bg-white p-5">
              <dt className="text-sm text-slate-500">Recruited through</dt>
              <dd className="mt-1 font-display text-xl text-slate-900">{report.method.sources}</dd>
            </div>
          </dl>
          <div className="mt-6 space-y-3 text-slate-700">
            <p>
              U.S. adults answered online. Answers that failed our quality checks were removed, and the rest were weighted to Census Bureau figures for age, sex, region and education. Shares are of the weighted total; the base under each chart says who was asked.
            </p>
            {report.method.notes?.map(n => <p key={n}>{n}</p>)}
            <p>
              <Link href={`${RESEARCH_PATH}/methodology`} className="inline-flex items-center gap-1 font-semibold text-primary hover:underline">
                The full method: checks, weighting and limits
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20" style={SOFT_BAND}>
        <Container className="max-w-4xl">
          <div className="rounded-2xl border border-tint bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary">
              <Quote className="h-4 w-4" aria-hidden />
              How to cite this
            </div>
            <p className="mt-3 rounded-xl bg-slate-50 p-4 font-mono text-sm text-slate-800">{citation(report)}</p>
            <p className="mt-4 text-slate-700">
              Any number here is free to use with credit to the {PANEL_NAME} and a link to this page. For a breakdown we haven&rsquo;t published, or to talk to someone about the findings, email{' '}
              <a href={`mailto:${PRESS_EMAIL}`} className="font-semibold text-primary hover:underline">
                {PRESS_EMAIL}
              </a>
              .
            </p>
          </div>
        </Container>
      </section>
    </ResearchShell>
  )
}

;(ResearchReportPage as any).disableNavbar = true
;(ResearchReportPage as any).fullWidth = true
;(ResearchReportPage as any).siteBg = true
