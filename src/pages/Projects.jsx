import { useMemo, useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { projects } from '../data.js'
import { BlockTitle, ProjectCard, projectIcon } from '../components/UI.jsx'

export default function Projects() {
  const tags = useMemo(() => ['All', ...new Set(projects.flatMap((p) => p.tag))], [])
  const [tag, setTag] = useState('All')
  const [open, setOpen] = useState(null)
  const list = projects.filter((p) => tag === 'All' || p.tag.includes(tag))

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <BlockTitle text="ALL PROJECTS" />
      <div className="filters">
        {tags.map((t) => (
          <button key={t} className={`filter ${tag === t ? 'on' : ''}`} onClick={() => setTag(t)}>{t}</button>
        ))}
      </div>

      <div className="pgrid">
        {list.map((p) => <ProjectCard key={p.id} p={p} onClick={() => setOpen(p)} />)}
      </div>

      {open && createPortal(
        <div className="modal-bg" onClick={() => setOpen(null)}>
          <div className="modal paper-note" role="dialog" aria-modal="true" aria-label={open.title} onClick={(e) => e.stopPropagation()}>
            <button className="modal-x" onClick={() => setOpen(null)} aria-label="Close">✕</button>
            <span className={`cover c-${open.color} cover-sm`}><span className="cover-ico">{projectIcon[open.id]}</span></span>
            <span className="pc-status">{open.status}</span>
            <h2 className="modal-h">{open.title}</h2>
            <div className="case one">
              <div><span className="cap">The problem</span><p>{open.problem}</p></div>
              <div><span className="cap">The build</span><p>{open.build}</p></div>
              {open.impact && <div><span className="cap">The impact</span><p>{open.impact}</p></div>}
            </div>
            {open.stack.length > 0 && <div className="chips">{open.stack.map((s) => <i key={s} className="chip">{s}</i>)}</div>}
            {open.link && open.link !== '#' && <a className="btn btn-dark btn-sm" href={open.link} target="_blank" rel="noreferrer noopener">View on GitHub ↗</a>}
          </div>
        </div>,
        document.body
      )}
    </>
  )
}
