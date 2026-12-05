import { useEffect, useState } from 'react'

const EXT = ['jpg', 'jpeg', 'png', 'webp']

// Tries public/<base>.jpg|jpeg|png|webp. Falls back to a friendly placeholder, never a broken image.
export function Photo({ base, alt = '', initials = '+', className = '', hint = true, onShape }) {
  const [i, setI] = useState(0)
  useEffect(() => setI(0), [base])
  if (i >= EXT.length) {
    return (
      <div className={`ph ${className}`} role="img" aria-label={alt}>
        <span>{initials}</span>
        {hint && <small>add photo: public/{base}.jpg</small>}
      </div>
    )
  }
  return <img className={className} src={`${import.meta.env.BASE_URL}${base}.${EXT[i]}`} alt={alt} onError={() => setI(i + 1)} onLoad={(e) => onShape && onShape(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)} />
}

export function Polaroid({ base, caption, r = 0, hint = false, initials = '+' }) {
  const [ratio, setRatio] = useState(1)
  const shape = (x) => setRatio(Math.min(1.25, Math.max(0.8, x)))
  return (
    <figure className={`polaroid ${caption ? '' : 'no-cap'}`} style={{ '--r': `${r}deg` }}>
      <i className="tape" />
      <div className="pol-img" style={{ aspectRatio: ratio }}><Photo base={base} alt={caption || 'Photo'} initials={initials} hint={hint} onShape={shape} /></div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

const TILES = ['#8a5cd0', '#e8628f', '#e9b44c', '#e8703b', '#4fc3d6']
export function BlockTitle({ text }) {
  let n = 0
  return (
    <h1 className="bt" aria-label={text}>
      {text.split(' ').map((w, wi) => (
        <span className="bt-word" key={wi} aria-hidden="true">
          {w.split('').map((ch, ci) => {
            const k = n++
            return <span key={ci} className="tile" style={{ background: TILES[k % TILES.length], '--r': `${[-6, 4, -3, 7, -5, 3][k % 6]}deg` }}>{ch}</span>
          })}
        </span>
      ))}
    </h1>
  )
}

export function Chunky({ children, kicker }) {
  return (
    <div className="chunky-wrap">
      {kicker && <p className="kicker">{kicker}</p>}
      <h1 className="chunky">{children}</h1>
    </div>
  )
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 40 90" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
      <path d="M22 4c-12 14 10 20 0 36s-10 22 0 38" />
      <path d="M12 68l10 12 11-14" />
    </svg>
  )
}

export const projectIcon = { tender: '📄', threatgraph: '🕸️', graphguard: '🛡️', parking: '🚗', triage: '🔍', outfit: '👗', auditor: '🧪', cinescope: '🎬' }

export function ProjectCard({ p, onClick }) {
  return (
    <button type="button" className="pcard" onClick={onClick}>
      <span className={`cover c-${p.color}`}>
        <span className="cover-ico" aria-hidden="true">{projectIcon[p.id] || '✨'}</span>
        <span className="cover-tags">{p.tag.map((t) => <i key={t}>{t}</i>)}</span>
      </span>
      <span className="pc-body">
        <span className="pc-status">{p.status}</span>
        <span className="pc-title">{p.title}</span>
        <span className="pc-text">{p.problem}</span>
        {p.stack.length > 0 && <span className="chips">{p.stack.slice(0, 4).map((s) => <i key={s} className="chip">{s}</i>)}</span>}
        <span className="pc-open">Open case file →</span>
      </span>
    </button>
  )
}
