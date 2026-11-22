import { experience } from '../data/resume.js'
import { trackPointer } from '../hooks/hooks.js'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import './Experience.css'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeader
          index="02"
          eyebrow="Experience"
          title="Where I've worked."
          subtitle="Shipping streaming platforms, APIs and AI products in production."
        />

        <ol className="timeline">
          {experience.map((job, i) => (
            <Reveal as="li" key={job.company} delay={i * 80} className="timeline-item">
              <span className={`timeline-dot${job.current ? ' is-current' : ''}`} aria-hidden="true" />
              <article className="card job-card" onPointerMove={trackPointer}>
                <header className="job-head">
                  <div>
                    <h3 className="job-role">{job.role}</h3>
                    <p className="job-company">
                      <span className="accent">@</span> {job.company}
                      {job.current && <span className="job-now">Current</span>}
                    </p>
                  </div>
                  <p className="job-period">{job.period}</p>
                </header>
                <p className="job-summary">{job.summary}</p>
                <ul className="job-points">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <ul className="chips" aria-label="Technologies">
                  {job.tags.map((tag) => (
                    <li className="chip" key={tag}>
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
