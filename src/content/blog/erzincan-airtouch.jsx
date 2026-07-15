import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const airtouchFaqs = [
  { question: "AirTouch nedir?", answer: "Fön makası ile saç tellerinin seçilerek aydınlatıldığı el boyama tekniğidir." },
  { question: "AirTouch vs balyage?", answer: "AirTouch daha seçici ve hacimli; balyage daha geniş alan." },
  { question: "Kimlere yakışır?", answer: "Doğal geçiş isteyen orta-uzun saçlar." },
  { question: "Süre?", answer: "Genelde iki-dört saat." },
  { question: "Bakım?", answer: "Sülfatsız şampuan ve mor tonlama." },
  { question: "Fiyat faktörü?", answer: "Uzun süre ve colorist deneyimi." },
  { question: "WhatsApp?", answer: "Referans fotoğraf gönderin." },
  { question: "Dayanıklılık?", answer: "Doğru bakımla aylarca." },
  { question: "Erzincan'da AirTouch?", answer: "Anka Sanat colorist ekibi." },
  { question: "Anka Sanat?", answer: "Kişiye özel AirTouch planı." },
]

export const airtouchToc = [
  { id: "nedir", label: "AirTouch Nedir?" },
  { id: "fark", label: "Diğer Tekniklerden Farkı" },
  { id: "surec", label: "Süreç" },
  { id: "bakim", label: "Bakım" },
  { id: "secim", label: "Seçim" },
  { id: "sss", label: "SSS" },
]

export default function AirtouchArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Erzincan AirTouch son yılların en popüler doğal aydınlatma tekniklerinden biridir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel saç boyama hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde erzincan airtouch konusunu detaylı ele alıyor; uygulama, bakım ve seçim ipuçlarını paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan AirTouch fön makası ile seçici aydınlatma tekniğidir; doğal, yumuşak ve hacimli geçişler sunar.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {airtouchToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="nedir" className="blog-article__section">
        <h2 className="blog-article__heading">Erzincan AirTouch Nedir?</h2>
        <p className="blog-article__paragraph">Fön makası tekniği.</p>
        <p className="blog-article__paragraph">Seçici aydınlatma.</p>
        <p className="blog-article__paragraph">Doğal geçiş.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">AirTouch sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase AirTouch kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-airtouch/01.png" alt="Erzincan AirTouch" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">AirTouch</figcaption>
      </figure>
      <section id="fark" className="blog-article__section">
        <h2 className="blog-article__heading">AirTouch vs Balyaj vs Röfle</h2>
        <p className="blog-article__paragraph">Seçici teller.</p>
        <p className="blog-article__paragraph">Hacimli görünüm.</p>
        <p className="blog-article__paragraph">Uzun süre.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">AirTouch Fark sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase AirTouch Fark kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-airtouch/02.png" alt="Erzincan AirTouch aydınlatma" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Aydınlatma</figcaption>
      </figure>
      <section id="surec" className="blog-article__section">
        <h2 className="blog-article__heading">AirTouch Uygulama Süreci</h2>
        <p className="blog-article__paragraph">Danışma.</p>
        <p className="blog-article__paragraph">Seçim ve açma.</p>
        <p className="blog-article__paragraph">Tonlama fön.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">AirTouch Süreç sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase AirTouch Süreç kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-airtouch/03.png" alt="Erzincan AirTouch sonuç" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Sonuç</figcaption>
      </figure>
      <section id="bakim" className="blog-article__section">
        <h2 className="blog-article__heading">AirTouch Bakımı</h2>
        <p className="blog-article__paragraph">Renk koruma.</p>
        <p className="blog-article__paragraph">Mor şampuan.</p>
        <p className="blog-article__paragraph">Nem maskesi.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">AirTouch Bakım sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase AirTouch Bakım kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">AirTouch fön makası ile doğal hacimli aydınlatma sağlar.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="secim" className="blog-article__section">
        <h2 className="blog-article__heading">AirTouch Seçim İpuçları</h2>
        <p className="blog-article__paragraph">Referans fotoğraf.</p>
        <p className="blog-article__paragraph">Saç geçmişi.</p>
        <p className="blog-article__paragraph">Gerçekçi beklenti.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">AirTouch Seçim sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase AirTouch Seçim kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={airtouchFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan AirTouch Randevunuz</h2>
        <p className="blog-article__cta-text">AirTouch uygulamanızı Anka Sanat'ta planlayalım.</p>
        <p className="blog-article__cta-text">Doğal aydınlatma tekniği.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
