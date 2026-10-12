// Post-build prerender.
//
// Runs after `vite build` (client) and `vite build --ssr` (server bundle):
//   1. renders every route in src/siteRoutes.js to static HTML, injecting the
//      page's react-helmet-async head tags and body markup into dist/index.html
//   2. writes dist/_redirects so Netlify maps /about -> /about.html (200) and
//      serves unknown paths from 404.html with a real 404 status
//   3. writes dist/sitemap.xml with <lastmod> taken from each page's last git
//      commit (falls back to today if git history is unavailable)
//   4. removes the temporary dist/server bundle
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { pathToFileURL, fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const serverDir = resolve(dist, 'server')

const { render, siteRoutes, SITE_URL } = await import(pathToFileURL(resolve(serverDir, 'entry-server.js')).href)

const template = await readFile(resolve(dist, 'index.html'), 'utf8')
for (const marker of ['<!--app-head-->', '<!--app-html-->']) {
  if (!template.includes(marker)) throw new Error(`index.html is missing the ${marker} marker`)
}

const today = new Date().toISOString().slice(0, 10)
const lastmod = (sources = []) => {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...sources], { cwd: root, encoding: 'utf8' }).trim()
    if (/^\d{4}-\d{2}-\d{2}$/.test(out)) return out
  } catch { /* no git (e.g. shallow CI clone) — fall through */ }
  return today
}

// 1. Render pages
for (const route of siteRoutes) {
  const { html, helmet } = await render(route.path)
  const head = [helmet.title, helmet.meta, helmet.link, helmet.script]
    .map((h) => h.toString().trim())
    .filter(Boolean)
    .join('\n    ')
  // Function replacers so `$` sequences in markup are never interpreted.
  const page = template
    .replace('<!--app-head-->', () => head)
    .replace('<!--app-html-->', () => html)
  const out = resolve(dist, route.outFile)
  await mkdir(dirname(out), { recursive: true })
  await writeFile(out, page)
  console.log(`prerendered ${route.path.padEnd(16)} -> ${route.outFile}`)
}

// 2. Netlify redirects
const redirects = []
for (const r of siteRoutes) {
  if (r.path === '/' || r.notFound) continue
  redirects.push(`${r.path}   /${r.outFile}   200`)
  redirects.push(`${r.path}/   /${r.outFile}   200`)
}
redirects.push('/*   /404.html   404')
await writeFile(resolve(dist, '_redirects'), redirects.join('\n') + '\n')

// 3. Sitemap
const urls = siteRoutes
  .filter((r) => r.sitemap)
  .map((r) => `  <url>
    <loc>${SITE_URL}${r.path === '/' ? '/' : r.path}</loc>
    <lastmod>${lastmod(r.sources)}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${r.priority ?? '0.5'}</priority>
  </url>`)
  .join('\n')
await writeFile(
  resolve(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)

// 4. Clean up
await rm(serverDir, { recursive: true, force: true })
console.log(`wrote _redirects and sitemap.xml (${siteRoutes.filter((r) => r.sitemap).length} urls)`)
