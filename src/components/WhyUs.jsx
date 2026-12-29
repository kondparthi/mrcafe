import { why as c } from '../data/content.js'
import { photos } from '../data/images.js'
import { Reveal } from './ui.jsx'
import sunburst from '../theme/img/shape/7.jpg'
import cloche from '../theme/img/icon/12.png'

export default function WhyUs() {
  return (
    <section id="why-us" className="choose-us-style-one-area default-padding-bottom bg-gray">
      <div className="container">
        <Reveal className="choose-us-style-one-items">
          <div className="row align-center">
            <div className="col-xl-6 choose-us-style-one-info">
              <p className="sub-heading">{c.eyebrow}</p>
              <h2 className="title">{c.title}</h2>
              <p>{c.text}</p>
            </div>
            <div className="col-xl-6 text-light choose-us-style-one-content">
              <div className="choose-us-style-one-item bg-cover bg-theme" style={{ backgroundImage: `url(${sunburst})` }}>
                <div className="fun-fact-style-one text-center">
                  <img src={cloche} alt="" />
                  <p className="mc-tagline">{c.tagline}</p>
                </div>
              </div>
              <div className="choose-us-style-one-item">
                <div className="thumb mc-why-photo">
                  <img src={photos.why} alt="Customer enjoying fried chicken and fries" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <h3 className="mc-highlights-title">{c.highlightsTitle}</h3>
        <ol className="mc-highlights">
          {c.highlights.map((h, i) => (
            <Reveal as="li" key={h.title} delay={(i % 3) * 100}>
              <span className="mc-number" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h4>{h.title}</h4>
              <p>{h.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
