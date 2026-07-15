import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Header.css'

const navLinks = [
  { label: 'Blog', href: '/blog' },
  { label: 'Hakkımızda', href: '/hakkimizda' },
  { label: 'Hizmetlerimiz', href: '/#hizmetler' },
  { label: 'Salonumuz', href: '/#salonumuz' },
  { label: 'İletişim', href: '/#iletisim' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="header__logo" onClick={closeMenu}>
          <span className="header__logo-main">ANKA SANAT</span>
          <span className="header__logo-sub">KADIN KUAFÖRÜ</span>
        </Link>

        <nav className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`header__link ${location.pathname === link.href ? 'header__link--active' : ''}`}
              onClick={closeMenu}
            >
              {link.label}
              {link.hasDropdown && (
                <svg className="header__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              )}
            </Link>
          ))}

          <div className="header__actions header__actions--mobile">
            <a href="tel:+905304703099" className="header__btn header__btn--filled" onClick={closeMenu}>
              Hemen Ara
            </a>
            <Link to="/#iletisim" className="header__btn header__btn--accent" onClick={closeMenu}>
              Randevu Oluştur
            </Link>
          </div>
        </nav>

        <div className="header__actions header__actions--desktop">
          <a href="tel:+905304703099" className="header__btn header__btn--filled">
            Hemen Ara
          </a>
          <Link to="/#iletisim" className="header__btn header__btn--accent">
            Randevu Oluştur
          </Link>
        </div>

        <button
          type="button"
          className={`header__burger ${menuOpen ? 'header__burger--open' : ''}`}
          aria-label="Menü"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
