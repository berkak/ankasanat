import { useEffect } from 'react'
import { Link, useNavigationType } from 'react-router-dom'
import { serviceCategories } from '../constants/services'
import ServiceCard from '../components/ServiceCard'
import { ADDRESS, PHONE, PHONE_DISPLAY, WHATSAPP_URL } from '../constants/contact'
import './ServicesPage.css'

export default function ServicesPage() {
  const navigationType = useNavigationType()

  useEffect(() => {
    if (navigationType !== 'POP') {
      window.scrollTo(0, 0)
    }
  }, [navigationType])

  return (
    <div className="services-page">
      <section className="services-page__hero">
        <div className="container">
          <span className="services-page__badge">ERZİNCAN MERKEZ</span>
          <h1 className="services-page__title">Erzincan Kadın Kuaförü Hizmetlerimiz</h1>
          <p className="services-page__intro">
            Anka Sanat Kadın Kuaförü olarak Erzincan Merkez&apos;de saç kesiminden boyaya,
            keratin bakımından gelin saçına kadar tüm güzellik ihtiyaçlarınız için
            profesyonel hizmet sunuyoruz.
          </p>
        </div>
      </section>

      <section className="services-page__content">
        <div className="container">
          <div className="services-page__local">
            <h2>Erzincan&apos;da Hangi Kuaför Hizmetlerini Sunuyoruz?</h2>
            <p>
              Başbağlar Mahallesi, Tekin Civaş Bulvarı üzerindeki salonumuzda saç, bakım ve
              boyama kategorilerinde toplam 28 farklı hizmet veriyoruz. Erzincan&apos;da
              kadın kuaförü arayan misafirlerimiz için kişiye özel danışmanlık, düğün ve
              özel gün hazırlığı, günlük saç bakımı ve profesyonel boyama uygulamaları
              sunuyoruz.
            </p>
            <p>
              <strong>Adres:</strong> {ADDRESS}
            </p>
          </div>

          {serviceCategories.map((category) => (
            <div key={category.title} className="services-page__category">
              <h2 className="services-page__category-title">{category.title}</h2>
              <div className="services-page__grid">
                {category.items.map((item) => (
                  <ServiceCard key={item.id} item={item} variant="page" />
                ))}
              </div>
            </div>
          ))}

          <div className="services-page__cta">
            <h2>Erzincan&apos;da Randevu Oluşturun</h2>
            <p>
              Hizmetlerimiz hakkında bilgi almak veya randevu oluşturmak için bizi arayın:
              {' '}<a href={`tel:${PHONE}`}>{PHONE_DISPLAY}</a>
            </p>
            <div className="services-page__cta-actions">
              <Link to="/#iletisim" className="services-page__btn services-page__btn--primary">
                Randevu Formu
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="services-page__btn services-page__btn--outline"
              >
                WhatsApp ile Yaz
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
