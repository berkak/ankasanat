import { useEffect } from 'react'
import { Link, useNavigationType } from 'react-router-dom'
import { ADDRESS, PHONE, PHONE_DISPLAY, WHATSAPP_URL } from '../constants/contact'
import { SITE_NAME, SITE_URL } from '../constants/seo'
import './LegalPage.css'

const LAST_UPDATED = '15 Temmuz 2026'

const sections = [
  { id: 'kvkk', label: 'KVKK Aydınlatma Metni' },
  { id: 'gizlilik', label: 'Gizlilik Politikası' },
  { id: 'cerezler', label: 'Çerezler' },
  { id: 'kullanim-kosullari', label: 'Kullanım Koşulları' },
  { id: 'gorsel-icerik', label: 'Görsel İçerik' },
  { id: 'iletisim', label: 'İletişim' },
]

export default function LegalPage() {
  const navigationType = useNavigationType()

  useEffect(() => {
    if (navigationType !== 'POP') {
      window.scrollTo(0, 0)
    }
  }, [navigationType])

  return (
    <div className="legal-page">
      <section className="legal-page__hero">
        <div className="container">
          <p className="legal-page__eyebrow">Yasal Bilgiler</p>
          <h1 className="legal-page__title">Gizlilik Politikası &amp; Kullanım Koşulları</h1>
          <p className="legal-page__intro">
            {SITE_NAME} web sitesini kullanırken kişisel verilerinizin nasıl işlendiğini ve site
            kullanımına ilişkin koşulları bu sayfada bulabilirsiniz.
          </p>
          <p className="legal-page__updated">Son güncelleme: {LAST_UPDATED}</p>
        </div>
      </section>

      <section className="legal-page__content">
        <div className="container legal-page__layout">
          <nav className="legal-page__nav" aria-label="Yasal sayfa içeriği">
            <p className="legal-page__nav-title">İçindekiler</p>
            <ul>
              {sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <article className="legal-page__article">
            <section id="kvkk" className="legal-page__section">
              <h2>KVKK Aydınlatma Metni</h2>
              <p>
                6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;) kapsamında veri
                sorumlusu sıfatıyla <strong>{SITE_NAME}</strong> olarak kişisel verilerinizin
                korunmasına önem veriyoruz.
              </p>

              <h3>Veri Sorumlusu</h3>
              <ul>
                <li>
                  <strong>Unvan:</strong> {SITE_NAME}
                </li>
                <li>
                  <strong>Adres:</strong> {ADDRESS}
                </li>
                <li>
                  <strong>Telefon:</strong>{' '}
                  <a href={`tel:${PHONE}`}>{PHONE_DISPLAY}</a>
                </li>
                <li>
                  <strong>Web sitesi:</strong>{' '}
                  <a href={SITE_URL}>{SITE_URL.replace('https://', '')}</a>
                </li>
              </ul>

              <h3>İşlenen Kişisel Veriler</h3>
              <p>Web sitemiz üzerinden aşağıdaki veriler toplanabilir:</p>
              <ul>
                <li>Randevu talebi sırasında paylaştığınız ad-soyad, telefon numarası, tercih ettiğiniz tarih/saat ve mesaj içeriği</li>
                <li>Telefon veya WhatsApp üzerinden ilettiğiniz iletişim bilgileri</li>
                <li>Site kullanımına ilişkin teknik veriler (IP adresi, tarayıcı türü, cihaz bilgisi, ziyaret edilen sayfalar)</li>
              </ul>

              <h3>İşleme Amaçları</h3>
              <ul>
                <li>Randevu taleplerinizi almak, değerlendirmek ve size dönüş sağlamak</li>
                <li>Hizmetlerimiz hakkında bilgilendirme yapmak</li>
                <li>Web sitesinin güvenliğini sağlamak ve kullanıcı deneyimini iyileştirmek</li>
                <li>Yasal yükümlülüklerimizi yerine getirmek</li>
              </ul>

              <h3>Hukuki Sebepler</h3>
              <p>
                Kişisel verileriniz; KVKK&apos;nın 5. maddesinde belirtilen açık rızanız, sözleşmenin
                kurulması veya ifası, meşru menfaatlerimiz ve kanuni yükümlülüklerimiz kapsamında
                işlenmektedir.
              </p>

              <h3>Verilerin Aktarımı</h3>
              <p>
                Randevu formu WhatsApp uygulaması üzerinden iletilmektedir. Bu süreçte Meta
                Platforms Inc. tarafından sunulan WhatsApp hizmeti devreye girebilir. Google Haritalar
                harita gösterimi için Google LLC hizmetlerinden yararlanılmaktadır. Verileriniz,
                yasal zorunluluklar dışında üçüncü kişilere satılmaz veya ticari amaçla paylaşılmaz.
              </p>

              <h3>Saklama Süresi</h3>
              <p>
                Kişisel verileriniz, işleme amacının gerektirdiği süre boyunca ve ilgili mevzuatta
                öngörülen zamanaşımı süreleri kadar saklanır; süre sonunda silinir, yok edilir veya
                anonim hale getirilir.
              </p>

              <h3>Haklarınız</h3>
              <p>KVKK&apos;nın 11. maddesi uyarınca aşağıdaki haklara sahipsiniz:</p>
              <ul>
                <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme</li>
                <li>İşlenmişse buna ilişkin bilgi talep etme</li>
                <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme</li>
                <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme</li>
                <li>Eksik veya yanlış işlenmişse düzeltilmesini isteme</li>
                <li>KVKK&apos;da öngörülen şartlar çerçevesinde silinmesini veya yok edilmesini isteme</li>
                <li>Aktarıldığı üçüncü kişilere bildirilmesini isteme</li>
                <li>Münhasıran otomatik sistemlerle analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme</li>
                <li>Kanuna aykırı işlenmesi sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme</li>
              </ul>
              <p>
                Taleplerinizi telefon veya WhatsApp üzerinden iletebilirsiniz. Başvurularınız en geç
                30 gün içinde sonuçlandırılır.
              </p>
            </section>

            <section id="gizlilik" className="legal-page__section">
              <h2>Gizlilik Politikası</h2>
              <p>
                Bu gizlilik politikası, <a href={SITE_URL}>{SITE_URL.replace('https://', '')}</a>{' '}
                adresindeki web sitemizi ziyaret eden kullanıcılar için geçerlidir.
              </p>
              <p>
                Web sitemizde bir sunucu tarafı veritabanı bulunmamaktadır. Randevu talepleriniz
                doğrudan WhatsApp uygulamanız üzerinden iletilir; bu bilgiler yalnızca randevu
                sürecinizi yönetmek amacıyla kullanılır.
              </p>
              <p>
                Sitemizdeki bilgiler genel bilgilendirme amacı taşır. Hizmet fiyatları, süreleri ve
                uygulama detayları değişebilir; kesin bilgi için doğrudan bizimle iletişime geçmenizi
                öneririz.
              </p>
              <p>
                Kişisel verilerinizin güvenliği için makul teknik ve idari önlemler alınmaktadır.
                İnternet üzerinden yapılan hiçbir iletimin tamamen güvenli olmadığını hatırlatmak
                isteriz.
              </p>
            </section>

            <section id="cerezler" className="legal-page__section">
              <h2>Çerezler</h2>
              <p>
                Web sitemiz, temel işlevsellik için zorunlu olmayan analitik veya reklam çerezi
                kullanmamaktadır. Google Haritalar gömülü haritası ve Google Fonts gibi üçüncü taraf
                hizmetler kendi çerezlerini kullanabilir. Bu çerezler ilgili hizmet sağlayıcıların
                gizlilik politikalarına tabidir.
              </p>
              <p>
                Tarayıcı ayarlarınızdan çerezleri yönetebilir veya devre dışı bırakabilirsiniz; bu
                durumda sitenin bazı bölümleri beklenen şekilde çalışmayabilir.
              </p>
            </section>

            <section id="kullanim-kosullari" className="legal-page__section">
              <h2>Kullanım Koşulları</h2>
              <p>
                Bu web sitesine erişerek aşağıdaki koşulları kabul etmiş sayılırsınız. Koşulları
                kabul etmiyorsanız siteyi kullanmamanızı rica ederiz.
              </p>
              <ul>
                <li>
                  Sitedeki tüm içerik (metin, logo, tasarım) {SITE_NAME}&apos;a aittir veya kullanım
                  hakkı alınmıştır; izinsiz kopyalanamaz veya ticari amaçla kullanılamaz.
                </li>
                <li>
                  Sitedeki bilgiler &quot;olduğu gibi&quot; sunulmaktadır; içeriklerdeki olası
                  yazım hataları veya güncellik farklılıklarından dolayı sorumluluk kabul edilmez.
                </li>
                <li>
                  Sitede yer alan üçüncü taraf bağlantıları (Google Haritalar, WhatsApp vb.) ilgili
                  platformların kullanım koşullarına tabidir.
                </li>
                <li>
                  Web sitesinin kötüye kullanımı, zararlı yazılım yükleme girişimi veya hizmet
                  kesintisine yol açacak faaliyetler yasaktır.
                </li>
              </ul>
              <p>
                Bu koşulları önceden haber vermeksizin güncelleme hakkımız saklıdır. Güncel metin
                her zaman bu sayfada yayımlanır.
              </p>
            </section>

            <section id="gorsel-icerik" className="legal-page__section">
              <h2>Görsel İçerik</h2>
              <p className="legal-page__note">
                Sitede yer alan bazı görseller tanıtım amaçlı olup doğrudan salonumuzda çekilmiş
                olmayabilir. İlgili görselin hak sahibi olduğunuzu düşünüyorsanız{' '}
                <a href={`tel:${PHONE}`}>{PHONE_DISPLAY}</a> numarasından veya{' '}
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>{' '}
                üzerinden bize ulaşmanız yeterlidir; talebinizi inceleyip gerektiğinde görseli
                kaldırırız.
              </p>
            </section>

            <section id="iletisim" className="legal-page__section">
              <h2>İletişim</h2>
              <p>
                Gizlilik, kişisel veriler veya site kullanımına ilişkin sorularınız için bizimle
                iletişime geçebilirsiniz:
              </p>
              <ul>
                <li>
                  <strong>Telefon:</strong>{' '}
                  <a href={`tel:${PHONE}`}>{PHONE_DISPLAY}</a>
                </li>
                <li>
                  <strong>WhatsApp:</strong>{' '}
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    Mesaj gönder
                  </a>
                </li>
                <li>
                  <strong>Adres:</strong> {ADDRESS}
                </li>
              </ul>
              <p>
                <Link to="/">Ana sayfaya dön</Link>
              </p>
            </section>
          </article>
        </div>
      </section>
    </div>
  )
}
