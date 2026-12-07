// The shape of a Halliard Panel research report. The report page, its charts,
// the data tables under them and the shareable chart images are all drawn from
// this one object, so a number can't say one thing on the page and another on
// the image.

/** How a chart's values read. `percent` values are 0 to 100. */
export type ChartUnit = 'percent' | 'number'

/**
 * `bar`: horizontal bars, for categories with long labels (answers to a question).
 * `column`: vertical bars, for an ordered scale (age bands, days a week).
 */
export type ChartKind = 'bar' | 'column'

export interface ChartDatum {
  label: string
  value: number
  /** Draw this bar in the brand colour; the rest are muted. Use it for the bar the takeaway is about. */
  highlight?: boolean
}

export interface ResearchChart {
  /** Used in the chart's anchor and image address: lowercase words and hyphens. */
  id: string
  kind: ChartKind
  unit: ChartUnit
  /** What the chart shows, plainly: "What viewers do when the ads come on". */
  title: string
  /** The one sentence a writer would quote. Printed on the shareable image. */
  takeaway: string
  data: ChartDatum[]
  /** Who the numbers are about, with the base: "Adults who watch TV channels, weighted. 1,204 people." */
  base: string
  /** The question exactly as asked. */
  question: string
  /** Anything a reader needs to read the chart right: "People could choose more than one answer." */
  note?: string
  /** Values to one decimal place instead of whole numbers. */
  decimals?: boolean
  /** Top of the scale, when there is a natural one: 7 for days a week, 100 for a share of everyone. Defaults to the largest value. */
  max?: number
}

export interface ResearchFinding {
  /** One sentence that can be quoted on its own. */
  text: string
  /** The chart that shows it, if any. */
  chartId?: string
}

export interface ResearchReport {
  /** Address under /resources/research. No dates: a refresh keeps the links the page has earned. */
  slug: string
  /** The page title and the research name in "cite as". */
  title: string
  description: string
  /** The headline number, as a sentence. The first thing on the page. */
  headline: string
  intro: string
  findings: ResearchFinding[]
  charts: ResearchChart[]
  /** When the answers were collected, as people say it: "November 2026". Shown in the source line. */
  dataDate: string
  /** ISO date the page was first published, and last updated. */
  published: string
  updated: string
  method: {
    /** Complete responses kept after quality checks. */
    sample: number
    /** "November 12 to 26, 2026" */
    fielded: string
    /** Where respondents came from: "the Halliard Panel and Prolific". */
    sources: string
    /** Anything specific to this survey that the methodology page doesn't cover. */
    notes?: string[]
  }
  /** Demo data for checking the layout. Never listed, indexed or served in production. */
  sample?: boolean
}
