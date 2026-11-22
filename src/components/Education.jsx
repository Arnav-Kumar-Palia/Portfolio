import { education } from '../data/resume.js'
import { trackPointer } from '../hooks/hooks.js'
import { GradCapIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import './Education.css'

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeader index="05" eyebrow="Education" title="Where I studied." />

        <div className="edu-grid">
          {education.map((item, i) => (
            <Reveal key={item.school} delay={i * 100} className="card edu-card" onPointerMove={trackPointer}>
              <div className="edu-top">
                <span className="icon-tile">
                  <GradCapIcon size={22} />
                </span>
                <span className="edu-period">{item.period}</span>
              </div>
              <h3 className="edu-school">{item.school}</h3>
              <p className="edu-degree">{item.degree}</p>
              <p className="edu-location">{item.location}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
