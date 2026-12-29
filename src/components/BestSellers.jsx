import { bestSellers as c } from '../data/content.js'
import { Button, Heading, Reveal } from './ui.jsx'
import bg from '../theme/img/shape/3.jpg'
import star from '../theme/img/icon/check.png'

export default function BestSellers() {
  return (
    <section id="menu" className="food-menu-style-two-area default-padding bg-cover" style={{ backgroundImage: `url(${bg})` }}>
      <div className="container">
        <Heading eyebrow={c.eyebrow} title={c.title} text={c.text} />
        <div>
          {c.groups.map((group) => (
            <div className="food-menu-style-two" key={group.alt}>
              <div className="row align-center">
                <div className="col-lg-5">
                  <Reveal className="food-menu-style-two-thumb">
                    <img src={group.photo} alt={group.alt} loading="lazy" />
                  </Reveal>
                </div>
                <div className="col-lg-7">
                  <Reveal className="food-menu-style-two-content">
                    <ul className="meal-items">
                      {group.items.map((item) => (
                        <li key={item.name}>
                          <div className="thumbnail">
                            <img src={item.photo} alt="" loading="lazy" />
                          </div>
                          <div className="content">
                            <div className="top">
                              <div className="title">
                                <h3>{item.name}</h3>
                              </div>
                              <img className="mc-star" src={star} alt="" />
                            </div>
                            <p>{item.text}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mc-center-cta">
          <Button href="#categories">{c.cta}</Button>
        </div>
      </div>
    </section>
  )
}
