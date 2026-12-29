import { about as c } from '../data/content.js'
import { photos } from '../data/images.js'
import { Button, Reveal } from './ui.jsx'

export default function About() {
  return (
    <section id="about" className="about-style-two-area default-padding">
      <div className="container">
        <div className="row align-center">
          <div className="col-lg-6">
            <Reveal className="thumb-style-two mc-about-photo">
              <img src={photos.about} alt="Cafe counter and seating area" loading="lazy" />
            </Reveal>
          </div>
          <div className="col-lg-6">
            <Reveal className="mc-about-info">
              <p className="sub-heading">{c.eyebrow}</p>
              <h2 className="title">{c.title}</h2>
              {c.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p className="mc-belief">{c.belief}</p>
              <Button href="#leadership">{c.cta}</Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
