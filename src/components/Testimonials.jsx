import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, Autoplay, Pagination } from 'swiper/modules'
import { FaQuoteLeft } from 'react-icons/fa6'
import { testimonials as c } from '../data/content.js'
import { photos } from '../data/images.js'
import { Heading } from './ui.jsx'
import bg from '../theme/img/shape/4.jpg'

export default function Testimonials() {
  return (
    <section id="testimonials" className="testimonial-style-one-area default-padding bg-gray bg-cover text-center" style={{ backgroundImage: `url(${bg})` }}>
      <div className="container">
        <Heading eyebrow={c.eyebrow} title={c.title} text={c.text} />
        <div className="row">
          <div className="col-lg-8 offset-lg-2">
            <Swiper
              className="testimonial-pagination"
              modules={[A11y, Autoplay, Pagination]}
              rewind
              autoplay={{ delay: 5500, pauseOnMouseEnter: true }}
              pagination={{ clickable: true }}
            >
              {c.items.map((t) => (
                <SwiperSlide key={t.quote}>
                  <div className="testimonial-style-one">
                    <FaQuoteLeft className="mc-quote" aria-hidden="true" />
                    <blockquote className="content">
                      <p>“{t.quote}”</p>
                    </blockquote>
                    {t.name && <p className="mc-reviewer">{t.name}</p>}
                    {t.sample && <p className="mc-sample">Sample review</p>}
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="tm-proivder-thumb">
              <img src={photos.testimonialOne} alt="" loading="lazy" />
              <img src={photos.testimonialTwo} alt="" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
