import type { ResearchChart, ResearchReport } from './types'
import { SAMPLE_REPORT } from './sample-report'
import { TV_VIEWING_REPORT } from './tv-viewing'

// Every published Halliard Panel report, newest first. A report goes here only
// with real, weighted numbers from Sounding, checked against the export. Its
// page, its shareable chart images and its sitemap entry all follow from this
// list. Empty until the first report is ready.
export const REPORTS: ResearchReport[] = [TV_VIEWING_REPORT]

export const SITE_URL = 'https://www.halliardmedia.com'
export const RESEARCH_PATH = '/resources/research'
export const PANEL_NAME = 'Halliard Panel'
/** Where journalists write for breakdowns and interviews. */
export const PRESS_EMAIL = 'support@halliardmedia.com'

/** The sample report is for checking the layout locally. It never exists in production. */
const SHOW_SAMPLE = process.env.NODE_ENV !== 'production'

/** Every report this build can serve: the published ones, plus the sample when developing. */
export function servableReports(): ResearchReport[] {
  return SHOW_SAMPLE ? [...REPORTS, SAMPLE_REPORT] : REPORTS
}

export function findReport(slug: string): ResearchReport | undefined {
  return servableReports().find(r => r.slug === slug)
}

export function findChart(slug: string, chartId: string): { report: ResearchReport; chart: ResearchChart } | undefined {
  const report = findReport(slug)
  const chart = report?.charts.find(c => c.id === chartId)
  return report && chart ? { report, chart } : undefined
}

export const reportPath = (r: ResearchReport) => `${RESEARCH_PATH}/${r.slug}`
export const reportUrl = (r: ResearchReport) => `${SITE_URL}${reportPath(r)}`
/** The shareable image for one chart. Served by /api/research-chart through a rewrite in next.config.js. */
export const chartImagePath = (r: ResearchReport, c: ResearchChart) => `${reportPath(r)}/${c.id}.png`

/** "Halliard Panel, November 2026" */
export const sourceLine = (r: ResearchReport) => `${PANEL_NAME}, ${r.dataDate}`

/** How to cite a report, word for word. */
export const citation = (r: ResearchReport) => `Halliard, "${r.title}," ${PANEL_NAME} survey, ${r.dataDate}. ${reportUrl(r)}`

export function formatValue(value: number, unit: ResearchChart['unit'], decimals = false): string {
  const n = decimals ? value.toFixed(1) : Math.round(value).toLocaleString('en-US')
  return unit === 'percent' ? `${n}%` : n
}
