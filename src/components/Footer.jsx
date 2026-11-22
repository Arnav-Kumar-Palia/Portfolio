import { profile } from '../data/resume.js'
import { ArrowUpIcon } from './Icons.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React &amp; Vite.
        </p>
        <a href="#top" className="footer-top">
          Back to top
          <ArrowUpIcon size={16} />
        </a>
      </div>
    </footer>
  )
}
