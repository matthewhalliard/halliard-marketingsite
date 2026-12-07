import React, { useState } from 'react'
import { Check, Code2, Download } from 'lucide-react'
import type { ResearchChart, ResearchReport } from '@/lib/research/types'
import { SITE_URL, chartImagePath, formatValue, reportUrl, sourceLine } from '@/lib/research/reports'

// One chart from a research report, drawn in HTML so it is sharp at any size
// and its numbers are real text. Under it: the same numbers as a table (for
// screen readers, search engines and writers who want the exact figure), the
// question as asked, the base, the source, and the shareable image with an
// embed code that links back to the report.

const scaleOf = (chart: ResearchChart) => chart.max ?? Math.max(...chart.data.map(d => d.value), 1)

function Bars({ chart }: { chart: ResearchChart }) {
  const max = scaleOf(chart)
  return (
    <div className="space-y-3">
      {chart.data.map(d => (
        <div key={d.label} className="grid grid-cols-1 gap-1 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] sm:items-center sm:gap-4">
          <span className={`text-sm ${d.highlight ? 'font-semibold text-slate-900' : 'text-slate-700'}`}>{d.label}</span>
          <div className="flex items-center gap-3">
            <div className="h-7 flex-1 rounded-md bg-slate-100">
              <div
                className={`h-full rounded-md ${d.highlight ? 'bg-primary' : 'bg-primary/35'}`}
                style={{ width: `${Math.max((d.value / max) * 100, 1)}%` }}
              />
            </div>
            <span className={`w-14 shrink-0 text-right text-sm tabular-nums ${d.highlight ? 'font-semibold text-primary' : 'text-slate-700'}`}>
              {formatValue(d.value, chart.unit, chart.decimals)}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

function Columns({ chart }: { chart: ResearchChart }) {
  const max = scaleOf(chart)
  return (
    <div>
      <div className="flex h-56 items-end gap-2 border-b border-slate-200 sm:gap-4">
        {chart.data.map(d => (
          <div key={d.label} className="flex h-full flex-1 flex-col items-center justify-end">
            <span className={`mb-1 text-sm tabular-nums ${d.highlight ? 'font-semibold text-primary' : 'text-slate-700'}`}>
              {formatValue(d.value, chart.unit, chart.decimals)}
            </span>
            <div
              className={`w-full max-w-[4.5rem] rounded-t-md ${d.highlight ? 'bg-primary' : 'bg-primary/35'}`}
              style={{ height: `${Math.max((d.value / max) * 100, 1)}%` }}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-2 sm:gap-4">
        {chart.data.map(d => (
          <span key={d.label} className={`flex-1 text-center text-xs sm:text-sm ${d.highlight ? 'font-semibold text-slate-900' : 'text-slate-600'}`}>
            {d.label}
          </span>
        ))}
      </div>
      {chart.max ? <p className="mt-2 text-xs text-slate-500">Scale runs to {formatValue(chart.max, chart.unit)}.</p> : null}
    </div>
  )
}

/** The HTML a site pastes to show the chart. The image links to the report, so every copy is a link back. */
export function embedCode(report: ResearchReport, chart: ResearchChart): string {
  const img = `${SITE_URL}${chartImagePath(report, chart)}`
  const alt = chart.takeaway.replace(/"/g, '&quot;')
  return `<a href="${reportUrl(report)}#${chart.id}"><img src="${img}" alt="${alt}" width="1200" height="675" style="max-width:100%;height:auto" /></a>\n<p>Source: <a href="${reportUrl(report)}">${sourceLine(report)}</a></p>`
}

export function ResearchChartFigure({ report, chart }: { report: ResearchReport; chart: ResearchChart }) {
  const [copied, setCopied] = useState(false)
  const image = chartImagePath(report, chart)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(embedCode(report, chart))
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <figure id={chart.id} className="scroll-mt-28 rounded-2xl border border-tint bg-white p-6 sm:p-8">
      <figcaption>
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">{chart.title}</p>
        <p className="mt-2 font-display text-2xl tracking-tight text-slate-900">{chart.takeaway}</p>
      </figcaption>

      <div className="mt-8" aria-hidden>
        {chart.kind === 'bar' ? <Bars chart={chart} /> : <Columns chart={chart} />}
      </div>

      <table className="mt-8 w-full text-left text-sm">
        <caption className="sr-only">{chart.title}</caption>
        <thead>
          <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
            <th scope="col" className="py-2 font-semibold">Answer</th>
            <th scope="col" className="py-2 text-right font-semibold">{chart.unit === 'percent' ? 'Share' : 'Value'}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {chart.data.map(d => (
            <tr key={d.label}>
              <th scope="row" className="py-2 font-normal text-slate-700">{d.label}</th>
              <td className="py-2 text-right tabular-nums text-slate-900">{formatValue(d.value, chart.unit, chart.decimals)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <dl className="mt-6 space-y-1 text-sm text-slate-600">
        <div>
          <dt className="inline font-semibold text-slate-700">Question: </dt>
          <dd className="inline">&ldquo;{chart.question}&rdquo;</dd>
        </div>
        <div>
          <dt className="inline font-semibold text-slate-700">Base: </dt>
          <dd className="inline">{chart.base}</dd>
        </div>
        {chart.note ? (
          <div>
            <dt className="inline font-semibold text-slate-700">Note: </dt>
            <dd className="inline">{chart.note}</dd>
          </div>
        ) : null}
        <div>
          <dt className="inline font-semibold text-slate-700">Source: </dt>
          <dd className="inline">{sourceLine(report)}</dd>
        </div>
      </dl>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={image}
          download={`halliard-${report.slug}-${chart.id}.png`}
          className="inline-flex items-center gap-2 rounded-full border border-tint px-4 py-2 text-sm font-medium text-primary hover:bg-tint/40"
        >
          <Download className="h-4 w-4" aria-hidden />
          Download chart
        </a>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-2 rounded-full border border-tint px-4 py-2 text-sm font-medium text-primary hover:bg-tint/40"
        >
          {copied ? <Check className="h-4 w-4" aria-hidden /> : <Code2 className="h-4 w-4" aria-hidden />}
          {copied ? 'Embed code copied' : 'Copy embed code'}
        </button>
      </div>
    </figure>
  )
}
