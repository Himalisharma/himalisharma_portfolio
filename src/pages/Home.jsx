import { Link, useNavigate } from 'react-router-dom'
import { profile, intro, companies, experience, certifications, volunteering, journey, skills, projects, photos, person } from '../data.js'
import { Photo, Polaroid, Arrow, ProjectCard } from '../components/UI.jsx'
import TVs from '../components/TVs.jsx'

export default function Home() {
  const nav = useNavigate()
  const tiles = [
    ...experience.map((e) => ({ type: 'Internship', title: e.company, sub: e.role, when: e.when })),
    ...certifications.map((c) => ({ type: 'Certification', title: c.title, sub: c.issuer, when: '' })),
    ...volunteering.map((v) => ({ type: 'Volunteering', title: v.org.split(' · ')[0], sub: v.role, when: v.when })),
  ]
  const featured = ['tender', 'threatgraph', 'graphguard'].map((id) => projects.find((p) => p.id === id))

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="hero-copy">
          <h1 className="hero-h">
            <span className="h-a">Computer</span>
            <span className="h-b">SCIENCE <i>&amp;</i></span>
            <span className="h-c">Problem Solver</span>
          </h1>
          {intro.map((t, i) => <p key={i} className="hero-p">{t}</p>)}
          <div className="cta">
            <Link className="btn btn-dark" to="/me">Meet the real me →</Link>
            <Link className="btn btn-line" to="/me" state={{ scroll: 'resume' }}>View resume</Link>
          </div>
        </div>

        <div className="badge-col">
          <div className="badge">
            <div className="lanyard" aria-hidden="true"><i className="clip" /><i className="ring" /></div>
            <div className="id-card">
              <Photo base={photos.hero} alt={profile.name} initials="HS" />
              <span className="id-open"><i />Open to work</span>
            </div>
          </div>
          <Link className="pill-btn" to="/projects">Explore my work</Link>
          <Arrow />
        </div>

        <aside className="notebook">
          <h2>Where I've learned &amp; worked</h2>
          <div className="stickers">
            {companies.map((c) => (
              <div key={c.name} className={`sticker ${c.style}`} style={{ '--r': c.r }}>
                <b>{c.name}</b><small>{c.sub}</small>
              </div>
            ))}
          </div>
          <p className="nb-note">{profile.college} · Class of 2027</p>
        </aside>
      </section>

      {/* ---------- ABOUT BAND ---------- */}
      <section className="band">
        <div className="band-in">
          <div className="band-text">
            <p className="kicker">A little more than the résumé</p>
            <h2 className="band-h">{person.pivot}</h2>
            <p>She draws, collects tickets and tiny notes, loves animals (from a distance), and has an unreasonable attachment to random memories. She also genuinely loves solving problems.</p>
            <p className="quote-hand">“A little bit of tech, a little bit of art, a lot of music, an unreasonable attachment to random memories, and a whole lot of curiosity.”</p>
            <Link className="btn btn-dark" to="/me">Read the full story →</Link>
          </div>
          <div className="pol-fan">
            <Polaroid base={photos.me} r={-5} initials="H" hint />
            <Polaroid base={photos.gallery[0]} r={5} />
            <Polaroid base={photos.gallery[1]} r={-2} />
          </div>
        </div>
      </section>

      {/* ---------- EXPERIENCE (internships first) ---------- */}
      <section className="sec">
        <div className="sec-head">
          <h2 className="hand-h">Experience</h2>
          <Link to="/journey" className="more">Full details →</Link>
        </div>
        <div className="xp-tiles">
          {tiles.map((t, i) => (
            <Link key={t.title} to="/journey" className="ticket" style={{ '--r': `${[-1.5, 1.2, -0.8, 1.6][i % 4]}deg` }}>
              <span className="ticket-in">
                <small className="tk-type">{t.type}</small>
                <b className="tk-title">{t.title}</b>
                <span className="tk-sub">{t.sub}</span>
                {t.when && <span className="tk-when">{t.when}</span>}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- JOURNEY STRIP ---------- */}
      <section className="sec">
        <div className="sec-head">
          <h2 className="hand-h">My tech journey</h2>
          <Link to="/journey" className="more">See the full timeline →</Link>
        </div>
        <div className="strip">
          {journey.map((j, i) => (
            <article key={i} className="note-card" style={{ '--r': `${[-1.5, 1.2, -0.8, 1.6][i % 4]}deg` }}>
              <i className="tape" />
              <span className="nc-when">{j.when}</span>
              <h3>{j.title}</h3>
              <p>{j.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- SKILLS ---------- */}
      <section className="sec">
        <div className="sec-head"><h2 className="hand-h">My toolbox</h2></div>
        <div className="skills-grid">
          {skills.map((g, i) => (
            <div key={g.group} className="pad" style={{ '--r': `${[-0.8, 0.6, -0.4, 0.9, -0.6][i % 5]}deg` }}>
              <i className="tape" />
              <h3>{g.group}</h3>
              <div className="chips">{g.items.map((s) => <span key={s} className="chip">{s}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- PROJECTS ---------- */}
      <section className="sec">
        <div className="sec-head">
          <h2 className="hand-h">Things I've built</h2>
          <Link to="/projects" className="more">All projects →</Link>
        </div>
        <div className="pgrid">
          {featured.map((p) => <ProjectCard key={p.id} p={p} onClick={() => nav('/projects')} />)}
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="cta-sec">
        <h2 className="swap-h">Let's <span className="swap"><span><b>build</b><b>learn</b><b>create</b><b>talk</b><b>build</b></span></span> together</h2>
        <TVs />
        <Link className="btn btn-dark" to="/contact">Say hello →</Link>
      </section>
    </>
  )
}
