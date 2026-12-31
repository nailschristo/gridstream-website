import React, { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import ScrollReveal from './components/ScrollReveal'
import { SHOW_AGENTIC, SHOW_AI_VISIBILITY, SHOW_SUPPORT } from './config'

// Route-level code splitting: each page ships as its own chunk, so a visitor
// only downloads the page they land on. Keep this table in step with
// src/siteRoutes.js, which drives prerendering and the sitemap.
const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Agentic = lazy(() => import('./pages/Agentic'))
const AIVisibility = lazy(() => import('./pages/AIVisibility'))
const Contact = lazy(() => import('./pages/Contact'))
const Support = lazy(() => import('./pages/Support'))
const SupportStatus = lazy(() => import('./pages/SupportStatus'))
const NotFound = lazy(() => import('./pages/NotFound'))

// Router and HelmetProvider are supplied by the caller: BrowserRouter in
// src/main.jsx, StaticRouter in src/entry-server.jsx (build-time prerender).
function App() {
  return (
    <>
      <ScrollToTop />
      <ScrollReveal />
      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="main" className="flex-grow">
          <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              {SHOW_AGENTIC && <Route path="/agentic" element={<Agentic />} />}
              {SHOW_AI_VISIBILITY && <Route path="/ai-visibility" element={<AIVisibility />} />}
              {SHOW_SUPPORT && <Route path="/support" element={<Support />} />}
              {SHOW_SUPPORT && <Route path="/support/status" element={<SupportStatus />} />}
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App
