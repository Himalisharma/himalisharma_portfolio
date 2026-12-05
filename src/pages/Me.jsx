import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { person, photos, OTHER_TAB } from '../data.js'
import { Chunky, Polaroid } from '../components/UI.jsx'
import ResumeSheet from '../components/ResumeSheet.jsx'

const ROT = [-4, 3, -2, 5, -3, 2]

export default function Me() {
  const { state } = useLocation()
  useEffect(() => {
    if (state?.scroll) {
      const t = setTimeout(() => document.getElementById(state.scroll)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120)
      return () => clearTimeout(t)
    }
  }, [state])

  return (
    <>
      <div className="no-print">
        <Chunky kicker={person.kicker}>{OTHER_TAB}</Chunky>

        {/* intro */}
        <section className="me-top">
          <div className="paper-note">
            <i className="tape" />
            <p className="me-hey"><b>Hey, I'm Himali!</b></p>
            {person.open.map((t, i) => <p key={i}>{t}</p>)}
            <p className="pivot">{person.pivot}</p>
          </div>
          <div className="me-side">
            <Polaroid base={photos.me} r={4} initials="H" hint />
            <div className="facts">
              {person.facts.map((f, i) => (
                <span key={f.k} className="fact" style={{ '--r': `${[-2, 2, -1, 3, -3][i % 5]}deg` }}><small>{f.k}</small>{f.v}</span>
              ))}
            </div>
          </div>
        </section>

        {/* little things */}
        <section className="sec">
          <h2 className="hand-h">The little things</h2>
          <div className="notes">
            {person.notes.map((n, i) => (
              <article key={n.title} className={`sticky s-${n.color} ${n.wide ? 'wide' : ''}`} style={{ '--r': `${[-1.6, 1.2, -0.8, 1.4, -1.2][i % 5]}deg` }}>
                <i className="pin" />
                <span className="s-ico" aria-hidden="true">{n.icon}</span>
                <h3>{n.title}</h3>
                <p>{n.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* photos: no captions, so any picture works */}
        <section className="sec">
          <h2 className="hand-h">Moments</h2>
          <div className="wall">
            {photos.gallery.map((g, i) => (
              <Polaroid key={g} base={g} r={ROT[i % ROT.length]} hint={i === 0} initials="♡" />
            ))}
          </div>
        </section>

        {/* in her own words */}
        <section className="band band-soft">
          <div className="band-in single">
            {person.why.map((t, i) => <p key={i} className={i === 0 ? 'lead-hand' : 'long'}>{t}</p>)}
            {person.still.map((t, i) => <p key={'s' + i} className="long">{t}</p>)}
          </div>
        </section>

        {/* resume header */}
        <section className="sec" id="resume">
          <h2 className="hand-h">My resume</h2>
          <p className="sub-hand">One page, ATS-friendly.</p>
          <div className="cta">
            <button className="btn btn-dark" onClick={() => window.print()}>⬇ Download PDF (Print → Save as PDF)</button>
          </div>
        </section>
      </div>

      <ResumeSheet />

      <div className="no-print">
        {/* closing */}
        <section className="closing">
          <h2 className="hand-h">{person.closing}</h2>
          <div className="c-chips">
            {person.closingChips.map((c, i) => (
              <span key={c} className={`c-chip cc-${i % 5}`} style={{ '--r': `${[-3, 2, -2, 3, -1][i % 5]}deg` }}>{c}</span>
            ))}
          </div>
          <p className="thanks">{person.thanks}</p>
        </section>
      </div>
    </>
  )
}
