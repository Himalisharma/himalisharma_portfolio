import { Link } from 'react-router-dom'
import { profile, socials } from '../data.js'

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="ftr-in">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span className="ftr-links">
          {socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noreferrer noopener">{s.label}</a>)}
        </span>
        <Link to="/me" state={{ scroll: 'resume' }} className="dl">💾 Download CV</Link>
      </div>
    </footer>
  )
}
