import React from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { GraduationCap, Shield, ShieldCheck, Wrench, BarChart3, Award, Landmark, BookOpen, Star, Package, Code2, Radar } from 'lucide-react'
import Hero from '../components/Hero'
import SectionHeader from '../components/SectionHeader'
import AgentMesh from '../components/AgentMesh'
import { SHOW_AGENTIC, SHOW_AI_VISIBILITY } from '../config'

const Home = () => {
  const services = [
    {
      title: 'Training & Graphic Design',
      description: 'Online training modules, instructional design, and visual communications — built for federal workforce learning programs, agency outreach, and policy rollouts.',
      icon: GraduationCap
    },
    {
      title: 'Engineering',
      description: 'Civil, mechanical, and systems engineering contract execution supporting federal agency infrastructure and mission requirements.',
      icon: Wrench
    },
    {
      title: 'Logistics',
      description: 'Supply chain management, transportation coordination, and distribution support ensuring mission-critical materials reach their destination.',
      icon: Shield
    },
    {
      title: 'Material Sourcing',
      description: 'Procurement of tactical equipment, fuel, and mission-critical materials to meet federal and defense agency requirements.',
      icon: Package
    },
    {
      title: 'Program Management',
      description: 'End-to-end contract execution, oversight, and delivery management ensuring performance, compliance, and mission success.',
      icon: BarChart3
    },
    {
      title: 'Software & Implementation',
      description: 'Custom software development, systems integration, and implementation services supporting federal modernization and mission requirements.',
      icon: Code2
    },
    // Gated by SHOW_AI_VISIBILITY; links through to the dedicated page.
    ...(SHOW_AI_VISIBILITY ? [{
      title: 'AI Agent Discoverability',
      description: 'AI visibility audits, structured data, entity consistency, and off-site citations so ChatGPT, Gemini, Perplexity, and Claude can read, trust, and recommend your business.',
      icon: Radar,
      href: '/ai-visibility'
    }] : [])
  ]

  const differentiators = [
    {
      label: 'Proven Past Performance',
      description: 'A disciplined track record of on-time, on-spec delivery across federal contracts',
      icon: Award
    },
    {
      label: 'Federal Marketplace Expertise',
      description: 'Deep knowledge of government contracting regulations and processes',
      icon: BookOpen
    },
    {
      label: 'Veteran-Led Leadership',
      description: 'Military discipline and integrity driving every engagement',
      icon: Star
    }
  ]

  return (
    <div>
      <Helmet>
        <title>Gridstream | Federal Government Contracting | SDVOSB · VOSB · NC HUB Certified</title>
        <meta name="description" content="Gridstream is an SDVOSB, VOSB, and NC HUB certified firm delivering federal contracting excellence — training &amp; graphic design, engineering, logistics, material sourcing, and program management. CAGE: 12H34 | UEI: TW2PWH3N98N7" />
        <meta name="keywords" content="federal government contracting, SDVOSB, VOSB, veteran owned small business, service-disabled veteran owned small business, NC HUB certified, prime contracting, training development, online training modules, instructional design, graphic design, engineering contracts, logistics, material sourcing, tactical equipment supply, program management, veteran owned business" />
        <meta property="og:title" content="Gridstream | Federal Government Contracting | SDVOSB · VOSB · NC HUB" />
        <meta property="og:description" content="SDVOSB, VOSB & NC HUB certified federal contractor delivering training &amp; graphic design, engineering, logistics, material sourcing, and program management." />
        <meta property="og:url" content="https://gridstream.ai/" />
        <link rel="canonical" href="https://gridstream.ai/" />
      </Helmet>

      {/* Hero Section — "Flight Director" (Mission Control) */}
      <Hero />

      {/* Capabilities */}
      <section className="section-padding container-padding">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            index="01"
            eyebrow="Capabilities"
            title="One prime, every"
            accent="domain."
            subtitle="Comprehensive federal contracting solutions backed by veteran leadership and a commitment to mission success."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {services.map((service, index) => {
              // Services with an `href` render as a link to their dedicated page.
              const Card = service.href ? Link : 'div'
              return (
              <Card
                key={index}
                {...(service.href ? { to: service.href } : {})}
                className="glass-card flex flex-col"
                data-reveal
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div className="w-11 h-11 bg-primary-green/[0.12] rounded-md flex items-center justify-center mb-4 flex-shrink-0 border border-primary-green/20">
                  <service.icon className="w-5 h-5 text-primary-green" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-display font-semibold mb-2 text-white">{service.title}</h3>
                <p className="text-dim text-sm leading-relaxed flex-grow">{service.description}</p>
              </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Spotlight — Agentic Workflows — gated by SHOW_AGENTIC; page code kept in src/pages/Agentic.jsx */}
      {SHOW_AGENTIC && (
      <section className="section-padding container-padding border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto" data-reveal>
          <div className="relative overflow-hidden rounded-md border border-white/[0.10] bg-white/[0.035]" style={{ backdropFilter: 'blur(16px) saturate(135%)', WebkitBackdropFilter: 'blur(16px) saturate(135%)' }}>
            {/* mint corner tick — matches glass-card */}
            <span className="absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l border-primary-green/50 opacity-60 pointer-events-none" />

            {/* depth halo behind the mesh */}
            <div className="absolute inset-0 pointer-events-none" style={{
              background: 'radial-gradient(ellipse 55% 80% at 82% 50%, rgba(72,216,160,0.10) 0%, rgba(72,216,160,0) 60%)',
            }} />

            <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr]">
              {/* Copy left */}
              <div className="relative p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
                {/* Eyebrow */}
                <div className="flex items-center gap-3 mb-5">
                  <span className="cursor-blink w-1.5 h-1.5 rounded-full bg-primary-green" style={{ boxShadow: '0 0 10px #48D8A0' }} />
                  <span className="hud-label text-[11px] text-white/55">Featured · New Capability</span>
                </div>

                <h3 className="font-display font-semibold text-2xl sm:text-3xl md:text-4xl text-white leading-[1.05] mb-4 tracking-tight">
                  Agentic Workflows for <span className="text-primary-green">federal operations.</span>
                </h3>

                <p className="text-dim text-sm sm:text-base leading-relaxed mb-6 max-w-xl">
                  Custom autonomous systems for data manipulation, document processing, and decision-support — designed with audit trails, human-in-the-loop checkpoints, and on-premise deployment options the mission demands.
                </p>

                <div className="flex flex-wrap gap-2 mb-7">
                  {[
                    { label: 'Data Pipelines',         tone: 'mint' },
                    { label: 'Document Intelligence',  tone: 'mint' },
                    { label: 'Decision Support',       tone: 'mint' },
                    { label: 'Consulting',             tone: 'blue' },
                  ].map((t) => (
                    <span
                      key={t.label}
                      className={
                        t.tone === 'mint'
                          ? 'px-2.5 py-1 bg-primary-green/[0.12] text-primary-green text-xs rounded border border-primary-green/30 tracking-wide'
                          : 'px-2.5 py-1 bg-accent-blue/[0.12] text-accent-blue text-xs rounded border border-accent-blue/30 tracking-wide'
                      }
                    >
                      {t.label}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Link to="/agentic" className="glass-button-primary">
                    Explore Agentic Workflows →
                  </Link>
                  <Link to="/contact" className="glass-button-secondary">
                    Schedule discovery
                  </Link>
                </div>
              </div>

              {/* Mesh right */}
              <div className="relative min-h-[260px] sm:min-h-[320px] lg:min-h-[420px] border-t lg:border-t-0 lg:border-l border-white/[0.08] overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-[120%] h-[120%] -translate-y-2">
                    <AgentMesh showLabels={false} showCompass={true} />
                  </div>
                </div>
                {/* HUD label bottom-right */}
                <div className="absolute bottom-3 right-4 flex items-center gap-2 pointer-events-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-green" style={{ boxShadow: '0 0 8px #48D8A0', animation: 'gridPulse 1.6s ease-in-out infinite' }} />
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-primary-green">Mesh · Live</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Why Gridstream */}
      <section className="section-padding container-padding border-y border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            index="02"
            eyebrow="Why Gridstream"
            title="Military discipline, federal"
            accent="results."
            subtitle="Gridstream brings the discipline, integrity, and mission-focus of military service to every federal contract."
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16">
            {differentiators.map((item, index) => (
              <div
                key={index}
                className="glass-card flex items-start space-x-4"
                data-reveal
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div className="w-10 h-10 bg-accent-blue/[0.12] rounded-md flex items-center justify-center flex-shrink-0 border border-accent-blue/20">
                  <item.icon className="w-5 h-5 text-accent-blue" strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-white font-display font-semibold text-base mb-1">{item.label}</h4>
                  <p className="text-dim text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Ready to Work Together */}
          <div className="glass-card max-w-2xl mx-auto" data-reveal>
            <h3 className="text-xl font-display font-semibold mb-2 text-white text-center">Ready to Work Together?</h3>
            <p className="text-dim mb-6 text-sm sm:text-base leading-relaxed text-center">
              Whether you're a contracting officer seeking a capable prime or a company looking for a trusted teaming partner — Gridstream is ready to deliver.
            </p>

            <div className="border-t border-white/[0.08] pt-5 mb-6">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="hud-label text-[10px] mb-1">CAGE Code</p>
                  <p className="text-white font-mono font-medium tracking-wider">12H34</p>
                </div>
                <div>
                  <p className="hud-label text-[10px] mb-1">UEI</p>
                  <p className="text-white font-mono font-medium tracking-wider text-sm">TW2PWH3N98N7</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/contact" className="flex-1 text-center glass-button-primary">
                New Inquiry
              </Link>
              <Link to="/about" className="flex-1 text-center glass-button-secondary">
                Learn About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-padding container-padding">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            index="03"
            eyebrow="Accreditation"
            title="Certified to"
            accent="compete."
            subtitle="Gridstream's certifications open doors to exclusive federal contracting opportunities and demonstrate our commitment to the highest standards."
          />
          <div className="glass-card" data-reveal>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center">
              <div className="flex flex-col items-center">
                <div className="w-14 h-14 bg-primary-green/[0.12] rounded-md flex items-center justify-center mb-4 border border-primary-green/20">
                  <Award className="w-7 h-7 text-primary-green" strokeWidth={1.5} />
                </div>
                <h4 className="text-white font-display font-semibold mb-2">SDVOSB Certified</h4>
                <p className="text-dim text-sm leading-relaxed">Service-Disabled Veteran-Owned Business — eligible for federal set-aside and sole-source awards</p>
              </div>
              <div className="flex flex-col items-center border-t sm:border-t-0 sm:border-x border-white/[0.08] pt-6 sm:pt-0 sm:px-6">
                <div className="w-14 h-14 bg-primary-green/[0.12] rounded-md flex items-center justify-center mb-4 border border-primary-green/20">
                  <ShieldCheck className="w-7 h-7 text-primary-green" strokeWidth={1.5} />
                </div>
                <h4 className="text-white font-display font-semibold mb-2">VOSB Certified</h4>
                <p className="text-dim text-sm leading-relaxed">Veteran-Owned Small Business — verified for the VA's "Vets First" program and veteran set-aside awards</p>
              </div>
              <div className="flex flex-col items-center border-t sm:border-t-0 sm:border-l border-white/[0.08] pt-6 sm:pt-0 sm:pl-6">
                <div className="w-14 h-14 bg-accent-blue/[0.12] rounded-md flex items-center justify-center mb-4 border border-accent-blue/20">
                  <Landmark className="w-7 h-7 text-accent-blue" strokeWidth={1.5} />
                </div>
                <h4 className="text-white font-display font-semibold mb-2">NC HUB Certified</h4>
                <p className="text-dim text-sm leading-relaxed">North Carolina Historically Underutilized Business — recognized for state and federal procurement opportunities</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding container-padding">
        <div className="max-w-4xl mx-auto text-center" data-reveal>
          <div className="glass-card">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-semibold mb-4 sm:mb-6 text-white leading-tight">
              Ready to compete and win in the <span className="text-primary-green">federal marketplace?</span>
            </h2>
            <p className="text-dim text-sm sm:text-base md:text-lg mb-8 leading-relaxed max-w-2xl mx-auto">
              Partner with Gridstream and leverage our federal contracting expertise and veteran-led team to pursue and win government contracts with confidence.
            </p>
            <Link to="/contact" className="glass-button-primary">
              Start the conversation →
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
