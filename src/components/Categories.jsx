import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, Autoplay, Pagination } from 'swiper/modules'
import { categories as c } from '../data/content.js'
import { Heading } from './ui.jsx'
import bg from '../theme/img/shape/3.png'

export default function Categories() {
  return (
    <section id="categories" className="food-cat-area default-padding bg-gray" style={{ backgroundImage: `url(${bg})` }}>
      <div className="container">
        <Heading eyebrow={c.eyebrow} title={c.title} text={c.text} />
        <Swiper
          className="food-cat-carousel text-light"
          modules={[A11y, Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={1.15}
          rewind
          autoplay={{ delay: 3500, pauseOnMouseEnter: true }}
          pagination={{ clickable: true }}
          breakpoints={{ 600: { slidesPerView: 2 }, 992: { slidesPerView: 3 } }}
        >
          {c.items.map((item) => (
            <SwiperSlide key={item.name}>
              <div className="food-cat-item">
                <div className="mc-cat" style={{ backgroundImage: `url(${item.photo})` }}>
                  <h3>{item.name}</h3>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
