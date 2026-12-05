import { certifications, alsoStudied } from '../data.js'
import { BlockTitle } from '../components/UI.jsx'

export default function Certifications() {
  return (
    <>
      <BlockTitle text="CERTIFICATIONS" />
      <div className="certs">
        {certifications.map((c) => (
          <article key={c.title} className="certificate">
            <div className="cert-in">
              <span className="rosette" aria-hidden="true">🏅</span>
              <p className="cert-issuer">{c.issuer}</p>
              <h2>{c.title}</h2>
              <p className="cert-text">{c.text}</p>
              {c.link && c.link !== '#' && <a className="btn btn-dark btn-sm" href={c.link} target="_blank" rel="noreferrer noopener">View credential ↗</a>}
            </div>
          </article>
        ))}
      </div>

      <section className="sec">
        <h2 className="hand-h">Also studied</h2>
        <div className="postits">
          {alsoStudied.map((a, i) => (
            <div key={a} className={`postit pi-${i % 4}`} style={{ '--r': `${[-3, 2, -1.5, 3, -2][i % 5]}deg` }}>{a}</div>
          ))}
        </div>
      </section>
    </>
  )
}
