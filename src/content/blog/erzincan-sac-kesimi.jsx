import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const sacKesimFaqs = [
  { question: "Saç kesimi modelleri?", answer: "Katlı, düz, bob, lob, pixie, perçem, U V kesim." },
  { question: "Yüz şekline göre?", answer: "Stylist analizi ile kişiye özel model." },
  { question: "Ne sıklıkla?", answer: "Genelde altı-sekiz haftada bir." },
  { question: "Saç tipi etkisi?", answer: "İnce kalın saç farklı teknik gerektirir." },
  { question: "Süre?", answer: "Genelde otuz-altmış dakika." },
  { question: "WhatsApp?", answer: "Yüz fotoğrafı gönderin." },
  { question: "Fön dahil mi?", answer: "Pakete göre değişir." },
  { question: "Perçem kesimi?", answer: "Curtain bangs ve wispy perçem." },
  { question: "Fiyat?", answer: "Model ve saç uzunluğuna göre." },
  { question: "Anka Sanat?", answer: "Deneyimli stylist ekibi." },
]

export const sacKesimToc = [
  { id: "modeller", label: "Kesim Modelleri" },
  { id: "yuz", label: "Yüz Şekli" },
  { id: "sac-tipi", label: "Saç Tipi" },
  { id: "bakim", label: "Bakım" },
  { id: "randevu", label: "Randevu" },
  { id: "sss", label: "SSS" },
]

export default function SacKesimArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Erzincan saç kesimi kuaför ziyaretinin temel hizmetidir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel kuaför hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde erzincan saç kesimi konusunu detaylı ele alıyor; hizmetlerimiz, randevu süreci ve ipuçlarını paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan saç kesimi katlı, düz, bob, lob, pixie ve perçem modelleriyle yüz şeklinize uygun stil sunar.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {sacKesimToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="modeller" className="blog-article__section">
        <h2 className="blog-article__heading">Erzincan Saç Kesimi Modelleri</h2>
        <p className="blog-article__paragraph">Katlı düz kesim.</p>
        <p className="blog-article__paragraph">Bob lob pixie.</p>
        <p className="blog-article__paragraph">Perçem modelleri.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Saç Kesimi sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Saç Kesimi kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-sac-kesimi/01.png" alt="Erzincan saç kesimi" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Saç kesimi</figcaption>
      </figure>
      <section id="yuz" className="blog-article__section">
        <h2 className="blog-article__heading">Yüz Şekline Göre Kesim</h2>
        <p className="blog-article__paragraph">Oval yuvarlak uzun.</p>
        <p className="blog-article__paragraph">Stylist danışması.</p>
        <p className="blog-article__paragraph">Referans fotoğraf.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Yüz Kesim sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Yüz Kesim kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-sac-kesimi/02.png" alt="Erzincan katlı kesim" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Katlı kesim</figcaption>
      </figure>
      <section id="sac-tipi" className="blog-article__section">
        <h2 className="blog-article__heading">Saç Tipine Göre Kesim</h2>
        <p className="blog-article__paragraph">İnce saç hacim.</p>
        <p className="blog-article__paragraph">Kalın saç inceltme.</p>
        <p className="blog-article__paragraph">Kıvırcık düz.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Saç Tipi Kesim sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Saç Tipi Kesim kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-sac-kesimi/03.png" alt="Erzincan saç modeli" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Saç modeli</figcaption>
      </figure>
      <section id="bakim" className="blog-article__section">
        <h2 className="blog-article__heading">Kesim Sonrası Bakım</h2>
        <p className="blog-article__paragraph">Düzenli tazeleme.</p>
        <p className="blog-article__paragraph">Uç bakımı.</p>
        <p className="blog-article__paragraph">Ev bakım ürünü.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Kesim Bakım sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Kesim Bakım kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Yüz şekli analizi doğru kesim modelinin temelidir.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="randevu" className="blog-article__section">
        <h2 className="blog-article__heading">Randevu İpuçları</h2>
        <p className="blog-article__paragraph">Referans getirin.</p>
        <p className="blog-article__paragraph">Saç geçmişi paylaşın.</p>
        <p className="blog-article__paragraph">WhatsApp danışma.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Kesim Randevu sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Kesim Randevu kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={sacKesimFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Saç Kesimi Randevunuz</h2>
        <p className="blog-article__cta-text">Saç kesiminizi Anka Sanat'ta planlayalım.</p>
        <p className="blog-article__cta-text">Yüz şekline göre kişiye özel kesim.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
