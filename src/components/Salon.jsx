import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import './Salon.css'

const SALON_VIDEO = '/videos/salon-video.mp4'

const salonFeatures = [
  'Ferah, modern ve hijyenik salon ortamı',
  'Profesyonel ekipman ve kaliteli ürünler',
  'Konforlu koltuklar ve sakin atmosfer',
  'Her detayı düşünülmüş özenli hizmet',
]

export default function Salon() {
  const location = useLocation()
  const videoRef = useRef(null)
  const videoWrapRef = useRef(null)

  useEffect(() => {
    if (location.hash === '#salonumuz') {
      setTimeout(() => {
        document.getElementById('salonumuz')?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }
  }, [location])

  useEffect(() => {
    const video = videoRef.current
    const wrap = videoWrapRef.current
    if (!video || !wrap) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (video.ended) video.currentTime = 0
          video.muted = false
          video.play().catch(() => {
            video.muted = true
            video.play().catch(() => {})
          })
        } else {
          video.pause()
        }
      },
      { threshold: 0.35 }
    )

    observer.observe(wrap)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="salonumuz" className="salon">
      <div className="container salon__inner">
        <div className="salon__header">
          <span className="salon__badge">
            <span className="salon__badge-dot" />
            SALONUMUZ
          </span>

          <h2 className="salon__title">
            Saçların Kendini
            <br />
            <span className="salon__title-accent">En İyi Hissettiği Yer</span>
          </h2>
        </div>

        <div className="salon__layout">
          <div className="salon__content">
            <p className="salon__lead">
              <strong>Anka Sanat</strong> salonumuzda her köşe, her ayna ve her detay
              sizin konforunuz için tasarlandı. Videoda gördüğünüz gibi; temiz, düzenli
              ve sıcak bir ortamda kendinizi evinizde hissedin.
            </p>

            <ul className="salon__features">
              {salonFeatures.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p className="salon__note">
              Erzincan'da güzelliğinize değer katan bir deneyim için sizi salonumuza
              bekliyoruz.
            </p>
          </div>

          <div className="salon__video-wrap" ref={videoWrapRef}>
            <video
              ref={videoRef}
              className="salon__video"
              src={SALON_VIDEO}
              controls
              playsInline
              preload="metadata"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
