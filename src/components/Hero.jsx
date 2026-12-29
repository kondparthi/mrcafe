import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade } from 'swiper/modules'
import { hero } from '../data/content.js'
import { Button } from './ui.jsx'
import bg from '../theme/img/shape/14.jpg'
import plate from '../theme/img/food/chicken-wings-plate.png'
import chicken from '../theme/img/food/fried-chicken.png'
import burger from '../theme/img/food/chicken-burger.png'
import fries from '../theme/img/food/fries.png'
import coffee from '../theme/img/food/coffee.png'

export default function Hero() {
  return (
    <section
      id="home"
      className="banner-area banner-style-six mc-hero bg-dark text-light bg-cover"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="container">
        <div className="content">
          <div className="row align-center">
            <div className="col-lg-6 mc-hero-text">
              <p className="mc-hero-eyebrow">{hero.eyebrow}</p>
              <h1>{hero.title}</h1>
              <p>{hero.text}</p>
              <div className="mc-buttons">
                <Button href="#menu">{hero.primary}</Button>
                <Button href="#franchise" variant="light">{hero.secondary}</Button>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="thumb">
                <Swiper
                  modules={[Autoplay, EffectFade]}
                  effect="fade"
                  fadeEffect={{ crossFade: true }}
                  speed={1200}
                  autoplay={{ delay: 4500, disableOnInteraction: false }}
                  rewind
                >
                  <SwiperSlide>
                    <div className="mc-spread" role="img" aria-label="Fried chicken, chicken burger, fries and coffee">
                      <img className="mc-spread-fries" src={fries} alt="" />
                      <img className="mc-spread-burger" src={burger} alt="" />
                      <img className="mc-spread-chicken" src={chicken} alt="" />
                      <img className="mc-spread-coffee" src={coffee} alt="" />
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="mc-plate">
                      <img src={plate} alt="Plate of crispy chicken with a creamy dip" />
                    </div>
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
