import { useEffect } from 'react'
import { Link, useNavigationType } from 'react-router-dom'
import WorkingHours from '../components/WorkingHours'
import {
  ADDRESS,
  MAPS_EMBED_URL,
  MAPS_URL,
  PHONE,
  PHONE_DISPLAY,
} from '../constants/contact'
import './AboutPage.css'

const stats = [
  { num: '10+', label: 'YILLIK DENEYİM', desc: 'Sürekli eğitim alan profesyonel ekip.' },
  { num: '2000+', label: 'MUTLU MİSAFİR', desc: 'Düzenli olarak bize dönen misafir oranı çok yüksek.' },
  { num: '4.7 / 5', label: 'GOOGLE PUANI', desc: "Yorumlarda en çok 'samimiyet' ve 'özen' vurgulanıyor." },
]

const whyItems = [
  {
    title: 'Kişiye özel danışmanlık',
    desc: 'İlk gelişinizde saçınızı ve beklentilerinizi detaylıca dinleyip en doğru planı çıkarıyoruz.',
    icon: '👤',
  },
  {
    title: 'Seçili profesyonel ürünler',
    desc: 'Saç sağlığını koruyan, uzun süre kalıcı sonuç sağlayan profesyonel markalarla çalışıyoruz.',
    icon: '🧴',
  },
  {
    title: 'Randevuya saygı',
    desc: 'Saatlerinize önem veriyor, mümkün olduğunca beklemeden hizmet almanızı hedefliyoruz.',
    icon: '🕐',
  },
  {
    title: 'Şeffaf fiyat politikası',
    desc: 'İşleme başlamadan önce tüm detayları ve fiyat aralığını sizinle net şekilde paylaşıyoruz.',
    icon: '🏷️',
  },
  {
    title: 'Konforlu ortam',
    desc: 'Sessiz, temiz ve ferah bir salon atmosferinde kendinize ayırdığınız zamanı keyfe dönüştürün.',
    icon: '✨',
  },
  {
    title: 'İletişime açık ekip',
    desc: 'Aklınızdaki soruları sormaktan çekinmeyin; her adımı birlikte planlıyoruz.',
    icon: '💬',
  },
]

function ScissorsDivider() {
  return (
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
  )
}

export default function AboutPage() {
  const navigationType = useNavigationType()

  useEffect(() => {
    if (window.location.hash === '#iletisim') {
      setTimeout(() => {
        document.getElementById('iletisim')?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } else if (navigationType !== 'POP') {
      window.scrollTo(0, 0)
    }
  }, [navigationType])

  return (
    <div className="about-page">
      <section className="about-page__hero about-page__band about-page__band--purple">
        <div className="container about-page__hero-inner">
          <span className="about-page__badge">
            <span className="about-page__badge-dot" />
            ANKA SANAT HAKKINDA
          </span>
          <h1 className="about-page__title">
            Seni Her Zaman
            <br />
            <span className="about-page__title-accent">Güzel Gösterir</span>
          </h1>
          <ScissorsDivider />
          <p className="about-page__intro">
            Erzincan'da kadınların kendilerini özel hissetmesi için kurulmuş{' '}
            <strong>Anka Sanat Kadın Kuaförü</strong>, saç kesiminden boyaya, bakımdan
            gelin başına kadar her adımda kişiye özel bir salon deneyimi sunar.
          </p>
        </div>
      </section>

      <section className="about-page__story about-page__band about-page__band--white">
        <div className="container">
          <h2 className="about-page__story-title">Hikayemiz</h2>
          <div className="about-page__story-grid">
            <p>
              <strong>Anka Sanat Kadın Kuaförü</strong>, Erzincan'da her kadının kendini
              güzel ve özel hissetmesi ilkesiyle yola çıktı. Anka kuşunun yeniden doğuşunu
              simgeleyen markamız, saçınızda ve güzelliğinizde size özel bir dönüşüm
              vaat ediyor.
            </p>
            <p>
              Deneyimli ekibimizle saç kesimi, boya, ombre, keratin bakım, gelin başı,
              makyaj ve daha fazlasında profesyonel hizmet veriyoruz. Randevunuzdan
              ayrılana kadar konforunuz ve memnuniyetiniz bizim için öncelik.
            </p>
          </div>
        </div>
      </section>

      <section className="about-page__stats-section about-page__band about-page__band--purple">
        <div className="container">
          <div className="about-page__stats">
            {stats.map((s) => (
              <div key={s.label} className="about-page__stat">
                <span className="about-page__stat-num">{s.num}</span>
                <span className="about-page__stat-label">{s.label}</span>
                <p className="about-page__stat-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-page__why about-page__band about-page__band--white">
        <div className="container about-page__why-inner">
          <span className="about-page__badge about-page__badge--center">
            <span className="about-page__badge-dot" />
            NEDEN ANKA SANAT?
          </span>
          <h2 className="about-page__why-title">
            Sadece saç değil,
            <br />
            <span className="about-page__title-accent">tam bir salon deneyimi</span>
          </h2>
          <ScissorsDivider />
          <p className="about-page__why-intro">
            Randevunuzu planladığınız andan salonumuzdan ayrılana kadar; süreçlerin
            tamamını şeffaf, rahat ve konforlu hale getirmeye çalışıyoruz.
          </p>
          <div className="about-page__why-grid">
            {whyItems.map((item) => (
              <div key={item.title} className="about-page__why-card">
                <span className="about-page__why-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="iletisim" className="about-page__contact about-page__band about-page__band--purple">
        <div className="container about-page__contact-inner">
          <span className="about-page__badge about-page__badge--center">
            <span className="about-page__badge-dot" />
            İLETİŞİM & RANDEVU
          </span>
          <h2 className="about-page__contact-title">
            Hazırsanız
            <br />
            <span className="about-page__title-accent">Başlayalım</span>
          </h2>
          <ScissorsDivider />
          <p className="about-page__contact-intro">
            Konumumuzu Google Haritalar üzerinden görebilir, iletişim bilgilerimizden
            bize ulaşabilir veya hemen randevu oluşturabilirsiniz.
          </p>

          <div className="about-page__contact-grid">
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="about-page__map"
            >
              <iframe
                title="Anka Sanat Konum"
                src={MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </a>

            <div className="about-page__contact-card">
              <div className="about-page__contact-brand">
                <span className="about-page__contact-logo-main">ANKA SANAT</span>
                <span className="about-page__contact-logo-sub">KADIN KUAFÖRÜ • ERZİNCAN</span>
              </div>

              <div className="about-page__contact-details">
                <div className="about-page__contact-box about-page__contact-box--full">
                  <span className="about-page__contact-label">📍 ADRES</span>
                  <p>{ADDRESS}</p>
                </div>
                <div className="about-page__contact-box">
                  <span className="about-page__contact-label">📞 BİZİ ARAYIN</span>
                  <a href={`tel:${PHONE}`}>{PHONE_DISPLAY}</a>
                </div>
                <div className="about-page__contact-box about-page__contact-box--full">
                  <span className="about-page__contact-label">🕐 ÇALIŞMA SAATLERİ</span>
                  <WorkingHours compact />
                </div>
              </div>

              <div className="about-page__contact-footer">
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="about-page__directions">
                  Yol Tarifi
                </a>
              </div>

              <div className="about-page__contact-actions">
                <a href={`tel:${PHONE}`} className="about-page__action about-page__action--filled">
                  Hemen Ara
                </a>
                <Link to="/" className="about-page__action">
                  Anasayfa
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
