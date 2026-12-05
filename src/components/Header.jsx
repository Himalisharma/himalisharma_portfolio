import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { profile, nav } from '../data.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <div className="hdr-wrap">
      <header className="hdr">
        <Link to="/" className="brand" onClick={close}>{profile.name}</Link>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /><span /></button>
        <nav className={`links ${open ? 'open' : ''}`}>
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} onClick={close}>{n.label}</NavLink>
          ))}
        </nav>
      </header>
    </div>
  )
}
