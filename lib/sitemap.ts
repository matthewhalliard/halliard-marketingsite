// The pages search engines should index, by the address each one names as
// canonical. Add a page here when it ships.
//
// Left out on purpose: /plan and the pages under it (copies kept for ads, whose
// canonical is the unprefixed address), and /demo, /trytoday and /admin, which
// ask not to be indexed.
import { REPORTS, RESEARCH_PATH, reportPath } from './research/reports'

export const SITE_URL = 'https://www.halliardmedia.com'

export const SITEMAP_PATHS = [
  '/',
  '/planning',
  '/media-planning',
  '/media-planning-software',
  '/media-planning-tool',
  '/audit',
  '/google-ads-management-pricing',
  '/facebook-ads-for-small-business',
  '/streaming-tv-advertising',
  '/agencies',
  '/compare/mai',
  '/how-it-works',
  '/sample',
  '/pricing',
  '/buying-desk',
  '/buying-desk/how-it-works',
  '/buying-desk/running',
  '/plan/import-audience',
  '/compare/bionic',
  '/compare/camphouse',
  '/compare/guideline-mediatools',
  '/compare/mediaocean',
  '/compare/nielsen-media-impact',
  '/solutions/independent-agencies',
  '/solutions/in-house',
  '/mmm',
  '/brand-studies',
  '/incrementality-testing',
  '/guide/media-planning-guide',
  '/media-planning-templates',
  '/best/media-planning-software-for-independent-agencies',
  '/best/reach-and-frequency-planning-tools',
  '/best/media-buying-platforms-for-small-agencies',
  '/best/streaming-tv-advertising-platforms-for-small-business',
  '/manifesto/the-independents-agent',
  '/resources',
  `${RESEARCH_PATH}/methodology`,
  // The research index asks not to be indexed until the first report is out.
  ...(REPORTS.length ? [RESEARCH_PATH, ...REPORTS.map(reportPath)] : []),
  '/docs/chatgpt-claude',
  '/support',
  '/privacy',
  '/accessibility',
  '/terms',
]

export function sitemapXml(): string {
  const urls = SITEMAP_PATHS.map(
    (path) => `  <url><loc>${SITE_URL}${path === '/' ? '/' : path}</loc></url>`,
  ).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
}
