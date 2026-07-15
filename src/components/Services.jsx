import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { serviceCategories } from '../constants/services'
import ServiceCard from './ServiceCard'
import './Services.css'

export default function Services() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash === '#hizmetler') {
      setTimeout(() => {
        document.getElementById('hizmetler')?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }
  }, [location])

  return (
    <section id="hizmetler" className="services">
      <div className="container services__inner">
        <span className="services__badge">
          <span className="services__badge-dot" />
          HİZMETLERİMİZ
        </span>

        <div className="about-page__divider">
          <span className="about-page__divider-track">
            <span className="about-page__divider-scissors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="22" height="22">
                <circle cx="6" cy="6" r="3" />
                <circle cx="6" cy="18" r="3" />
                <line x1="20" y1="4" x2="8.12" y2="15.88" />
                <line x1="14.47" y1="14.48" x2="20" y2="20" />
              </svg>
            </span>
          </span>
        </div>

        {serviceCategories.map((category) => (
          <div key={category.title} className="services__category">
            <h3 className="services__category-title">{category.title}</h3>
            <div className="services__grid">
              {category.items.map((item) => (
                <ServiceCard key={item.id} item={item} variant="home" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
