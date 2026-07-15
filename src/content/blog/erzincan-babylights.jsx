import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const babyFaqs = [
  { question: "Babylights nedir?", answer: "Çok ince seçilmiş tellerde yapılan doğal aydınlatmadır." },
  { question: "Babylights vs röfle?", answer: "Babylights daha ince ve dağınık; röfle daha belirgin olabilir." },
  { question: "Kimlere yakışır?", answer: "İnce saç, doğal görünüm isteyenler." },
  { question: "Süre?", answer: "Genelde iki-üç saat." },
  { question: "Bakım?", answer: "Mor tonlama ve nem maskesi." },
  { question: "İnce saça uygun mu?", answer: "Evet, hacim katar." },
  { question: "WhatsApp?", answer: "Referans gönderin." },
  { question: "Dayanıklılık?", answer: "Bakımla aylarca." },
  { question: "Money piece farkı?", answer: "Money piece yüz çevresi; babylights genel dağınık." },
  { question: "Anka Sanat?", answer: "Profesyonel babylights uygulaması." },
]

export const babyToc = [
  { id: "nedir", label: "Babylights Nedir?" },
  { id: "fark", label: "Röfle Farkı" },
  { id: "kime", label: "Kime Uygun?" },
  { id: "surec", label: "Süreç" },
  { id: "bakim", label: "Bakım" },
  { id: "sss", label: "SSS" },
]

export default function BabylightsArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Erzincan babylights doğal ve hafif aydınlatma isteyenlerin favori röfle tekniğidir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel saç boyama hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde erzincan babylights konusunu detaylı ele alıyor; uygulama, bakım ve seçim ipuçlarını paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan babylights ince ince doğal aydınlatma telleridir; yüzü aydınlatır, hacim katar ve doğal güneş yansıması etkisi verir.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {babyToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="nedir" className="blog-article__section">
        <h2 className="blog-article__heading">Erzincan Babylights Nedir?</h2>
        <p className="blog-article__paragraph">İnce aydınlatma.</p>
        <p className="blog-article__paragraph">Doğal görünüm.</p>
        <p className="blog-article__paragraph">Güneş yansıması etkisi.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Babylights sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Babylights kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-babylights/01.png" alt="Erzincan babylights" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Babylights</figcaption>
      </figure>
      <section id="fark" className="blog-article__section">
        <h2 className="blog-article__heading">Babylights vs Röfle vs Money Piece</h2>
        <p className="blog-article__paragraph">İnce teller.</p>
        <p className="blog-article__paragraph">Dağınık uygulama.</p>
        <p className="blog-article__paragraph">Yüz aydınlatma.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Babylights Fark sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Babylights Fark kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-babylights/02.png" alt="Erzincan babylights ince" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">İnce teller</figcaption>
      </figure>
      <section id="kime" className="blog-article__section">
        <h2 className="blog-article__heading">Babylights Kimlere Uygun?</h2>
        <p className="blog-article__paragraph">İnce saç.</p>
        <p className="blog-article__paragraph">Doğal stil.</p>
        <p className="blog-article__paragraph">İlk kez aydınlatma.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Babylights Uygun sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Babylights Uygun kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-babylights/03.png" alt="Erzincan babylights sonuç" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Sonuç</figcaption>
      </figure>
      <section id="surec" className="blog-article__section">
        <h2 className="blog-article__heading">Babylights Uygulama</h2>
        <p className="blog-article__paragraph">Renk analizi.</p>
        <p className="blog-article__paragraph">Folyo uygulama.</p>
        <p className="blog-article__paragraph">Tonlama.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Babylights Süreç sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Babylights Süreç kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Babylights ince saça doğal hacim katar.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="bakim" className="blog-article__section">
        <h2 className="blog-article__heading">Babylights Bakımı</h2>
        <p className="blog-article__paragraph">Sülfatsız şampuan.</p>
        <p className="blog-article__paragraph">Mor tonlama.</p>
        <p className="blog-article__paragraph">Saç cila.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Babylights Bakım sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Babylights Bakım kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={babyFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Babylights Randevunuz</h2>
        <p className="blog-article__cta-text">Babylights uygulamanızı Anka Sanat'ta planlayalım.</p>
        <p className="blog-article__cta-text">İnce doğal aydınlatma telleri.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
