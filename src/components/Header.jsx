import { useEffect, useState } from 'react'
import { FaBars, FaXmark, FaPhone } from 'react-icons/fa6'
import { contact, nav } from '../data/content.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      let current = nav[0].id
      for (const { id } of nav) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 140) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className={`mc-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="mc-header-inner">
        <a href="#home" className="mc-logo" onClick={() => setOpen(false)}>
          <img src="./images/logo.png" alt="Mr. CAFE - Something for All" width="746" height="210" />
        </a>

        <nav id="main-menu" className="mc-nav" aria-label="Main menu">
          <ul>
            {nav.map(({ label, id }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={active === id ? 'is-active' : ''}
                  aria-current={active === id ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mc-header-actions">
          <a className="mc-call" href={`tel:+91${contact.phones[0]}`} aria-label={`Call ${contact.phones[0]}`}>
            <FaPhone aria-hidden="true" />
            <span>{contact.phones[0]}</span>
          </a>
          <button
            type="button"
            className="mc-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="main-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <FaXmark /> : <FaBars />}
          </button>
        </div>
      </div>
    </header>
  )
}
