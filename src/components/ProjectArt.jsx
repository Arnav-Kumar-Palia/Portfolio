// Small theme-aware illustrations for the project cards (colors come from CSS).

function ChatArt() {
  return (
    <svg viewBox="0 0 320 170" role="presentation">
      <circle cx="20" cy="50" r="11" className="art-muted" />
      <rect x="38" y="30" width="168" height="40" rx="20" className="art-muted" />
      <rect x="58" y="43" width="98" height="6" rx="3" className="art-line" />
      <rect x="58" y="54" width="62" height="5" rx="2.5" className="art-line art-line--dim" />

      <circle cx="300" cy="104" r="11" className="art-accent" />
      <rect x="114" y="84" width="170" height="40" rx="20" className="art-accent" />
      <rect x="134" y="97" width="100" height="6" rx="3" className="art-line-accent" />
      <rect x="134" y="108" width="66" height="5" rx="2.5" className="art-line-accent art-line--dim" />
      <path d="M246 104l4 4 7-8M254 108l7-8" className="art-stroke art-stroke--thin" />

      <rect x="38" y="134" width="60" height="24" rx="12" className="art-muted" />
      <circle cx="54" cy="146" r="3" className="art-dot" />
      <circle cx="68" cy="146" r="3" className="art-dot" style={{ animationDelay: '0.15s' }} />
      <circle cx="82" cy="146" r="3" className="art-dot" style={{ animationDelay: '0.3s' }} />
    </svg>
  )
}

function NetworkArt() {
  const pills = [
    { x: 24, y: 26, w: 72, label: 'Admin' },
    { x: 224, y: 26, w: 84, label: 'Professor' },
    { x: 24, y: 116, w: 76, label: 'Student' },
    { x: 224, y: 116, w: 72, label: 'Email' },
  ]
  return (
    <svg viewBox="0 0 320 170" role="presentation">
      <path d="M96 40C112 40 112 78 128 78" className="art-flow" />
      <path d="M100 130C114 130 114 92 128 92" className="art-flow" />
      <path d="M224 40C208 40 208 78 192 78" className="art-flow" />
      <path d="M224 130C208 130 208 92 192 92" className="art-flow" />

      {pills.map((p) => (
        <g key={p.label}>
          <rect x={p.x} y={p.y} width={p.w} height="28" rx="14" className="art-muted" />
          <text x={p.x + p.w / 2} y={p.y + 18} textAnchor="middle" className="art-text">
            {p.label}
          </text>
        </g>
      ))}

      <rect x="128" y="62" width="64" height="46" rx="14" className="art-solid" />
      <text x="160" y="90" textAnchor="middle" className="art-text art-text--ink art-text--lg">
        TA
      </text>
    </svg>
  )
}

function HomeArt() {
  return (
    <svg viewBox="0 0 320 170" role="presentation">
      <path d="M28 140H190" className="art-stroke-dim" />
      <path d="M146 62V48h12v24" className="art-stroke" />
      <path d="M46 92 110 40l64 52" className="art-stroke" />
      <path d="M60 82v58h100V82" className="art-stroke" />
      <path d="M98 140v-28h24v28" className="art-stroke" />
      <rect x="132" y="96" width="16" height="16" rx="2" className="art-accent" />
      <rect x="72" y="96" width="16" height="16" rx="2" className="art-accent" />

      <rect x="200" y="42" width="104" height="92" rx="14" className="art-muted" />
      <rect x="214" y="56" width="62" height="6" rx="3" className="art-line" />
      <rect x="214" y="68" width="42" height="5" rx="2.5" className="art-line art-line--dim" />
      <rect x="214" y="80" width="54" height="5" rx="2.5" className="art-line art-line--dim" />
      <rect x="214" y="100" width="76" height="22" rx="11" className="art-solid" />
      <text x="252" y="115" textAnchor="middle" className="art-text art-text--ink">
        Buy now
      </text>
    </svg>
  )
}

const ART = { chat: ChatArt, network: NetworkArt, home: HomeArt }

export default function ProjectArt({ name }) {
  const Art = ART[name] ?? ChatArt
  return (
    <div className="project-art" aria-hidden="true">
      <Art />
    </div>
  )
}
