import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import WorkingHours from './WorkingHours'
import {
  ADDRESS,
  MAPS_EMBED_URL,
  MAPS_URL,
  PHONE,
  PHONE_DISPLAY,
  WHATSAPP_URL,
  getWhatsAppAppointmentUrl,
} from '../constants/contact'
import './ContactSection.css'

export default function ContactSection() {
  const location = useLocation()
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (location.hash === '#iletisim') {
      setTimeout(() => {
        document.getElementById('iletisim')?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }
  }, [location])

  const today = new Date().toISOString().split('T')[0]

  const handleSubmit = (e) => {
    e.preventDefault()
    const form = e.target
    const formData = {
      name: form.name.value.trim(),
      phone: form.phone.value.trim(),
      date: form.date.value,
      time: form.time.value,
      message: form.message.value.trim(),
    }

    window.location.href = getWhatsAppAppointmentUrl(formData)
    setSubmitted(true)
    form.reset()
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section id="iletisim" className="contact-section">
      <div className="container contact-section__inner">
        <span className="contact-section__badge">
          <span className="contact-section__badge-dot" />
          İLETİŞİM & RANDEVU
        </span>

        <h2 className="contact-section__title">
          Hazırsanız
          <br />
          <span className="contact-section__title-accent">Başlayalım</span>
        </h2>

        <div className="contact-section__divider">
          <span className="contact-section__divider-track">
            <span className="contact-section__divider-scissors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="22" height="22">
                <circle cx="6" cy="6" r="3" />
                <circle cx="6" cy="18" r="3" />
                <line x1="20" y1="4" x2="8.12" y2="15.88" />
                <line x1="14.47" y1="14.48" x2="20" y2="20" />
              </svg>
            </span>
          </span>
        </div>

        <p className="contact-section__intro">
          Konumumuzu Google Haritalar üzerinden görebilir, iletişim bilgilerimizden
          bize ulaşabilir veya formu doldurarak online randevu talebinde bulunabilirsiniz.
        </p>

        <div className="contact-section__grid">
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-section__map"
          >
            <iframe
              title="Anka Sanat Konum"
              src={MAPS_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </a>

          <div className="contact-section__info">
            <div className="contact-section__brand">
              <span className="contact-section__logo-main">ANKA SANAT</span>
              <span className="contact-section__logo-sub">KADIN KUAFÖRÜ • ERZİNCAN</span>
            </div>

            <div className="contact-section__info-block">
              <span className="contact-section__label">📍 ADRES</span>
              <p>{ADDRESS}</p>
            </div>

            <div className="contact-section__info-block">
              <span className="contact-section__label">📞 BİZİ ARAYIN</span>
              <a href={`tel:${PHONE}`}>{PHONE_DISPLAY}</a>
            </div>

            <div className="contact-section__info-block">
              <span className="contact-section__label">🕐 ÇALIŞMA SAATLERİ</span>
              <WorkingHours compact />
            </div>

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-section__directions"
            >
              Yol Tarifi
            </a>
          </div>

          <div className="contact-section__form-wrap">
            <h3 className="contact-section__form-title">Randevu Formu</h3>
            <p className="contact-section__form-desc">
              Formu doldurup gönderin; bilgileriniz hazır WhatsApp mesajına dönüşür ve doğrudan iletilir.
            </p>

            <form className="contact-section__form" onSubmit={handleSubmit}>
              <label className="contact-section__field">
                <span>Ad Soyad</span>
                <input type="text" name="name" placeholder="Adınız Soyadınız" required />
              </label>

              <label className="contact-section__field">
                <span>Telefon</span>
                <input type="tel" name="phone" placeholder="0 (5XX) XXX XX XX" required />
              </label>

              <div className="contact-section__field-row">
                <label className="contact-section__field">
                  <span>Tarih</span>
                  <input type="date" name="date" min={today} required />
                </label>
                <label className="contact-section__field">
                  <span>Randevu Saati</span>
                  <input type="time" name="time" required />
                </label>
              </div>

              <label className="contact-section__field">
                <span>Mesajınız</span>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Eklemek istediğiniz not varsa yazabilirsiniz..."
                />
              </label>

              <button type="submit" className="contact-section__submit">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                Randevu Oluştur
              </button>

              {submitted && (
                <p className="contact-section__success">
                  WhatsApp açılıyor… Mesajı göndererek randevu talebinizi iletebilirsiniz.
                </p>
              )}
            </form>

            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="contact-section__whatsapp-link">
              veya WhatsApp ile yazın
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
