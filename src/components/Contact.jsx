import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/resume.js'
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from './Icons.jsx'
import Reveal from './Reveal.jsx'
import './Contact.css'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal className="contact-card">
          <div className="contact-glow" aria-hidden="true" />
          <p className="eyebrow eyebrow--center">
            <span className="eyebrow-index">06</span>
            <span className="eyebrow-line" aria-hidden="true" />
            Contact
          </p>
          <h2 className="contact-title">
            Let&apos;s build something <span className="gradient-text">great</span> together.
          </h2>
          <p className="contact-text">
            Whether it&apos;s a role, a project or a question about streaming and playback, my inbox is open. I&apos;ll
            get back to you as soon as I can.
          </p>

          <div className="contact-email">
            <a className="btn btn-primary btn-lg" href={`mailto:${profile.email}`}>
              <MailIcon size={20} />
              {profile.email}
            </a>
            <button
              type="button"
              className="icon-btn icon-btn--lg"
              onClick={copyEmail}
              aria-label={copied ? 'Email copied' : 'Copy email address'}
              title={copied ? 'Copied!' : 'Copy email'}
            >
              {copied ? <CheckIcon size={20} /> : <CopyIcon size={20} />}
            </button>
            <span className="contact-toast" role="status" aria-live="polite">
              {copied ? 'Copied to clipboard' : ''}
            </span>
          </div>

          <ul className="contact-links">
            <li>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
                <LinkedInIcon size={18} />
                LinkedIn
                <ArrowUpRightIcon size={14} />
              </a>
            </li>
            <li>
              <a href={profile.links.github} target="_blank" rel="noreferrer">
                <GitHubIcon size={18} />
                GitHub
                <ArrowUpRightIcon size={14} />
              </a>
            </li>
            {profile.phone && (
              <li>
                <a href={profile.phone.href}>
                  <PhoneIcon size={18} />
                  {profile.phone.display}
                </a>
              </li>
            )}
            <li>
              <a href={profile.resume} download>
                <DownloadIcon size={18} />
                Résumé
              </a>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
