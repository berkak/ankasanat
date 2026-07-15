import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const uKesimFaqs = [
  { question: "U kesim nedir?", answer: "Saç uçlarında U harfi formunda yumuşak ve yuvarlak hat oluşturan kesim tekniğidir." },
  { question: "U kesim kimlere yakışır?", answer: "Orta-uzun saç, hacim ve yumuşak hat isteyenlere yakışır." },
  { question: "U kesim vs katlı kesim?", answer: "U kesim uç formu odaklı; katlı kesim tüm boyda katman oluşturur." },
  { question: "İnce saça U kesim?", answer: "Hacim katar; ağır uçlar ince saçı düzleştirebilir, katman gerekir." },
  { question: "Kalın saça U kesim?", answer: "İnceltme ve texturize ile hafifletilebilir." },
  { question: "U kesim bakımı?", answer: "Altı-sekiz haftada bir uç tazeleme önerilir." },
  { question: "U kesim fön?", answer: "Düz fön veya dalga ile U formu belirginleşir." },
  { question: "WhatsApp danışma?", answer: "Saç fotoğrafı göndererek öneri alın." },
  { question: "U kesim süresi?", answer: "Genelde otuz-altmış dakika." },
  { question: "Anka Sanat U kesim?", answer: "Saç tipine göre kişiye özel U kesim." },
]

export const uKesimToc = [
  { id: "nedir", label: "U Kesim Nedir?" },
  { id: "fark", label: "Diğer Kesimlerden Farkı" },
  { id: "sac-tipi", label: "Saç Tipine Göre" },
  { id: "bakim", label: "Bakım" },
  { id: "stil", label: "Şekillendirme" },
  { id: "sss", label: "SSS" },
]

export default function UKesimArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Erzincan U kesim orta ve uzun saçlarda en çok tercih edilen kesim tekniklerinden biridir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel saç kesimi hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde erzincan u kesim konusunu detaylı ele alıyor; model seçimi, bakım ve yüz şekli ipuçlarını paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan U kesim saç uçlarında U formunda yumuşak hat oluşturur; hacim, hareket ve feminen görünüm sağlar.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {uKesimToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="nedir" className="blog-article__section">
        <h2 className="blog-article__heading">Erzincan U Kesim Nedir?</h2>
        <p className="blog-article__paragraph">U formunda uç hattı.</p>
        <p className="blog-article__paragraph">Yumuşak feminen görünüm.</p>
        <p className="blog-article__paragraph">Orta-uzun saç ideal.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">U Kesim sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase U Kesim kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-u-kesim/01.png" alt="Erzincan U kesim" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">U kesim</figcaption>
      </figure>
      <section id="fark" className="blog-article__section">
        <h2 className="blog-article__heading">U Kesim vs V Kesim vs Katlı</h2>
        <p className="blog-article__paragraph">U kesim yuvarlak uç.</p>
        <p className="blog-article__paragraph">V kesim sivri uç.</p>
        <p className="blog-article__paragraph">Katlı kesim boyunca katman.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Kesim Farkları sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Kesim Farkları kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-u-kesim/02.png" alt="Erzincan U kesim uzun saç" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">U kesim uzun</figcaption>
      </figure>
      <section id="sac-tipi" className="blog-article__section">
        <h2 className="blog-article__heading">Saç Tipine Göre U Kesim</h2>
        <p className="blog-article__paragraph">İnce saç hacim kazanır.</p>
        <p className="blog-article__paragraph">Kalın saç inceltme.</p>
        <p className="blog-article__paragraph">Kuru uç bakımı.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Saç Tipi U Kesim sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Saç Tipi U Kesim kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-u-kesim/03.png" alt="Erzincan U kesim fön" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">U kesim fön</figcaption>
      </figure>
      <section id="bakim" className="blog-article__section">
        <h2 className="blog-article__heading">U Kesim Bakım Rutini</h2>
        <p className="blog-article__paragraph">Altı-sekiz hafta tazeleme.</p>
        <p className="blog-article__paragraph">Nem maskesi uçlara.</p>
        <p className="blog-article__paragraph">Düzenli uç kesimi.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">U Kesim Bakım sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase U Kesim Bakım kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">U kesim saç uçlarında yumuşak yuvarlak hat oluşturur.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="stil" className="blog-article__section">
        <h2 className="blog-article__heading">U Kesim Şekillendirme</h2>
        <p className="blog-article__paragraph">Düz fön.</p>
        <p className="blog-article__paragraph">Yumuşak dalga.</p>
        <p className="blog-article__paragraph">Doğal hacim.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">U Kesim Stil sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase U Kesim Stil kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={uKesimFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan U Kesim Randevunuz</h2>
        <p className="blog-article__cta-text">U kesim modelinizi Anka Sanat'ta planlayalım.</p>
        <p className="blog-article__cta-text">Orta ve uzun saçlarda U kesim uygulaması.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
