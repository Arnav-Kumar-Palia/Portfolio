import Reveal from './Reveal.jsx'

export default function SectionHeader({ index, eyebrow, title, subtitle, align = 'left' }) {
  return (
    <Reveal className={`section-head section-head--${align}`}>
      <p className="eyebrow">
        <span className="eyebrow-index">{index}</span>
        <span className="eyebrow-line" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </Reveal>
  )
}
