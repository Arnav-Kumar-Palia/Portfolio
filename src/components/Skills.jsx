import { skills } from '../data/resume.js'
import { trackPointer } from '../hooks/hooks.js'
import { NamedIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import './Skills.css'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeader
          index="04"
          eyebrow="Skills"
          title="My toolkit."
          subtitle="Languages, frameworks and tools I use to ship across the stack."
        />

        <div className="skills-grid">
          {skills.map((group, i) => (
            <Reveal key={group.title} delay={(i % 3) * 90} className="card skill-card" onPointerMove={trackPointer}>
              <header className="skill-head">
                <span className="icon-tile">
                  <NamedIcon name={group.icon} size={20} />
                </span>
                <h3>{group.title}</h3>
                <span className="skill-count">{String(group.items.length).padStart(2, '0')}</span>
              </header>
              <ul className="chips">
                {group.items.map((item) => (
                  <li className="chip chip--interactive" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
