import React from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import {
  MousePointerClick, Bot, ScanSearch,
  Radar, Globe, Braces, MapPin, Newspaper, ShoppingCart, Activity,
} from 'lucide-react'
import SectionHeader from '../components/SectionHeader'

/* ─── Palette refs (kept local so the file is self-contained) ───────────── */
const MINT = '#48D8A0'
const PAGE_URL = 'https://gridstream.ai/ai-visibility'

/* ─── Small reusable bits ──────────────────────────────────────────────── */
const HudLabel = ({ children, className = '' }) => (
  <span className={`hud-label text-[10px] ${className}`}>{children}</span>
)

/* ════════════════════════════════════════════════════════════════════════
   PAGE
   ════════════════════════════════════════════════════════════════════════ */
const AIVisibility = () => {
  const shifts = [
    {
      icon: MousePointerClick,
      title: 'Answers without a click',
      body: 'AI answers resolve questions in place, so human visits to informational pages are falling.',
    },
    {
      icon: Bot,
      title: 'Agents that browse, compare, and buy',
      body: 'Agents now act on a customer\'s behalf through commerce protocols from OpenAI, Google, Shopify, Visa, and Mastercard.',
    },
    {
      icon: ScanSearch,
      title: 'A website with a new reader',
      body: 'Your website still matters, but its most important reader is now a machine. It has to be legible to agents, not just attractive to people.',
    },
  ]

  const services = [
    {
      tag: '01 · AUDIT',
      icon: Radar,
      title: 'AI visibility audit',
      body: 'We run 30 to 50 real buyer prompts through the major AI assistants and record whether you appear, who appears instead, and which sources they cite. You get a baseline and a roadmap.',
    },
    {
      tag: '02 · CRAWL',
      icon: Globe,
      title: 'Crawlability',
      body: 'AI crawlers are allowed in, content is server-rendered, and sitemaps and response times meet what agents expect.',
    },
    {
      tag: '03 · SCHEMA',
      icon: Braces,
      title: 'Structured data',
      body: 'Schema.org markup for your products, services, location, FAQs, and reviews — plus product feeds and an llms.txt file so agents can parse exactly what you offer.',
    },
    {
      tag: '04 · ENTITY',
      icon: MapPin,
      title: 'Entity consistency',
      body: 'Name, address, hours, pricing, and descriptions aligned across Google Business Profile, Apple Maps, Yelp, industry directories, and Wikidata — so AI models can triangulate and trust you.',
    },
    {
      tag: '05 · CITATIONS',
      icon: Newspaper,
      title: 'Off-site citations',
      body: 'Mentions in the review sites, forums, listicles, and trade publications that AI retrieval actually draws from.',
    },
    {
      tag: '06 · COMMERCE',
      icon: ShoppingCart,
      title: 'Agentic commerce readiness',
      body: 'Where it applies, we enable agent checkout, booking, or quoting so an AI can complete a transaction for a customer without a human ever visiting your site.',
    },
    {
      tag: '07 · MONITOR',
      icon: Activity,
      title: 'Monthly monitoring',
      body: 'We re-run the prompt set every month, report your share of voice in AI answers, and adjust the plan.',
      wide: true,
    },
  ]

  const measures = [
    { label: 'Primary metric', title: 'Share of voice in AI answers', body: 'How often you appear — and who appears instead — across the prompts your customers actually ask.' },
    { label: 'Cadence',        title: 'Tracked month over month',     body: 'The same prompt set, re-run on a schedule, so movement is attributable to the work and not to noise.' },
    { label: 'Ground truth',   title: 'AI crawler activity from server logs', body: 'Which agents fetched what, how often, and whether they received a complete, fast response.' },
  ]

  const tiers = [
    {
      tag: 'AUDIT',
      term: 'One-time',
      name: 'AI Visibility Audit',
      prices: [{ amount: '$1,500' }],
      body: 'Baseline across 30 to 50 buyer prompts, a map of who appears instead and which sources they cite, and a prioritized roadmap.',
    },
    {
      tag: 'SPRINT',
      term: 'One-time',
      name: 'Implementation Sprint',
      prices: [{ amount: '$3,000' }],
      body: 'Crawlability, structured data, entity cleanup, and agentic commerce setup — executed from the audit roadmap.',
    },
    {
      tag: 'RETAINER',
      term: 'Monthly',
      name: 'Ongoing Visibility Retainer',
      prices: [
        { amount: '$750/mo',   note: 'Local businesses' },
        { amount: '$2,500/mo', note: 'E-commerce & mid-market' },
      ],
      body: 'Monthly prompt re-runs, share-of-voice reporting, citation outreach, and continuous adjustment.',
    },
  ]

  const audiences = [
    'Local service businesses',
    'Restaurants & hospitality',
    'E-commerce stores',
    'B2B companies',
  ]

  const faqs = [
    {
      q: 'Is this the same as SEO?',
      a: 'It builds on SEO but targets a different reader. SEO optimizes for ranking in a results list. This optimizes for being read, trusted, and cited by an AI that produces a single answer.',
    },
    {
      q: 'Will I see traffic from AI in Google Analytics?',
      a: 'Some, but not all. Many agents never send a human to your site. That\'s why we report share of voice in AI answers rather than relying on referral traffic.',
    },
    {
      q: 'How long before results show?',
      a: 'Technical fixes take effect within weeks as crawlers re-index. Citation and entity work compounds over two to four months.',
    },
  ]

  /* ─── Structured data: Service + FAQPage ─────────────────────────────── */
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${PAGE_URL}#service`,
        name: 'AI Agent Discoverability',
        alternateName: ['AI Visibility', 'Generative Engine Optimization', 'GEO'],
        serviceType: 'Generative Engine Optimization',
        url: PAGE_URL,
        description: 'Gridstream makes businesses legible to AI assistants and agents — ChatGPT, Gemini, Perplexity, and Claude — through AI visibility audits, crawlability fixes, structured data, entity consistency, off-site citations, agentic commerce readiness, and monthly share-of-voice monitoring.',
        provider: {
          '@type': 'Organization',
          name: 'Gridstream',
          url: 'https://gridstream.ai/',
          email: 'contact@gridstream.ai',
          telephone: '+1-919-926-7100',
        },
        areaServed: 'US',
        audience: {
          '@type': 'BusinessAudience',
          name: 'Local service businesses, restaurants and hospitality, e-commerce stores, and B2B companies',
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'AI Agent Discoverability packages',
          itemListElement: [
            {
              '@type': 'Offer',
              name: 'AI Visibility Audit',
              description: 'One-time audit across 30 to 50 real buyer prompts with a baseline and roadmap.',
              priceSpecification: { '@type': 'PriceSpecification', minPrice: 1500, priceCurrency: 'USD' },
            },
            {
              '@type': 'Offer',
              name: 'Implementation Sprint',
              description: 'One-time crawlability, structured data, entity consistency, and agentic commerce implementation.',
              priceSpecification: { '@type': 'PriceSpecification', minPrice: 3000, priceCurrency: 'USD' },
            },
            {
              '@type': 'Offer',
              name: 'Ongoing Visibility Retainer — Local businesses',
              description: 'Monthly prompt re-runs, share-of-voice reporting, and citation work for local businesses.',
              priceSpecification: { '@type': 'UnitPriceSpecification', minPrice: 750, priceCurrency: 'USD', unitText: 'month' },
            },
            {
              '@type': 'Offer',
              name: 'Ongoing Visibility Retainer — E-commerce and mid-market',
              description: 'Monthly prompt re-runs, share-of-voice reporting, and citation work for e-commerce and mid-market companies.',
              priceSpecification: { '@type': 'UnitPriceSpecification', minPrice: 2500, priceCurrency: 'USD', unitText: 'month' },
            },
          ],
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${PAGE_URL}#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }

  return (
    <div>
      <Helmet>
        <title>AI Agent Discoverability | Gridstream — Get Found by ChatGPT, Gemini, Perplexity &amp; Claude</title>
        <meta name="description" content="Gridstream makes your business legible to AI agents — AI visibility audits, crawlability, structured data, entity consistency, off-site citations, agentic commerce readiness, and monthly share-of-voice monitoring across ChatGPT, Gemini, Perplexity, and Claude." />
        <meta name="keywords" content="AI agent discoverability, AI visibility, generative engine optimization, GEO, AI search optimization, ChatGPT visibility, Perplexity citations, Gemini visibility, Claude visibility, llms.txt, schema.org structured data, entity consistency, agentic commerce, share of voice in AI answers, AI crawler" />
        <meta property="og:title" content="AI Agent Discoverability | Gridstream — Get Found by AI Agents" />
        <meta property="og:description" content="People ask ChatGPT, Gemini, Perplexity, and Claude what to buy and who to hire. If those tools can't read, trust, and cite your business, you're invisible to that customer. We fix that." />
        <meta property="og:url" content={PAGE_URL} />
        <link rel="canonical" href={PAGE_URL} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      {/* ═══════════════════════════════════════════════════════════════
          PAGE HERO
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative pt-36 pb-16 sm:pt-44 sm:pb-24 container-padding overflow-hidden">
        <div className="max-w-4xl mx-auto text-center">
          <div className="boot flex items-center justify-center gap-2.5 mb-6" style={{ animationDelay: '0.05s' }}>
            <span className="cursor-blink w-1.5 h-1.5 rounded-full bg-primary-green" style={{ boxShadow: `0 0 10px ${MINT}` }} />
            <span className="hud-label text-[11px]">AI Agent Discoverability · Generative Engine Optimization</span>
          </div>
          <h1 className="boot hero-text font-display font-semibold leading-[1.02]" style={{ animationDelay: '0.16s' }}>
            Get found by AI agents, not just <span className="text-primary-green">search engines.</span>
          </h1>
          <p className="boot text-base sm:text-lg text-dim max-w-2xl mx-auto leading-relaxed mt-6" style={{ animationDelay: '0.3s' }}>
            People increasingly ask ChatGPT, Gemini, Perplexity, and Claude what to buy and who to hire. If those tools can&apos;t read, trust, and cite your business, you&apos;re invisible to that customer. We fix that.
          </p>
          <div className="boot mt-8 flex flex-col sm:flex-row gap-3 justify-center" style={{ animationDelay: '0.42s' }}>
            <Link to="/contact" className="glass-button-primary">Request an audit →</Link>
            <a href="#what-we-do" className="glass-button-secondary">What we do ↓</a>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          WHAT'S CHANGED
          ═══════════════════════════════════════════════════════════════ */}
      <section className="section-padding container-padding border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16 items-start">
          <div>
            <SectionHeader
              index="01"
              eyebrow="What's changed"
              title="Your most important reader is now a"
              accent="machine."
              align="left"
            />
            <p className="text-dim text-sm sm:text-base leading-relaxed max-w-md" data-reveal>
              The customer journey increasingly starts — and ends — inside an AI
              answer. Three shifts explain why a site that only looks good to
              people is no longer enough.
            </p>
          </div>

          <div className="space-y-4 sm:space-y-5">
            {shifts.map((s, i) => (
              <div
                key={s.title}
                className="glass-card flex items-start gap-4"
                data-reveal
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="w-10 h-10 bg-accent-blue/[0.12] rounded-md flex items-center justify-center flex-shrink-0 border border-accent-blue/20">
                  <s.icon className="w-5 h-5 text-accent-blue" strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-white font-display font-semibold text-base mb-1">{s.title}</h4>
                  <p className="text-dim text-sm leading-relaxed">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          WHAT WE DO
          ═══════════════════════════════════════════════════════════════ */}
      <section id="what-we-do" className="section-padding container-padding border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            index="02"
            eyebrow="What we do"
            title="Legible to agents,"
            accent="end to end."
            subtitle="Seven workstreams that take a business from invisible to cited — covering what the AI reads, what it trusts, and what it can act on."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {services.map((c, i) => (
              <div
                key={c.title}
                className={`glass-card flex flex-col ${c.wide ? 'md:col-span-2' : ''}`}
                data-reveal
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-11 h-11 bg-primary-green/[0.12] rounded-md flex items-center justify-center border border-primary-green/20">
                    <c.icon className="w-5 h-5 text-primary-green" strokeWidth={1.5} />
                  </div>
                  <span className="font-mono text-[9px] tracking-[0.18em] text-white/40 mt-1">
                    {c.tag}
                  </span>
                </div>
                <h3 className="text-lg font-display font-semibold mb-2 text-white">{c.title}</h3>
                <p className={`text-dim text-sm leading-relaxed flex-grow ${c.wide ? 'max-w-3xl' : ''}`}>{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          HOW WE MEASURE IT
          ═══════════════════════════════════════════════════════════════ */}
      <section className="section-padding container-padding border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div>
            <SectionHeader
              index="03"
              eyebrow="Measurement"
              title="Measured where it"
              accent="counts."
              align="left"
            />
            <div className="space-y-5 text-dim text-sm sm:text-base leading-relaxed" data-reveal>
              <p>
                AI traffic is hard to see in analytics. Agents often fetch pages
                directly or strip referrers, so the visit never shows up as a
                session.
              </p>
              <p>
                So we measure what matters: <span className="text-white font-medium">how often you
                appear in AI answers</span> for the prompts your customers actually
                ask, tracked month over month — plus AI crawler activity pulled
                straight from your server logs.
              </p>
            </div>
          </div>

          <div className="glass-card lg:mt-2" data-reveal style={{ transitionDelay: '120ms' }}>
            <h3 className="hud-label text-[11px] mb-6">Monthly report · Contents</h3>
            <div className="space-y-5">
              {measures.map((m, i) => (
                <div key={m.title} className={`flex items-start gap-4 ${i > 0 ? 'border-t border-white/[0.08] pt-5' : ''}`}>
                  <div className="w-7 h-7 bg-primary-green/[0.12] text-primary-green rounded-md flex items-center justify-center text-xs font-mono font-medium flex-shrink-0 border border-primary-green/25">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <p className="hud-label text-[10px] mb-1">{m.label}</p>
                    <h4 className="text-white font-display font-semibold text-base mb-1">{m.title}</h4>
                    <p className="text-dim text-sm leading-relaxed">{m.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          PRICING
          ═══════════════════════════════════════════════════════════════ */}
      <section className="section-padding container-padding border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            index="04"
            eyebrow="Pricing"
            title="Scoped to the"
            accent="business."
            subtitle="Start with the audit. Everything after it is sized to what the audit finds — and to how your customers actually buy."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {tiers.map((t, i) => (
              <div
                key={t.name}
                className="glass-card flex flex-col"
                data-reveal
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-primary-green">{t.tag}</span>
                  <span className="font-mono text-[10px] tracking-[0.05em] text-white/50">{t.term}</span>
                </div>

                <h3 className="text-xl font-display font-semibold mb-4 text-white">{t.name}</h3>

                <div className="space-y-3 mb-5">
                  {t.prices.map((p) => (
                    <div key={p.amount} className="flex flex-col">
                      {p.note && <span className="hud-label text-[10px] mb-1">{p.note}</span>}
                      <span className="font-mono text-white text-xl sm:text-2xl font-medium tracking-wide tabular-nums">
                        <span className="hud-label text-[10px] mr-2 align-middle">from</span>{p.amount}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="text-dim text-sm leading-relaxed flex-grow">{t.body}</p>

                <div className="mt-5 h-px bg-white/[0.08] relative overflow-hidden">
                  <span
                    className="absolute inset-y-0 left-0 bg-primary-green/60"
                    style={{ width: `${((i + 1) / tiers.length) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="text-mute text-sm text-center mt-8 max-w-2xl mx-auto" data-reveal>
            Final scope and pricing are confirmed after the audit. Contact us for a quote.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          WHO IT'S FOR
          ═══════════════════════════════════════════════════════════════ */}
      <section className="section-padding container-padding border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            index="05"
            eyebrow="Who it's for"
            title="Built for businesses whose customers"
            accent="ask AI first."
            subtitle="Any business whose customers research with an AI assistant before they buy, book, or call."
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto">
            {audiences.map((a, i) => (
              <div
                key={a}
                className="glass-effect p-3 sm:p-4 rounded-md text-center hover:bg-white/[0.07] transition-colors duration-200"
                data-reveal
                style={{ transitionDelay: `${i * 35}ms` }}
              >
                <span className="text-white/85 font-medium text-xs sm:text-sm">{a}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          FAQ
          ═══════════════════════════════════════════════════════════════ */}
      <section className="section-padding container-padding border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16 items-start">
          <div>
            <SectionHeader
              index="06"
              eyebrow="FAQ"
              title="Common"
              accent="questions."
              align="left"
            />
          </div>

          <div className="glass-card" data-reveal>
            <div className="space-y-6">
              {faqs.map((f, i) => (
                <div key={f.q} className={i > 0 ? 'border-t border-white/[0.08] pt-6' : ''}>
                  <div className="flex items-start gap-4">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-primary-green mt-1.5 flex-shrink-0">
                      Q{String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h4 className="text-white font-display font-semibold text-base sm:text-lg mb-2">{f.q}</h4>
                      <p className="text-dim text-sm sm:text-base leading-relaxed">{f.a}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          CTA
          ═══════════════════════════════════════════════════════════════ */}
      <section className="section-padding container-padding border-t border-white/[0.06]">
        <div className="max-w-4xl mx-auto text-center" data-reveal>
          <div className="glass-card">
            <div className="flex items-center justify-center gap-2.5 mb-5">
              <span className="cursor-blink w-1.5 h-1.5 rounded-full bg-primary-green" style={{ boxShadow: `0 0 10px ${MINT}` }} />
              <HudLabel className="text-white/55">Audit · Open</HudLabel>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-semibold mb-5 text-white leading-tight">
              Does an AI assistant <span className="text-primary-green">recommend you?</span>
            </h2>
            <p className="text-dim text-sm sm:text-base md:text-lg mb-8 leading-relaxed max-w-2xl mx-auto">
              Start with the audit. We run the prompts your customers actually ask, show you who the AI recommends today, and hand you a roadmap to change the answer.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/contact" className="glass-button-primary">
                Request an audit →
              </Link>
              <Link to="/about" className="glass-button-secondary">
                About Gridstream
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AIVisibility
