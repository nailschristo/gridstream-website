// Build-time route manifest — the single list that scripts/prerender.mjs uses
// to render static HTML, write dist/_redirects and generate the sitemap.
//
// Keep it in step with the <Route> table in src/App.jsx. Feature flags are
// applied here too, so a disabled page is not prerendered or listed.
//
//   path     — URL path as served (no trailing slash)
//   outFile  — file written under dist/ (Netlify serves /about from about.html)
//   sitemap  — include in sitemap.xml (false for noindex / private pages)
//   sources  — repo files whose last git commit date becomes <lastmod>
//   notFound — rendered to 404.html and served with a 404 status
import { SHOW_AGENTIC, SHOW_AI_VISIBILITY, SHOW_SUPPORT } from './config'

export const SITE_URL = 'https://gridstream.ai'

export const siteRoutes = [
  {
    path: '/',
    outFile: 'index.html',
    sitemap: true,
    priority: '1.0',
    sources: ['src/pages/Home.jsx', 'src/components/Hero.jsx'],
  },
  {
    path: '/about',
    outFile: 'about.html',
    sitemap: true,
    priority: '0.8',
    sources: ['src/pages/About.jsx'],
  },
  ...(SHOW_AGENTIC
    ? [{
        path: '/agentic',
        outFile: 'agentic.html',
        sitemap: true,
        priority: '0.8',
        sources: ['src/pages/Agentic.jsx'],
      }]
    : []),
  ...(SHOW_AI_VISIBILITY
    ? [{
        path: '/ai-visibility',
        outFile: 'ai-visibility.html',
        sitemap: true,
        priority: '0.8',
        sources: ['src/pages/AIVisibility.jsx'],
      }]
    : []),
  {
    path: '/contact',
    outFile: 'contact.html',
    sitemap: true,
    priority: '0.8',
    sources: ['src/pages/Contact.jsx'],
  },
  ...(SHOW_SUPPORT
    ? [
        { path: '/support', outFile: 'support.html', sitemap: false, sources: ['src/pages/Support.jsx'] },
        { path: '/support/status', outFile: 'support/status.html', sitemap: false, sources: ['src/pages/SupportStatus.jsx'] },
      ]
    : []),
  // Any URL that matches no route above. Rendered once to 404.html, which the
  // generated _redirects serves with a real 404 status instead of a soft 404.
  { path: '/404', outFile: '404.html', sitemap: false, notFound: true, sources: ['src/pages/NotFound.jsx'] },
]
