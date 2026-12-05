import { experience, volunteering, journey, education } from '../data.js'
import { Chunky } from '../components/UI.jsx'

function Case({ e }) {
  return (
    <article className="paper-note case-card">
      <i className="tape" />
      <div className="xp-head">
        <div>
          <h3>{e.role}</h3>
          <p className="xp-co">{e.company || e.org}</p>
        </div>
        <span className="date-tag">{e.when}</span>
      </div>
      <div className="case">
        <div><span className="cap">The problem</span><p>{e.problem}</p></div>
        <div><span className="cap">The build</span><p>{e.build}</p></div>
        <div><span className="cap">The result</span><p>{e.result}</p></div>
      </div>
      <ul className="bullets">{e.bullets.map((b, j) => <li key={j}>{b}</li>)}</ul>
      {e.stack && <div className="chips">{e.stack.map((s) => <i key={s} className="chip">{s}</i>)}</div>}
    </article>
  )
}

export default function Journey() {
  return (
    <>
      <Chunky kicker="How I got here">Experience</Chunky>
      <p className="lead">From a first Python script in semester one to tools real teams use.</p>

      <ol className="wave-tl">
        <svg className="wave" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true">
          <path d="M50 0C90 60 10 110 50 170S90 280 50 340 10 450 50 510 90 620 50 680 10 790 50 850 90 940 50 1000" />
        </svg>
        {journey.map((j, i) => (
          <li key={i} className={`wt ${i % 2 ? 'right' : 'left'}`}>
            <span className="wt-sticker" style={{ '--r': `${i % 2 ? 5 : -5}deg` }}>{j.when}</span>
            <div className="wt-card">
              <h3>{j.title}</h3>
              <p>{j.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <section className="sec">
        <h2 className="hand-h">Experience, in detail</h2>
        <div className="stack">{experience.map((e) => <Case key={e.id} e={e} />)}</div>
      </section>

      <section className="sec">
        <h2 className="hand-h">Volunteering &amp; leadership</h2>
        <div className="stack">{volunteering.map((v) => <Case key={v.id} e={v} />)}</div>
      </section>

      <section className="sec">
        <h2 className="hand-h">Education</h2>
        <div className="paper-note">
          <i className="tape" />
          {education.map((e) => (
            <div key={e.school} className="edu">
              <b>{e.school}</b>
              <span>{e.detail}</span>
              <small>{[e.when, e.note].filter(Boolean).join(' · ')}</small>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
