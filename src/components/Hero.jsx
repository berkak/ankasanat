import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Hero.css'

const desktopBg = '/hero-bg.png'

const mobileSlides = [
  '/mobile-slide-1.png',
  '/mobile-slide-2.png',
  '/mobile-slide-3.png',
  '/mobile-slide-4.png',
]

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="6" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <line x1="20" y1="4" x2="8.12" y2="15.88" />
        <line x1="14.47" y1="14.48" x2="20" y2="20" />
        <line x1="8.12" y1="8.12" x2="12" y2="12" />
      </svg>
    ),
    title: 'KİŞİYE ÖZEL',
    desc: 'Yüz şeklinize ve saç yapınıza özel tasarım saç kesimleri.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    title: 'PREMİUM BAKIM',
    desc: 'Saç sağlığınızı koruyan profesyonel bakım ve ürünler.',
  },
]

export default function Hero() {
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia('(max-width: 1024px)').matches
  )
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1024px)')
    const onChange = (e) => {
      setIsMobile(e.matches)
      setCurrent(0)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!isMobile) return
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % mobileSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [isMobile])

  return (
    <section id="anasayfa" className="hero">
      <div className="hero__slider">
        <img
          src={desktopBg}
          alt=""
          className="hero__slide hero__slide--desktop hero__slide--active"
        />
        {mobileSlides.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`hero__slide hero__slide--mobile ${i === current ? 'hero__slide--active' : ''}`}
          />
        ))}
        <div className="hero__overlay" />
      </div>

      <div className="container hero__body">
        <div className="hero__content">
          <span className="hero__badge">
            <span className="hero__badge-dot" />
            ERZİNCAN'IN KALBİNDE
          </span>

          <h1 className="hero__title">
            Her Kadın Kendini
            <br />
            <span className="hero__title-accent">Özel Hissetmeli</span>
          </h1>

          <p className="hero__desc">
            Anka Sanat'ta saç kesiminden boyaya, keratin bakımından gelin başına
            kadar tüm güzellik ihtiyaçlarınız için profesyonel ekibimizle
            yanınızdayız.
          </p>

          <div className="hero__actions">
            <div className="hero__actions-row">
              <Link to="/#iletisim" className="hero__btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                Randevu Oluştur
              </Link>
              <a href="tel:+905304703099" className="hero__btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Hemen Ara
              </a>
            </div>
            <a href="https://maps.app.goo.gl/85gABzdkixyJsMxN6?g_st=ic" target="_blank" rel="noopener noreferrer" className="hero__btn hero__btn--wide hero__btn--link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>
                Yol Tarifi Al
                <small>Google Haritalar ile aç</small>
              </span>
            </a>
          </div>
        </div>

        <div className="hero__features">
          {features.map((f) => (
            <div key={f.title} className="hero__feature">
              <div className="hero__feature-icon">{f.icon}</div>
              <div>
                <h3 className="hero__feature-title">{f.title}</h3>
                <p className="hero__feature-desc">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
