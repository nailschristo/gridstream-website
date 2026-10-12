import React from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

// Catch-all for unknown URLs. Prerendered to dist/404.html so Netlify can
// return a real 404 status (see src/siteRoutes.js); also rendered client-side
// when a user navigates to a path that matches no route.
const NotFound = () => {
  return (
    <div>
      <Helmet>
        <title>Page Not Found | Gridstream</title>
        <meta name="description" content="The page you requested could not be found on gridstream.ai." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <section className="relative pt-36 pb-24 sm:pt-44 sm:pb-32 container-padding overflow-hidden">
        <div className="max-w-3xl mx-auto text-center">
          <div className="boot flex items-center justify-center gap-2.5 mb-6" style={{ animationDelay: '0.05s' }}>
            <span className="cursor-blink w-1.5 h-1.5 rounded-full bg-primary-green" style={{ boxShadow: '0 0 10px #48D8A0' }} />
            <span className="hud-label text-[11px]">Error 404 · Route Not Found</span>
          </div>
          <h1 className="boot hero-text font-display font-semibold leading-[1.02]" style={{ animationDelay: '0.16s' }}>
            This page is <span className="text-primary-green">off the grid.</span>
          </h1>
          <p className="boot text-base sm:text-lg text-dim max-w-xl mx-auto leading-relaxed mt-6" style={{ animationDelay: '0.3s' }}>
            The address you requested doesn&apos;t exist or has moved. Head back to the home page, or get in touch and we&apos;ll point you in the right direction.
          </p>
          <div className="boot flex flex-wrap justify-center gap-3 mt-10" style={{ animationDelay: '0.42s' }}>
            <Link to="/" className="glass-button-primary">Back to home</Link>
            <Link to="/contact" className="glass-button-secondary">Contact us</Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default NotFound
