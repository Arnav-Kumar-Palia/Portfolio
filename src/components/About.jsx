import { about, experience, education, profile } from '../data/resume.js'
import { trackPointer, yearsSince } from '../hooks/hooks.js'
import { NamedIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import './About.css'

export default function About() {
  const years = yearsSince(profile.careerStart)
  const [current, previous] = experience
  const facts = [
    { label: 'Currently', value: `${current.role} @ ${current.company}` },
    { label: 'Previously', value: `${previous.role} @ ${previous.company}` },
    { label: 'Education', value: `B.Tech CSD, ${education[0].short}` },
    { label: 'Experience', value: `${years}+ years in industry` },
  ]

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeader index="01" eyebrow="About" title="From the video player to the platform behind it." />

        <div className="about-grid">
          <div className="about-copy">
            {about.paragraphs.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 80}>
                {p}
              </Reveal>
            ))}

            <Reveal as="dl" className="about-facts" delay={240}>
              {facts.map((fact) => (
                <div className="about-fact" key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </Reveal>
          </div>

          <div className="about-focus">
            {about.focus.map((item, i) => (
              <Reveal key={item.title} delay={i * 100} className="card focus-card" onPointerMove={trackPointer}>
                <span className="icon-tile">
                  <NamedIcon name={item.icon} size={22} />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
