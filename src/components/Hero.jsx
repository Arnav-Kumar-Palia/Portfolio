import { marquee, profile } from '../data/resume.js'
import { useTypewriter } from '../hooks/hooks.js'
import {
  ArrowRightIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  NamedIcon,
} from './Icons.jsx'
import './Hero.css'

const s = (text) => ['str', `"${text}"`]
const list = (...items) => [
  ['punc', '['],
  ...items.flatMap((item, i) => (i ? [['punc', ', '], s(item)] : [s(item)])),
  ['punc', ']'],
]

// [tokenType, text] pairs per line, rendered as a highlighted code card.
const CODE = [
  [['kw', 'const '], ['var', 'engineer'], ['punc', ' = {']],
  [['key', '  name'], ['punc', ': '], s(profile.name), ['punc', ',']],
  [['key', '  role'], ['punc', ': '], s(profile.currentRole), ['punc', ',']],
  [['key', '  frontend'], ['punc', ': '], ...list('React', 'Shaka Player'), ['punc', ',']],
  [['key', '  backend'], ['punc', ': '], ...list('Spring Boot', 'Flask'), ['punc', ',']],
  [['key', '  streams'], ['punc', ': '], ...list('Live TV', 'VOD', 'nDVR'), ['punc', ',']],
  [
    ['key', '  playback'],
    ['punc', ': { '],
    ['key', 'abr'],
    ['punc', ': '],
    ['bool', 'true'],
    ['punc', ', '],
    ['key', 'drm'],
    ['punc', ': '],
    ['bool', 'true'],
    ['punc', ' },'],
  ],
  [['punc', '};']],
  [],
  [['kw', 'export default '], ['var', 'engineer'], ['punc', ';']],
]

export default function Hero() {
  const role = useTypewriter(profile.roles)

  return (
    <section id="top" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="status-pill hero-in" style={{ '--d': '0ms' }}>
            <span className="status-dot" aria-hidden="true" />
            {profile.currentRole}
          </p>

          <p className="hero-hello hero-in" style={{ '--d': '80ms' }}>
            Hi, I&apos;m
          </p>
          <h1 className="hero-name hero-in" style={{ '--d': '140ms' }}>
            {profile.name}
            <span className="accent">.</span>
          </h1>

          <p className="hero-role hero-in" style={{ '--d': '220ms' }}>
            <span className="hero-prompt" aria-hidden="true">
              ~/
            </span>
            <span aria-hidden="true">{role}</span>
            <span className="caret" aria-hidden="true" />
            <span className="sr-only">{profile.roles.join(', ')}</span>
          </p>

          <p className="hero-tagline hero-in" style={{ '--d': '300ms' }}>
            {profile.tagline}
          </p>

          <div className="hero-ctas hero-in" style={{ '--d': '380ms' }}>
            <a className="btn btn-primary" href="#projects">
              View my work
              <ArrowRightIcon size={18} />
            </a>
            <a className="btn btn-outline" href={profile.resume} download>
              <DownloadIcon size={18} />
              Download résumé
            </a>
          </div>

          <ul className="hero-socials hero-in" style={{ '--d': '460ms' }} aria-label="Profiles">
            <li>
              <a className="icon-btn" href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <GitHubIcon size={18} />
              </a>
            </li>
            <li>
              <a
                className="icon-btn"
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <LinkedInIcon size={18} />
              </a>
            </li>
            <li>
              <a className="icon-btn" href={`mailto:${profile.email}`} aria-label="Email">
                <MailIcon size={18} />
              </a>
            </li>
          </ul>
        </div>

        <div className="hero-visual hero-in" style={{ '--d': '260ms' }} aria-hidden="true">
          <div className="code-card">
            <div className="code-card-bar">
              <span className="code-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="code-tab">engineer.ts</span>
            </div>
            <pre className="code-body">
              <code>
                {CODE.map((line, i) => (
                  <span className="code-line" key={i}>
                    <span className="code-ln">{i + 1}</span>
                    <span>
                      {line.map(([type, text], j) => (
                        <span className={`tk-${type}`} key={j}>
                          {text}
                        </span>
                      ))}
                      {i === CODE.length - 1 && <span className="caret caret--code" />}
                    </span>
                  </span>
                ))}
              </code>
            </pre>
          </div>

          <div className="float-badge float-badge--a">
            <span className="float-badge-icon">
              <NamedIcon name="tv" size={18} />
            </span>
            <span>
              <strong>Live · VOD · nDVR</strong>
              <small>Smart-TV & web</small>
            </span>
          </div>
          <div className="float-badge float-badge--b">
            <span className="float-badge-icon">
              <NamedIcon name="signal" size={18} />
            </span>
            <span>
              <strong>HLS / DASH</strong>
              <small>ABR + DRM</small>
            </span>
          </div>
          <div className="float-badge float-badge--c">
            <span className="float-badge-icon">
              <NamedIcon name="server" size={18} />
            </span>
            <span>
              <strong>Spring Boot</strong>
              <small>REST · Microservices</small>
            </span>
          </div>
        </div>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marquee, ...marquee].map((item, i) => (
            <span className="marquee-item" key={i}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
