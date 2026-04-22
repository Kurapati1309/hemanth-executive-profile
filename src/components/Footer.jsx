import { NavLink } from 'react-router-dom'
import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <div className="footer__brand">{profile.name}</div>
          <p className="footer__copy">{profile.title}</p>
          <p className="footer__copy">
            Executive-style professional profile focused on modern data platforms, cloud delivery, and analytics engineering.
          </p>
        </div>

        <div>
          <h4 className="footer__title">Quick Links</h4>
          <div className="footer__links">
            <NavLink to="/about">About</NavLink>
            <NavLink to="/experience">Experience</NavLink>
            <NavLink to="/projects">Projects</NavLink>
            <NavLink to="/skills">Skills</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </div>
        </div>

        <div>
          <h4 className="footer__title">Connect</h4>
          <div className="footer__links">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={`tel:${profile.phone.replace(/[^\d+]/g, '')}`}>{profile.phone}</a>
            <span>{profile.location}</span>
          </div>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© 2026 {profile.name}. All rights reserved.</span>
        <span>Built as a premium multi-page React + Vite profile website.</span>
      </div>
    </footer>
  )
}
