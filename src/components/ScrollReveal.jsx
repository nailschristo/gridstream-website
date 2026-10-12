import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Global scroll-reveal driver. Any element with `data-reveal` fades/rises in
// when it enters the viewport. Pages are lazy-loaded, so instead of a one-off
// scan on route change we watch the DOM and observe `data-reveal` nodes as
// they mount. Items can stagger via an inline `transitionDelay`.
const ScrollReveal = () => {
  const location = useLocation()

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const seen = new WeakSet()

    const io = reduce
      ? null
      : new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible')
                io.unobserve(entry.target)
              }
            })
          },
          { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
        )

    const scan = () => {
      document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach((el) => {
        if (seen.has(el)) return
        seen.add(el)
        if (reduce) el.classList.add('is-visible')
        else io.observe(el)
      })
    }

    scan()
    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })

    return () => { mo.disconnect(); io?.disconnect() }
  }, [location.pathname])

  return null
}

export default ScrollReveal
