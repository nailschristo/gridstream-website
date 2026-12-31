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

      <section className="subhero">
        <div className="frame">
          <p className="eyeline">Error 404 · Route Not Found</p>
          <h1>This page is <span className="text-primary-green">off the grid.</span></h1>
          <p className="chapter-sub">
            The address you requested doesn&apos;t exist or has moved. Head back to the home page, or get in touch and we&apos;ll point you in the right direction.
          </p>
          <div className="actions mt-10">
            <Link to="/" className="glass-button-primary">Back to home</Link>
            <Link to="/contact" className="glass-button-secondary">Contact us</Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default NotFound
