import { profile, resume, skills, experience, volunteering, projects, education, certifications } from '../data.js'

// One-page, ATS-friendly resume. Content comes from data.js.
export default function ResumeSheet() {
  const picked = resume.projects.map((id) => projects.find((p) => p.id === id))
  const skillLine = (g) => skills.find((s) => s.group === g)?.items.join(', ')
  const rows = [
    ['Languages', skillLine('Languages')],
    ['AI & GenAI', skillLine('AI & GenAI')],
    ['Web & Backend', skillLine('Web & Backend')],
    ['Databases', skillLine('Databases')],
    ['Data & Cloud', [skillLine('Data & Analytics'), skillLine('Cloud & Tools')].join(', ')],
    ['Product & Process', skillLine('Product & process')],
    ['Security & Core', [skillLine('Security'), skillLine('CS core')].join(', ')],
  ]
  return (
    <div className="sheet">
      <h2>{profile.name}</h2>
      <div className="s-title">{resume.title}</div>
      <div className="s-contact">{[profile.email, profile.site.includes('your-portfolio') ? null : profile.site, profile.location].filter(Boolean).join(' | ')}</div>

      <h3>Summary</h3>
      <p>{resume.summary}</p>

      <h3>Skills</h3>
      <ul className="s-skills">
        {rows.map(([k, v]) => <li key={k}><b>{k}:</b> {v}</li>)}
      </ul>

      <h3>Experience</h3>
      {experience.map((e) => (
        <div className="s-item" key={e.id}>
          <div className="s-row"><span><b>{e.role}</b>, {e.company}</span><span>{e.when}</span></div>
          <ul>{e.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>
        </div>
      ))}

      <h3>Projects</h3>
      {picked.map((p) => (
        <div className="s-item" key={p.id}>
          <div className="s-row"><span><b>{p.title}</b> | {p.stack.slice(0, 5).join(', ')}</span></div>
          <ul>{p.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>
        </div>
      ))}

      <h3>Education</h3>
      {education.map((e) => (
        <div className="s-row" key={e.school}>
          <span><b>{e.school}</b>, {e.detail}{e.note ? ` (${e.note})` : ''}</span><span>{e.when}</span>
        </div>
      ))}

      <h3>Certification</h3>
      {certifications.map((c) => <div key={c.title}><b>{c.title}</b>, {c.issuer}</div>)}

      <h3>Leadership &amp; Volunteering</h3>
      {volunteering.map((v) => (
        <div className="s-item" key={v.id}>
          <div className="s-row"><span><b>{v.role}</b>, {v.org}</span><span>{v.when}</span></div>
          <ul>{v.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>
        </div>
      ))}
    </div>
  )
}
