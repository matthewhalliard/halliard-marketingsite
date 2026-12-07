import React from 'react'
import satori from 'satori'
import { Resvg } from '@resvg/resvg-js'
import { readFileSync } from 'fs'
import { join } from 'path'
import type { ResearchChart, ResearchReport } from './types'
import { formatValue, reportPath, sourceLine } from './reports'

// The shareable image of one chart: 1200 by 675 (drawn at twice that for sharp
// screens), the same numbers as the page, with the takeaway on top and the
// source printed at the bottom so the credit goes wherever the image goes.
// Rendered with Satori and Resvg, as the sample-plan image is.

export const IMAGE_WIDTH = 1200
export const IMAGE_HEIGHT = 675

const PRIMARY = 'rgb(38,50,133)'
const MUTED = 'rgba(38,50,133,0.35)'
const TRACK = '#F1F5F9'
const INK = '#0F172A'
const BODY = '#334155'
const QUIET = '#64748B'

let fonts: { name: string; data: Buffer; weight: 400 | 600 | 700; style: 'normal' }[] | null = null
function loadFonts() {
  if (!fonts) {
    const dir = join(process.cwd(), 'node_modules', '@fontsource', 'inter', 'files')
    fonts = [
      { name: 'Inter', data: readFileSync(join(dir, 'inter-latin-400-normal.woff')), weight: 400, style: 'normal' },
      { name: 'Inter', data: readFileSync(join(dir, 'inter-latin-600-normal.woff')), weight: 600, style: 'normal' },
      { name: 'Inter', data: readFileSync(join(dir, 'inter-latin-700-normal.woff')), weight: 700, style: 'normal' },
    ]
  }
  return fonts
}

const scaleOf = (chart: ResearchChart) => chart.max ?? Math.max(...chart.data.map(d => d.value), 1)

function Bars({ chart }: { chart: ResearchChart }) {
  const max = scaleOf(chart)
  const rowHeight = Math.min(56, Math.floor(300 / chart.data.length))
  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      {chart.data.map(d => (
        <div key={d.label} style={{ display: 'flex', alignItems: 'center', height: rowHeight }}>
          <div style={{ display: 'flex', width: 360, fontSize: 22, color: d.highlight ? INK : BODY, fontWeight: d.highlight ? 600 : 400, paddingRight: 20 }}>
            {d.label}
          </div>
          <div style={{ display: 'flex', flex: 1, height: rowHeight * 0.62, backgroundColor: TRACK, borderRadius: 8 }}>
            <div style={{ display: 'flex', width: `${Math.max((d.value / max) * 100, 1)}%`, height: '100%', backgroundColor: d.highlight ? PRIMARY : MUTED, borderRadius: 8 }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', width: 100, fontSize: 24, fontWeight: d.highlight ? 700 : 600, color: d.highlight ? PRIMARY : BODY }}>
            {formatValue(d.value, chart.unit, chart.decimals)}
          </div>
        </div>
      ))}
    </div>
  )
}

function Columns({ chart }: { chart: ResearchChart }) {
  const max = scaleOf(chart)
  const plot = 230
  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', height: plot + 36, borderBottom: '2px solid #E2E8F0' }}>
        {chart.data.map(d => (
          <div key={d.label} style={{ display: 'flex', flex: 1, flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%' }}>
            <div style={{ display: 'flex', fontSize: 24, fontWeight: d.highlight ? 700 : 600, color: d.highlight ? PRIMARY : BODY, marginBottom: 6 }}>
              {formatValue(d.value, chart.unit, chart.decimals)}
            </div>
            <div style={{ display: 'flex', width: 110, height: Math.max((d.value / max) * plot, 2), backgroundColor: d.highlight ? PRIMARY : MUTED, borderTopLeftRadius: 8, borderTopRightRadius: 8 }} />
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', marginTop: 10 }}>
        {chart.data.map(d => (
          <div key={d.label} style={{ display: 'flex', flex: 1, justifyContent: 'center', textAlign: 'center', fontSize: 20, color: d.highlight ? INK : QUIET, fontWeight: d.highlight ? 600 : 400 }}>
            {d.label}
          </div>
        ))}
      </div>
    </div>
  )
}

function ChartCard({ report, chart }: { report: ResearchReport; chart: ResearchChart }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: IMAGE_WIDTH, height: IMAGE_HEIGHT, backgroundColor: '#FFFFFF', padding: '48px 64px 36px', fontFamily: 'Inter', position: 'relative' }}>
      <div style={{ display: 'flex', fontSize: 18, fontWeight: 700, letterSpacing: 2, color: PRIMARY, textTransform: 'uppercase' }}>
        {chart.title}
      </div>
      <div style={{ display: 'flex', marginTop: 12, fontSize: 38, fontWeight: 700, lineHeight: 1.2, color: INK }}>{chart.takeaway}</div>
      <div style={{ display: 'flex', flex: 1, alignItems: 'center', marginTop: 24 }}>
        {chart.kind === 'bar' ? <Bars chart={chart} /> : <Columns chart={chart} />}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 20, paddingTop: 16, borderTop: '1px solid #E2E8F0' }}>
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0, paddingRight: 32 }}>
          <div style={{ display: 'flex', fontSize: 18, fontWeight: 600, color: BODY }}>Source: {sourceLine(report)}</div>
          <div style={{ display: 'flex', fontSize: 15, color: QUIET, marginTop: 4 }}>{chart.base}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', flexShrink: 0 }}>
          <div style={{ display: 'flex', fontSize: 24, fontWeight: 700, color: PRIMARY }}>Halliard</div>
          <div style={{ display: 'flex', fontSize: 15, color: QUIET }}>halliardmedia.com{reportPath(report)}</div>
        </div>
      </div>
      {report.sample ? (
        <div style={{ display: 'flex', position: 'absolute', top: 260, left: 300, transform: 'rotate(-14deg)', fontSize: 96, fontWeight: 700, color: 'rgba(220,38,38,0.22)', letterSpacing: 8 }}>
          SAMPLE DATA
        </div>
      ) : null}
    </div>
  )
}

/** The chart as a PNG, ready to serve or save. */
export async function renderChartImage(report: ResearchReport, chart: ResearchChart): Promise<Buffer> {
  const svg = await satori(<ChartCard report={report} chart={chart} />, {
    width: IMAGE_WIDTH,
    height: IMAGE_HEIGHT,
    fonts: loadFonts(),
  })
  return new Resvg(svg, { fitTo: { mode: 'width', value: IMAGE_WIDTH * 2 } }).render().asPng()
}
