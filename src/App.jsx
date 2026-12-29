import { useState } from 'react'
import { getInTouch } from './data/content.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import BestSellers from './components/BestSellers.jsx'
import About from './components/About.jsx'
import Categories from './components/Categories.jsx'
import WhyUs from './components/WhyUs.jsx'
import Promo from './components/Promo.jsx'
import Franchise from './components/Franchise.jsx'
import Presence from './components/Presence.jsx'
import Leadership from './components/Leadership.jsx'
import CrispyExpress from './components/CrispyExpress.jsx'
import Testimonials from './components/Testimonials.jsx'
import Gallery from './components/Gallery.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  // Franchise buttons pre-select the enquiry type in the contact form
  const [type, setType] = useState(getInTouch.types[0])
  return (
    <>
      <Header />
      <main>
        <Hero />
        <BestSellers />
        <About />
        <Categories />
        <WhyUs />
        <Promo />
        <Franchise onEnquire={setType} />
        <Presence />
        <Leadership />
        <CrispyExpress />
        <Testimonials />
        <Gallery />
        <Contact type={type} setType={setType} />
      </main>
      <Footer />
    </>
  )
}
