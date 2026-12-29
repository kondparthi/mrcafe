import { useState } from 'react'
import { FaEnvelope, FaPhone } from 'react-icons/fa6'
import { contact, getInTouch as c } from '../data/content.js'
import { Reveal } from './ui.jsx'

export default function Contact({ type, setType }) {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    try {
      const res = await fetch('./contact.php', { method: 'POST', body: new FormData(form) })
      const data = await res.json()
      if (!res.ok || !data.ok) throw new Error('not sent')
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="mc-contact default-padding bg-gray">
      <div className="container">
        <div className="row">
          <div className="col-lg-5">
            <Reveal className="mc-contact-info">
              <p className="sub-heading">{c.eyebrow}</p>
              <h2 className="title">{c.title}</h2>
              <p>{c.text}</p>
              <ul>
                <li>
                  <span className="mc-contact-icon"><FaPhone aria-hidden="true" /></span>
                  <div>
                    <h3>Phone Numbers</h3>
                    {contact.phones.map((p) => (
                      <a key={p} href={`tel:+91${p}`}>{p}</a>
                    ))}
                  </div>
                </li>
                <li>
                  <span className="mc-contact-icon"><FaEnvelope aria-hidden="true" /></span>
                  <div>
                    <h3>Email</h3>
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </div>
                </li>
              </ul>
            </Reveal>
          </div>
          <div className="col-lg-7">
            <Reveal className="contact-form-style-one mc-form" delay={100}>
              <form onSubmit={submit}>
                <div className="mc-field">
                  <label htmlFor="name">Name</label>
                  <input className="form-control" id="name" name="name" type="text" autoComplete="name" maxLength="100" required />
                </div>
                <div className="mc-field-row">
                  <div className="mc-field">
                    <label htmlFor="phone">Phone</label>
                    <input className="form-control" id="phone" name="phone" type="tel" autoComplete="tel" pattern="[0-9+\-\s]{10,16}" title="Enter a valid phone number" required />
                  </div>
                  <div className="mc-field">
                    <label htmlFor="email">Email</label>
                    <input className="form-control" id="email" name="email" type="email" autoComplete="email" maxLength="150" required />
                  </div>
                </div>
                <div className="mc-field">
                  <label htmlFor="type">Enquiry about</label>
                  <select className="form-control" id="type" name="type" value={type} onChange={(e) => setType(e.target.value)}>
                    {c.types.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="mc-field">
                  <label htmlFor="message">Message</label>
                  <textarea className="form-control" id="message" name="message" rows="5" maxLength="3000" required />
                </div>
                <div className="mc-trap" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input id="website" name="website" type="text" tabIndex="-1" autoComplete="off" />
                </div>
                <button type="submit" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : c.cta}
                </button>
                <div role="status" className="mc-form-status">
                  {status === 'sent' && <p className="is-ok">Thank you! Your enquiry has been sent. Our team will contact you.</p>}
                  {status === 'error' && (
                    <p className="is-error">
                      Your enquiry could not be sent. Please call{' '}
                      <a href={`tel:+91${contact.phones[0]}`}>{contact.phones[0]}</a> or email{' '}
                      <a href={`mailto:${contact.email}`}>{contact.email}</a>.
                    </p>
                  )}
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
