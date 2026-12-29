import { FaLocationDot } from 'react-icons/fa6'
import { presence as c } from '../data/content.js'
import { Button, Counter, Reveal } from './ui.jsx'
import bg from '../theme/img/shape/7.jpg'

export default function Presence() {
  return (
    <section id="presence" className="mc-presence default-padding text-light bg-theme bg-cover" style={{ backgroundImage: `url(${bg})` }}>
      <div className="container">
        <div className="row">
          <Reveal className="col-lg-6">
            <p className="mc-eyebrow-light">{c.eyebrow}</p>
            <h2 className="title">{c.title}</h2>
            <ul className="mc-cities" aria-label="Cities">
              {c.cities.map((city) => (
                <li key={city}><FaLocationDot aria-hidden="true" /> {city}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="col-lg-6 mc-presence-text" delay={100}>
            {c.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </div>
        <ul className="mc-stats">
          {c.stats.filter((s) => s.show).map((s) => (
            <li key={s.label}>
              <strong><Counter value={s.value} /></strong>
              <h3>{s.label}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
        <div className="mc-center-cta">
          <Button href="#franchise" variant="light">{c.cta}</Button>
        </div>
      </div>
    </section>
  )
}
