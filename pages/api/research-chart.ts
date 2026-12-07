import type { NextApiRequest, NextApiResponse } from 'next'
import { findChart } from '../../lib/research/reports'
import { renderChartImage } from '../../lib/research/chart-image'

// The shareable image of one research chart. Reached as
// /resources/research/<report>/<chart>.png through a rewrite in next.config.js,
// so the address people embed is a plain image URL on the report's own path.
// Only charts in published reports are served (plus the sample, when developing).

export const config = { api: { responseLimit: '2mb' } }

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const slug = String(req.query.slug ?? '')
  const chartId = String(req.query.chart ?? '').replace(/\.png$/, '')
  const found = findChart(slug, chartId)
  if (!found) {
    res.status(404).send('No such chart')
    return
  }
  try {
    const png = await renderChartImage(found.report, found.chart)
    res.setHeader('Content-Type', 'image/png')
    // The numbers only change when the report is republished, which redeploys the site.
    res.setHeader('Cache-Control', found.report.sample ? 'no-store' : 'public, max-age=86400, s-maxage=31536000, stale-while-revalidate=86400')
    res.setHeader('Content-Disposition', `inline; filename="halliard-${slug}-${chartId}.png"`)
    res.status(200).send(png)
  } catch (err) {
    console.error('[research-chart] render failed', err)
    res.status(500).send('Could not draw this chart')
  }
}
