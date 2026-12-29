import { FaEnvelope, FaPhone } from 'react-icons/fa6'
import { contact, hero, nav, presence } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="mc-footer bg-dark text-light">
      <div className="container">
        <div className="mc-footer-grid">
          <div>
            <img className="mc-footer-logo" src="./images/logo.png" alt="Mr. CAFE" width="746" height="210" loading="lazy" />
            <p>{hero.title}</p>
          </div>
          <div>
            <h2>Explore</h2>
            <ul className="mc-footer-links">
              {nav.map(({ label, id }) => (
                <li key={id}><a href={`#${id}`}>{label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Our Presence</h2>
            <p>{presence.cities.join(', ')} and other locations.</p>
          </div>
          <div>
            <h2>Contact Info</h2>
            <ul>
              {contact.phones.map((p) => (
                <li key={p}><FaPhone aria-hidden="true" /> <a href={`tel:+91${p}`}>{p}</a></li>
              ))}
              <li><FaEnvelope aria-hidden="true" /> <a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            </ul>
          </div>
        </div>
        <p className="mc-copyright">© {new Date().getFullYear()} Mr. CAFE. DEVTANS FOODS PVT. LTD. All Rights Reserved.</p>
      </div>
    </footer>
  )
}
