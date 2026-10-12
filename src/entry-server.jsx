// Server entry used only at build time by scripts/prerender.mjs.
// Renders a route to a static HTML string plus the head tags that
// react-helmet-async collected for it. Not shipped to the browser.
import React from 'react'
import { PassThrough } from 'node:stream'
import { renderToPipeableStream } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { HelmetProvider } from 'react-helmet-async'
import App from './App'

export { siteRoutes, SITE_URL } from './siteRoutes'

export function render(url) {
  return new Promise((resolve, reject) => {
    const helmetContext = {}
    const chunks = []
    const sink = new PassThrough()
    sink.on('data', (c) => chunks.push(c))
    sink.on('end', () => resolve({ html: Buffer.concat(chunks).toString('utf8'), helmet: helmetContext.helmet }))
    sink.on('error', reject)

    const { pipe } = renderToPipeableStream(
      <React.StrictMode>
        <HelmetProvider context={helmetContext}>
          <StaticRouter location={url}>
            <App />
          </StaticRouter>
        </HelmetProvider>
      </React.StrictMode>,
      {
        // Wait for every lazy route / Suspense boundary to resolve so the
        // output is complete HTML rather than a fallback plus patch scripts.
        onAllReady() { pipe(sink) },
        onShellError(err) { reject(err) },
        onError(err) { reject(err) },
      },
    )
  })
}
