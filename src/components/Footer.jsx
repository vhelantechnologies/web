import { COMPANY, waLink, SERVICES } from '../data'
import { Circuit } from './Patterns'

export default function Footer() {
  const year = new Date().getFullYear()
  const socials = [
    ['linkedin', 'LinkedIn', COMPANY.social.linkedin],
    ['instagram', 'Instagram', COMPANY.social.instagram],
    ['whatsapp', 'WhatsApp', waLink()],
    ['youtube', 'YouTube', COMPANY.social.youtube],
    ['x', 'X', COMPANY.social.x],
    ['mail', 'Email', `mailto:${COMPANY.email}`],
  ]
  return (
    <footer className="footer">
      <Circuit className="footer__circuit" />
      <div className="container footer__grid">
        <div className="footer__brand">
          <img src="img/logo-white.png" alt="Vhelan Technologies" className="footer__logo" width="220" height="56" />
          <p>Websites, mobile apps, custom software, AI, IoT devices and games for clients in India and worldwide. High quality at a low cost.</p>
          <div className="footer__social">
            {socials.filter(([, , href]) => href).map(([k, label, href]) => (
              <a key={k} href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})} aria-label={label}>
                <img src={`img/social-${k}.png`} alt="" />
              </a>
            ))}
          </div>
        </div>
        <div className="footer__col">
          <h4>Services</h4>
          {SERVICES.slice(0, 8).map((s) => <a key={s.id} href="#services">{s.name}</a>)}
        </div>
        <div className="footer__col">
          <h4>Company</h4>
          <a href="#why">Why Vhelan</a>
          <a href="#process">How we work</a>
          <a href="#work">Our work</a>
          <a href="#faq">FAQ</a>
        </div>
        <div className="footer__col">
          <h4>Contact</h4>
          <a href={waLink()} target="_blank" rel="noreferrer">{COMPANY.phoneDisplay}</a>
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          <span>{COMPANY.address}</span>
          <span>{COMPANY.hours}</span>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {year} {COMPANY.name}. All rights reserved.</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  )
}
