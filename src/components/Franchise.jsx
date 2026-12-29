import { franchise as c, getInTouch } from '../data/content.js'
import { photos } from '../data/images.js'
import { Button, Reveal } from './ui.jsx'

export default function Franchise({ onEnquire }) {
  return (
    <section id="franchise" className="reservation-style-one-area default-padding">
      <div className="container">
        <Reveal className="reservation-style-one-items bg-dark text-light mc-franchise">
          <div className="mc-franchise-photo">
            <img src={photos.franchise} alt="Modern cafe outlet with seating and counter" loading="lazy" />
          </div>
          <div className="mc-franchise-info">
            <p className="sub-heading">{c.eyebrow}</p>
            <h2 className="title">{c.title}</h2>
            {c.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <h3>{c.listTitle}</h3>
            <ul className="list-style-one">
              {c.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="mc-buttons">
              <Button href="#contact" onClick={() => onEnquire(getInTouch.types[1])}>{c.primary}</Button>
              <Button href="#contact" variant="light" onClick={() => onEnquire(getInTouch.types[0])}>{c.secondary}</Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
