import { promo as c } from '../data/content.js'
import { photos } from '../data/images.js'
import { Button, Reveal } from './ui.jsx'
import wave from '../theme/img/shape/16.png'

export default function Promo() {
  return (
    <section className="video-bg-area mc-promo text-center text-light" style={{ backgroundImage: `url(${photos.promo})` }}>
      <div className="video-bg-content">
        <div className="container">
          <div className="row">
            <Reveal className="col-lg-8 offset-lg-2">
              <p className="mc-promo-eyebrow">{c.eyebrow}</p>
              <h2 className="title">{c.title}</h2>
              {c.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <Button href="#menu" className="mt-30">{c.cta}</Button>
            </Reveal>
          </div>
        </div>
      </div>
      <div className="wavesshape">
        <img src={wave} alt="" />
      </div>
    </section>
  )
}
