import { crispyExpress as c } from '../data/content.js'
import { Button, Reveal } from './ui.jsx'
import bg from '../theme/img/shape/15.jpg'
import wave from '../theme/img/shape/16.png'
import chicken from '../theme/img/food/fried-chicken.png'
import fries from '../theme/img/food/fries.png'

export default function CrispyExpress() {
  return (
    <section id="crispy-express" className="discount-area default-padding bg-theme bg-cover text-light overflow-hidden" style={{ backgroundImage: `url(${bg})` }}>
      <div className="wavesshape"><img src={wave} alt="" /></div>
      <div className="container">
        <div className="row align-center">
          <Reveal className="col-lg-6">
            <p className="mc-eyebrow-light">{c.eyebrow}</p>
            <h2 className="mc-crispy-title">
              {c.title} <span>{c.subtitle}</span>
            </h2>
            {c.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <Button href="#gallery" variant="light" className="mt-20">{c.cta}</Button>
          </Reveal>
          <Reveal className="col-lg-6" delay={100}>
            <div className="mc-crispy-art">
              <img className="mc-crispy-fries" src={fries} alt="" loading="lazy" />
              <img className="mc-crispy-chicken" src={chicken} alt="Bowl of crispy fried chicken with fries" loading="lazy" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
