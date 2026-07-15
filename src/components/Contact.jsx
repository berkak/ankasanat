import WorkingHours from './WorkingHours'
import { ADDRESS, PHONE, PHONE_DISPLAY } from '../constants/contact'
import './Contact.css'

export default function Contact() {
  return (
    <section id="iletisim" className="contact">
      <div className="container">
        <h2 className="section-title">İletişim</h2>
        <p className="section-subtitle">Randevu almak veya bilgi almak için bize ulaşın</p>
        <div className="contact__grid">
          <div className="contact__card contact__card--wide">
            <div className="contact__icon">📍</div>
            <h3>Adres</h3>
            <p>{ADDRESS}</p>
          </div>
          <div className="contact__card">
            <div className="contact__icon">📞</div>
            <h3>Telefon</h3>
            <p>
              <a href={`tel:${PHONE}`}>{PHONE_DISPLAY}</a>
            </p>
          </div>
          <div className="contact__card contact__card--wide">
            <div className="contact__icon">🕐</div>
            <h3>Çalışma Saatleri</h3>
            <WorkingHours />
          </div>
          <div className="contact__card">
            <div className="contact__icon">📱</div>
            <h3>Sosyal Medya</h3>
            <p>@ankasanat</p>
          </div>
        </div>
        <div className="contact__cta">
          <a href={`tel:${PHONE}`} className="btn btn-primary">
            Hemen Ara
          </a>
        </div>
      </div>
    </section>
  )
}
