import { profile, socials } from '../data.js'

export default function TVs() {
  const items = [
    ...socials.map((s) => ({ label: s.label, href: s.href, glyph: s.short, cls: 'tv-' + s.short })),
    { label: 'Email', href: `mailto:${profile.email}`, glyph: '@', cls: 'tv-mail' },
  ]
  return (
    <div className="tvs">
      {items.map((t, i) => (
        <a key={t.label} className={`tv ${t.cls}`} style={{ '--r': `${[-2, 2, 1.5, -1.5][i % 4]}deg` }} href={t.href} target={t.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer noopener">
          <span className="screen"><b>{t.glyph}</b><em>{t.label}</em></span>
          <span className="knobs"><i /><i /><u /></span>
        </a>
      ))}
    </div>
  )
}
