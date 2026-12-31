import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Download, MoveHorizontal, Pause, Play, ShieldCheck } from 'lucide-react'
import { mountGlobe } from '../lib/globe'
import './Hero.css'

function Atlas() {
  const canvas = useRef(null)
  const globe = useRef(null)
  const [paused, setPaused] = useState(true)
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setPaused(preference.matches)
    globe.current = mountGlobe(canvas.current)
    sync()
    preference.addEventListener('change', sync)
    return () => {
      preference.removeEventListener('change', sync)
      globe.current.destroy()
    }
  }, [])
  useEffect(() => globe.current.setPaused(paused), [paused])
  return (
    <div className="atlas">
      <canvas
        ref={canvas}
        tabIndex={0}
        role="img"
        aria-label="Illustration of global routes from Raleigh, North Carolina. Drag or use left and right arrows to rotate."
      />
      <div className="atlas-tools">
        <span>
          <MoveHorizontal size={16} /> Drag to rotate
        </span>
        <button
          type="button"
          aria-label={paused ? 'Play globe animation' : 'Pause globe animation'}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={15} fill="currentColor" /> : <Pause size={15} fill="currentColor" />}
        </button>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="world-hero">
      <div className="frame hero-layout">
        <div className="hero-message">
          <p className="kicker">
            <ShieldCheck size={18} /> Veteran-owned federal prime
          </p>
          <h1>
            Federal contracting
            <br /> from requirement
            <br /> <span>to delivery.</span>
          </h1>
          <p className="hero-lead">
            Gridstream manages logistics, sourcing, engineering, and program oversight for federal
            agencies. One prime contractor stays accountable from start to finish.
          </p>
          <div className="actions">
            <Link to="/contact" className="glass-button-primary">
              Start a conversation <ArrowUpRight size={18} />
            </Link>
            <a href="/Gridstream-Capabilities-Statement.pdf" className="glass-button-secondary" download>
              Capabilities statement <Download size={17} />
            </a>
          </div>
        </div>
        <Atlas />
      </div>
      <div className="registry">
        <dl className="frame">
          <div>
            <dt>Headquarters</dt>
            <dd>Raleigh, NC</dd>
          </div>
          <div>
            <dt>CAGE</dt>
            <dd>12H34</dd>
          </div>
          <div>
            <dt>UEI</dt>
            <dd>TW2PWH3N98N7</dd>
          </div>
          <div>
            <dt>Certifications</dt>
            <dd>
              SDVOSB <b>·</b> VOSB <b>·</b> NC HUB
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
