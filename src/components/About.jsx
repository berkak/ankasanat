import { Link } from 'react-router-dom'
import './About.css'

const stats = [
  {
    num: '10+',
    label: 'YILLIK DENEYİM',
    desc: 'Sürekli eğitim alan profesyonel ekip.',
  },
  {
    num: '2000+',
    label: 'MUTLU MİSAFİR',
    desc: 'Düzenli olarak bize dönen misafir oranı çok yüksek.',
  },
  {
    num: '4.7 / 5',
    label: 'GOOGLE PUANI',
    desc: "Yorumlarda en çok 'samimiyet' ve 'özen' vurgulanıyor.",
  },
]

export default function About() {
  return (
    <section id="hakkimizda" className="about">
      <div className="container about__inner">
        <div className="about__content">
          <span className="about__badge">
            <span className="about__badge-dot" />
            ANKA SANAT HAKKINDA
          </span>

          <h2 className="about__title">
            Seni Her Zaman
            <br />
            <span className="about__title-accent">Güzel Gösterir</span>
          </h2>

          <p className="about__desc">
            <strong>Anka Sanat Kadın Kuaförü</strong>, Erzincan'da kadınların kendilerini
            en güzel hissetmeleri için kurulmuş bir güzellik merkezidir. Saç kesiminden
            boyaya, keratin bakımından gelin başına kadar her detayda kişiye özel
            yaklaşımımızla sizinle buluşuyoruz.
          </p>

          <div className="about__stats">
            {stats.map((s) => (
              <div key={s.label} className="about__stat">
                <span className="about__stat-num">{s.num}</span>
                <span className="about__stat-label">{s.label}</span>
                <p className="about__stat-desc">{s.desc}</p>
              </div>
            ))}
          </div>

          <Link to="/hakkimizda" className="about__cta">
            Bizi daha yakından tanıyın
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </Link>
        </div>

        <div className="about__visual">
          <img
            src="/about-salon.png"
            alt="Anka Sanat Kadın Kuaförü — Erzincan"
            className="about__photo"
          />
        </div>
      </div>
    </section>
  )
}
