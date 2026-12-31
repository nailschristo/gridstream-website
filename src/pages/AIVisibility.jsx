import React from 'react'
import { Helmet } from 'react-helmet-async'
import { ArrowDown, ArrowUpRight, FileSearch, Radar, ScanSearch, SquarePen } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'

const PAGE_URL = 'https://gridstream.ai/ai-visibility'
const TITLE = 'AI Visibility & Competitive Intelligence | Gridstream'
const DESCRIPTION = 'See which vendors AI recommends to your buyers. Gridstream checks product claims, improves the sources buyers find and retests your competitive position.'
const EMAIL = 'contact@gridstream.ai'
const QUOTE_LINK = `mailto:${EMAIL}?subject=${encodeURIComponent('AI Visibility | Request a quote')}`

const services = [
  {
    icon: Radar,
    title: 'Test the questions sales hears',
    body: 'We turn common sales questions and RFP requirements into repeatable tests. First we ask for vendors without naming your brand. Then we ask about your products directly to see what each assistant knows.',
  },
  {
    icon: FileSearch,
    title: 'Check the sources behind each answer',
    body: 'We save the responses and follow their citations. You see which competitor pages, reviews and customer stories appear, and where a source is outdated or fails to support a claim.',
  },
  {
    icon: SquarePen,
    title: 'Give buyers better evidence',
    body: 'We draft product page edits, comparison guides and customer examples for your experts to review. We also flag technical issues that make published evidence hard to find, from blocked pages to conflicting structured data.',
  },
  {
    icon: ScanSearch,
    title: 'Retest after publication',
    body: 'We verify the live edits and repeat the original questions. Your team gets before-and-after answers, a record of unresolved errors and a prioritized list of what to work on next.',
  },
]

const measures = [
  ['Shortlist inclusion', 'How often does each assistant recommend your product for this use case? We count a passing mention separately.'],
  ['Competitive position', 'Which alternatives appear when you don’t? We break down the results by buyer question and platform.'],
  ['Product accuracy', 'Does the answer describe the current product, deployment options and limitations correctly?'],
  ['Evidence quality', 'Does the cited source support the claim? We distinguish your own material from independent coverage.'],
]

const packages = [
  {
    term: 'One-time',
    name: 'AI visibility audit',
    body: 'Start with one product, service or market. Get the original answers, a competitor comparison and a list of gaps ranked by their importance to buyers.',
    decision: 'Decide which gaps merit investment.',
  },
  {
    term: '90-day pilot',
    name: 'Implementation sprint',
    body: 'Test one buying decision across three AI search platforms. The pilot includes the audit, four page revisions, a buyer guide, a technical brief and repeat testing after publication.',
    decision: 'Decide whether to expand to another category.',
  },
  {
    term: 'Monthly',
    name: 'Managed AI visibility',
    body: 'Track new competitors and product launches across agreed markets. We update content with your team and deliver a monthly executive brief with the evidence behind each recommendation.',
    decision: 'Set priorities across products and regions.',
  },
]

const faqs = [
  {
    q: 'We already have an SEO or AI search team. Where does Gridstream fit?',
    a: 'We can use your existing reports and pick up a specific problem, such as a product that disappears from comparisons in one industry. We investigate the sources, prepare edits and retest using metrics your team already tracks.',
  },
  {
    q: 'Which AI assistants do you test?',
    a: 'We choose platforms with you based on what your buyers use. Options include ChatGPT, Gemini, Perplexity and Claude. We record the search mode, date and exact question so your team can review the context of each answer.',
  },
  {
    q: 'Who approves changes to our website?',
    a: 'Your team keeps editorial control. We supply drafts and supporting sources for product, legal and web review. Your publishing team can make the updates without giving us production access.',
  },
  {
    q: 'Can you guarantee a recommendation?',
    a: 'No. Each platform controls its answers. We document what it says, improve the public evidence available to it and report where results improve, stay flat or decline.',
  },
  {
    q: 'How do you price an engagement?',
    a: 'We quote each project privately based on the products, markets, platforms and publishing work involved. You receive a written scope and fee before work begins. You can choose an audit on its own.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${PAGE_URL}#service`,
      name: 'AI Visibility & Competitive Intelligence',
      alternateName: ['AI Agent Discoverability', 'Generative Engine Optimization', 'GEO'],
      serviceType: 'Generative Engine Optimization',
      url: PAGE_URL,
      description: DESCRIPTION,
      provider: {
        '@type': 'Organization', '@id': 'https://gridstream.ai/#organization',
        name: 'Gridstream', url: 'https://gridstream.ai/', email: EMAIL, telephone: '+1-919-926-7100',
      },
      areaServed: 'US',
      audience: { '@type': 'BusinessAudience', name: 'Enterprise marketing teams, B2B companies and growing businesses' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'AI visibility engagements',
        itemListElement: packages.map(({ name, term, body }) => ({
          '@type': 'Offer', name, description: `${term}. ${body}`, url: `${PAGE_URL}#engagements`,
        })),
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: faqs.map(({ q, a }) => ({
        '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ],
}

const QuoteButton = () => (
  <a href={QUOTE_LINK} className="glass-button-primary">
    Request a quote <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
  </a>
)

const AIVisibility = () => (
  <div>
    <Helmet>
      <title>{TITLE}</title>
      <meta name="description" content={DESCRIPTION} />
      <meta property="og:title" content={TITLE} />
      <meta property="og:description" content={DESCRIPTION} />
      <meta property="og:url" content={PAGE_URL} />
      <link rel="canonical" href={PAGE_URL} />
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>

    <section className="container-padding pt-36 pb-16 sm:pt-44 sm:pb-24">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.15fr_1fr] items-center gap-12 lg:gap-16">
        <div className="boot">
          <p className="hud-label text-[11px] text-white/65 leading-relaxed mb-5">AI visibility · Competitive intelligence</p>
          <h1 className="hero-text font-display font-semibold leading-[1.05] text-white">
            When buyers ask AI, do you make <span className="text-primary-green">the shortlist?</span>
          </h1>
          <p className="text-base sm:text-lg text-dim leading-relaxed mt-6 max-w-xl">
            Gridstream shows you which vendors AI assistants recommend and what they get wrong about your products. We help your team correct the public information buyers find, then test the same questions again.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <QuoteButton />
            <a href="#engagements" className="glass-button-secondary">Compare services <ArrowDown className="w-4 h-4" aria-hidden="true" /></a>
          </div>
        </div>

        <figure className="glass-card boot sm:p-8" style={{ animationDelay: '0.15s' }}>
          <figcaption className="flex items-center gap-3 text-primary-green font-mono text-[10px] tracking-hud uppercase">
            <span className="w-2 h-2 rounded-full bg-primary-green" /> Example buyer question
          </figcaption>
          <blockquote className="font-display text-xl sm:text-2xl leading-snug text-white mt-6 mb-7">
            “Our bank is launching instant payments. Which fraud detection vendors should we invite to an RFP? Show me live deployments and how fast each system makes a decision.”
          </blockquote>
          <div className="border-t border-white/10 pt-5">
            <p className="hud-label text-[10px] text-white/65 mb-3">What we’d check</p>
            <p className="text-dim text-sm sm:text-base leading-relaxed">
              Does the answer name your product? Did the bank in the cited case study use that product? We check whether the assistant presents one customer’s results as a guarantee for every deployment.
            </p>
          </div>
        </figure>
      </div>
    </section>

    <section id="what-we-do" className="section-padding container-padding border-t border-white/[0.06] scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeader index="01" eyebrow="What we do" title="Where do competitors" accent="get picked instead?"
          subtitle="Choose a market where you expect to compete. We work with sales and product marketing to find the questions that could decide who gets a call." />
        <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
          {services.map(({ icon: Icon, title, body }) => (
            <div key={title} className="glass-card" data-reveal>
              <Icon className="w-6 h-6 text-primary-green mb-5" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-xl font-display font-semibold text-white mb-2">{title}</h3>
              <p className="text-dim leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section-padding container-padding border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        <div>
          <SectionHeader index="02" eyebrow="Measurement" title="A mention isn’t" accent="a recommendation." align="left" />
          <div className="space-y-5 text-dim leading-relaxed max-w-xl" data-reveal>
            <p>An assistant might name your company in a history of analytics software, then leave it out when a buyer asks which platforms to evaluate. We measure those answers separately.</p>
            <p>AI answers vary. We repeat questions and compare changes against topics we left alone. Your team can inspect the answers behind every reported change.</p>
            <p>Where you have referral data or sales feedback, we review it alongside the tests. We don’t count a test result as a sales opportunity.</p>
          </div>
        </div>
        <div className="glass-card" data-reveal>
          <p className="hud-label text-[11px] text-white/65 mb-5">Inside the executive brief</p>
          <dl className="divide-y divide-white/10">
            {measures.map(([title, body]) => (
              <div key={title} className="py-4 first:pt-0 last:pb-0">
                <dt className="font-display text-lg font-semibold text-white">{title}</dt>
                <dd className="text-dim text-sm leading-relaxed mt-1">{body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>

    <section id="engagements" className="section-padding container-padding border-t border-white/[0.06] scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeader index="03" eyebrow="Engagements" title="Start with" accent="one buying decision."
          subtitle="Choose a standalone assessment, a pilot with your publishing team or ongoing support across your portfolio. We quote each engagement privately." />
        <div className="grid lg:grid-cols-3 gap-5 sm:gap-6">
          {packages.map(({ term, name, body, decision }) => (
            <div key={name} className="glass-card flex flex-col" data-reveal>
              <p className="font-mono uppercase text-[11px] tracking-hud text-primary-green mb-4">{term}</p>
              <h3 className="text-xl font-display font-semibold text-white mb-3">{name}</h3>
              <p className="text-dim leading-relaxed flex-grow pb-6">{body}</p>
              <p className="text-white/90 text-sm border-t border-white/10 pt-4">{decision}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section id="faq" className="section-padding container-padding border-t border-white/[0.06] scroll-mt-20">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_2fr] lg:gap-16 items-start">
        <SectionHeader index="04" eyebrow="FAQ" title="Working with" accent="Gridstream." align="left" />
        <div className="divide-y divide-white/10" data-reveal>
          {faqs.map(({ q, a }) => (
            <div key={q} className="py-6 first:pt-0 last:pb-0">
              <h3 className="font-display font-semibold text-lg text-white mb-2">{q}</h3>
              <p className="text-dim leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="container-padding pb-16 sm:pb-24">
      <div className="glass-card max-w-7xl mx-auto text-center sm:py-14" data-reveal>
        <h2 className="font-display font-semibold text-white text-2xl sm:text-4xl">What should buyers know <span className="text-primary-green">about your product?</span></h2>
        <p className="max-w-xl mx-auto text-dim leading-relaxed mt-4 mb-7">Send us a product page and one question buyers ask your sales team. We’ll use them to scope the work and prepare a private quote.</p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-5">
          <QuoteButton />
          <a className="text-primary-green hover:underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </div>
    </section>
  </div>
)

export default AIVisibility
