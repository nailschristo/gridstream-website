import React from 'react'

// A workflow diagram, not a live system status indicator. Each strand forks
// from the same brief, reaches a specialist, and rejoins the decision path.
const stages = ['Ingest', 'Parse', 'Verify', 'Reason', 'Compose', 'Deliver']
export default function AgentMesh() {
  return (
    <svg className="mesh" viewBox="0 0 620 408" aria-hidden="true" fill="none">
      {[78, 122, 161, 201].map((r) => (
        <circle
          key={r}
          cx="310"
          cy="204"
          r={r}
          stroke="#a8d7ff"
          strokeOpacity=".18"
          strokeDasharray="2 5"
        />
      ))}
      {stages.map((label, index) => {
        const y = 44 + index * 64
        const color = index % 2 ? '#78b9ff' : '#48d8a0'
        return (
          <g key={label}>
            {Array.from({ length: 9 }, (_, i) => {
              const lead = 140 + i * 10
              const path = `M60 204 C${lead} 204 ${300 - lead / 2} ${y} 310 ${y} S${620 - lead} 204 560 204`
              return <path key={i} d={path} stroke={color} strokeOpacity={i === 4 ? 0.8 : 0.17} />
            })}
            <path
              className="signal"
              style={{ animationDelay: `${-0.54 * index}s` }}
              d={`M60 204 C180 204 210 ${y} 310 ${y} S440 204 560 204`}
              stroke="white"
              strokeWidth="2.5"
              pathLength="100"
            />
            <rect
              x="248"
              y={y - 19}
              width="124"
              height="38"
              rx="19"
              stroke={color}
              strokeOpacity=".6"
              fill="#0b1a2c"
            />
            <text x="310" y={y + 6} fontSize="18" textAnchor="middle" fill="white">
              {label}
            </text>
          </g>
        )
      })}
      {['Brief', 'Output'].map((name, i) => (
        <g key={name} transform={`translate(${60 + i * 500} 204)`}>
          <circle r="34" fill="#081522" stroke="#48d8a0" strokeOpacity=".5" />
          <circle r="25" fill="#102b36" stroke="#48d8a0" />
          <path d="M-9 0H9M2 -7L9 0L2 7" stroke="#48d8a0" strokeWidth="2" />
          <text y="62" textAnchor="middle" fill="#c2d6e9" fontSize="17">
            {name}
          </text>
        </g>
      ))}
    </svg>
  )
}
