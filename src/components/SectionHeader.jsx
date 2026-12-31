import React from 'react'
export default function SectionHeader({ index, eyebrow, title, accent, subtitle, align }) {
  return (
    <div className={`chapter ${align === 'left' ? 'compact' : ''}`} data-reveal>
      <div>
        <p className="eyeline">
          {index && <span>{index}</span>}
          {eyebrow}
        </p>
        <h2 className="section-title">
          {title}
          {accent && <span className="text-primary-green"> {accent}</span>}
        </h2>
      </div>
      {subtitle && <p className="chapter-sub">{subtitle}</p>}
    </div>
  )
}
