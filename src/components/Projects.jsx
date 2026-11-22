import { profile, projects } from '../data/resume.js'
import { trackPointer } from '../hooks/hooks.js'
import { ArrowUpRightIcon, GitHubIcon } from './Icons.jsx'
import ProjectArt from './ProjectArt.jsx'
import Reveal from './Reveal.jsx'
import SectionHeader from './SectionHeader.jsx'
import './Projects.css'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeader
          index="03"
          eyebrow="Projects"
          title="Things I've built."
          subtitle="Side projects and campus builds: real-time systems, multi-role platforms and marketplaces."
        />

        <div className="projects-grid">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 100} className="project-reveal">
              <article className="card project-card" onPointerMove={trackPointer}>
                <ProjectArt name={project.art} />
                <div className="project-body">
                  <p className="project-kind">{project.kind}</p>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                  <ul className="project-points">
                    {project.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <ul className="chips chips--sm" aria-label="Tech stack">
                    {project.stack.map((tech) => (
                      <li className="chip" key={tech}>
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <div className="project-links">
                    {project.links.map((link) => (
                      <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="link-arrow">
                        {link.label}
                        <span className="sr-only"> for {project.title}</span>
                        <ArrowUpRightIcon size={16} />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="projects-more">
          <a className="btn btn-outline" href={profile.links.github} target="_blank" rel="noreferrer">
            <GitHubIcon size={18} />
            More on GitHub
          </a>
        </Reveal>
      </div>
    </section>
  )
}
