import { leadership as c } from '../data/content.js'
import { photos } from '../data/images.js'
import { Reveal } from './ui.jsx'

export default function Leadership() {
  return (
    <section id="leadership" className="mc-leadership default-padding">
      <div className="container">
        <div className="row align-center">
          <div className="col-lg-5">
            <Reveal className="mc-director">
              {photos.director ? (
                <img src={photos.director} alt={c.name} loading="lazy" />
              ) : (
                <div className="mc-monogram" aria-hidden="true">{c.initials}</div>
              )}
              <div className="mc-director-card">
                <h3>{c.name}</h3>
                <p>{c.role}</p>
              </div>
            </Reveal>
          </div>
          <div className="col-lg-6 offset-lg-1">
            <Reveal>
              <p className="sub-heading">{c.eyebrow}</p>
              <h2 className="title">{c.title}</h2>
              <p>{c.introBefore}<strong>{c.name}</strong>{c.introAfter}</p>
              {c.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
