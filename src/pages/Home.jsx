import React from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import {
  GraduationCap,
  Shield,
  ArrowUpRight,
  Plus,
  Wrench,
  BarChart3,
  Award,
  BookOpen,
  Star,
  Package,
  Code2,
  Radar,
} from 'lucide-react'
import Hero from '../components/Hero'
import SectionHeader from '../components/SectionHeader'
import AgentMesh from '../components/AgentMesh'
import { SHOW_AGENTIC, SHOW_AI_VISIBILITY } from '../config'

const Home = () => {
  const services = [
    {
      title: 'Training & Graphic Design',
      description:
        'Online training modules, instructional design, and visual communications — built for federal workforce learning programs, agency outreach, and policy rollouts.',
      icon: GraduationCap,
    },
    {
      title: 'Engineering',
      description:
        'Civil, mechanical, and systems engineering contract execution supporting federal agency infrastructure and mission requirements.',
      icon: Wrench,
    },
    {
      title: 'Logistics',
      description:
        'Supply chain management, transportation coordination, and distribution support ensuring mission-critical materials reach their destination.',
      icon: Shield,
    },
    {
      title: 'Material Sourcing',
      description:
        'Procurement of tactical equipment, fuel, and mission-critical materials to meet federal and defense agency requirements.',
      icon: Package,
    },
    {
      title: 'Program Management',
      description:
        'End-to-end contract execution, oversight, and delivery management ensuring performance, compliance, and mission success.',
      icon: BarChart3,
    },
    {
      title: 'Software & Implementation',
      description:
        'Custom software development, systems integration, and implementation services supporting federal modernization and mission requirements.',
      icon: Code2,
    },
    // Gated by SHOW_AI_VISIBILITY; links through to the dedicated page.
    ...(SHOW_AI_VISIBILITY
      ? [
          {
            title: 'AI Agent Discoverability',
            description:
              'AI visibility audits, structured data, entity consistency, and off-site citations so ChatGPT, Gemini, Perplexity, and Claude can read, trust, and recommend your business.',
            icon: Radar,
            href: '/ai-visibility',
          },
        ]
      : []),
  ]

  const differentiators = [
    {
      label: 'Proven Past Performance',
      description: 'A disciplined track record of on-time, on-spec delivery across federal contracts',
      icon: Award,
    },
    {
      label: 'Federal Marketplace Expertise',
      description: 'Deep knowledge of government contracting regulations and processes',
      icon: BookOpen,
    },
    {
      label: 'Veteran-Led Leadership',
      description: 'Military discipline and integrity driving every engagement',
      icon: Star,
    },
  ]

  return (
    <div>
      <Helmet>
        <title>Gridstream | SDVOSB Federal Government Contractor</title>
        <meta
          name="description"
          content="SDVOSB, VOSB, and NC HUB certified federal contractor delivering training, engineering, logistics, material sourcing, and program management nationwide."
        />
        <meta property="og:title" content="Gridstream | SDVOSB Federal Government Contractor" />
        <meta
          property="og:description"
          content="SDVOSB, VOSB, and NC HUB certified federal contractor delivering training, engineering, logistics, material sourcing, and program management nationwide."
        />
        <meta property="og:url" content="https://gridstream.ai/" />
        <link rel="canonical" href="https://gridstream.ai/" />
      </Helmet>

      <Hero />
      <section className="frame section-padding split" id="capabilities">
        <SectionHeader
          index="01"
          eyebrow="Capabilities"
          title="One prime, every"
          accent="domain."
          align="left"
          subtitle="Explore the services Gridstream delivers for federal agencies and teaming partners."
        />
        <div className="disclosures">
          {services.map(({ title, description, icon: Icon, href }, index) => (
            <details key={title} open={index === 0}>
              <summary>
                <Icon size={23} strokeWidth={1.5} />
                {title}
                <Plus size={21} />
              </summary>
              <p>{description}</p>
              {href && (
                <Link className="quiet-link" to={href}>
                  Explore AI visibility <ArrowUpRight size={16} />
                </Link>
              )}
            </details>
          ))}
        </div>
      </section>
      {SHOW_AGENTIC && (
        <section className="feature-band">
          <div className="frame split section-padding items-center">
            <div data-reveal>
              <p className="eyeline">Featured capability</p>
              <h2 className="section-title">
                Agentic workflows for <span className="text-primary-green">federal operations.</span>
              </h2>
              <p className="chapter-sub">
                Automate data processing, document review, and decision support with audit trails, human
                checkpoints, and on-premise deployment options.
              </p>
              <Link className="quiet-link mt-7" to="/agentic">
                Explore agentic workflows <ArrowUpRight size={18} />
              </Link>
            </div>
            <div className="diagram">
              <AgentMesh />
            </div>
          </div>
        </section>
      )}
      <section className="frame section-padding split">
        <div>
          <SectionHeader
            index="02"
            eyebrow="Why Gridstream"
            title="Military discipline, federal"
            accent="results."
            align="left"
          />
          <Link to="/about" className="quiet-link">
            About Gridstream <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="proof-list">
          {differentiators.map(({ label, description, icon: Icon }) => (
            <div key={label} data-reveal>
              <Icon size={24} strokeWidth={1.5} />
              <div>
                <h3>{label}</h3>
                <p>{description}.</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="frame section-padding credentials">
        <SectionHeader index="03" eyebrow="Accreditation" title="Certified to" accent="compete." />
        {[
          [
            'SDVOSB',
            'Service-Disabled Veteran-Owned Small Business',
            'Federal set-aside and sole-source awards',
          ],
          ['VOSB', 'Veteran-Owned Small Business', 'VA Vets First and veteran set-aside awards'],
          [
            'NC HUB',
            'North Carolina Historically Underutilized Business',
            'State and federal procurement opportunities',
          ],
        ].map(([code, name, access]) => (
          <div key={code} data-reveal>
            <h3>{code}</h3>
            <p>{name}</p>
            <p>{access}</p>
          </div>
        ))}
      </section>
      <section className="finale">
        <div className="frame section-padding">
          <h2 className="section-title">
            Ready to work <span className="text-primary-green">together?</span>
          </h2>
          <p className="chapter-sub">
            Talk to Gridstream about a federal requirement or a teaming opportunity.
          </p>
          <Link className="glass-button-primary mt-8" to="/contact">
            Start a conversation <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
