import { useState } from 'react'
import { profile, photos } from '../data.js'
import { Photo } from '../components/UI.jsx'
import TVs from '../components/TVs.jsx'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  // No backend: opens the visitor's mail app pre-filled.
  // To receive messages directly, swap for a Formspree / Web3Forms endpoint.
  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Hello from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <>
      <section className="cta-sec top">
        <h1 className="swap-h">Let's <span className="swap"><span><b>talk</b><b>build</b><b>learn</b><b>create</b><b>talk</b></span></span> together</h1>
        <div className="avail">
          <div className="avatar"><Photo base={photos.hero} alt={profile.name} initials="HS" hint={false} /></div>
          <div>
            <b>{profile.name}</b>
            <span className="open-pill"><i />Open to work</span>
            <p>{profile.availability}</p>
          </div>
        </div>
      </section>

      <div className="contact-grid">
        <form className="paper-note form" onSubmit={submit}>
          <i className="tape" />
          <h2 className="hand-h">Drop me a note</h2>
          <label>Your name<input required value={form.name} onChange={set('name')} placeholder="Your name" /></label>
          <label>Your email<input required type="email" value={form.email} onChange={set('email')} placeholder="you@company.com" /></label>
          <label>Message<textarea required rows="5" value={form.message} onChange={set('message')} placeholder="Hi Himali, we're building… and we'd love to chat." /></label>
          <button className="btn btn-dark" type="submit">Send message →</button>
        </form>
        <TVs />
      </div>
    </>
  )
}
