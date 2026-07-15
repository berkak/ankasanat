import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const balyajFaqs = [
  { question: "Balyaj nedir?", answer: "Saça el ile uygulanan doğal aydınlatma boyama tekniğidir." },
  { question: "Balyaj vs röfle?", answer: "Balyaj teknik; röfle ince aydınlatma stili olabilir." },
  { question: "Balyaj vs ombre?", answer: "Balyaj dağınık; ombre uç odaklı geçiş." },
  { question: "Kimlere yakışır?", answer: "Doğal geçiş isteyen orta-uzun saçlar." },
  { question: "Süre?", answer: "Genelde iki-dört saat." },
  { question: "Bakım?", answer: "Sülfatsız şampuan mor tonlama." },
  { question: "WhatsApp?", answer: "Referans fotoğraf gönderin." },
  { question: "Dayanıklılık?", answer: "Bakımla aylarca." },
  { question: "Fiyat?", answer: "Saç uzunluğu ve alana göre." },
  { question: "Anka Sanat?", answer: "Profesyonel balyaj uygulaması." },
]

export const balyajToc = [
  { id: "nedir", label: "Balyaj Nedir?" },
  { id: "fark", label: "Diğer Tekniklerden Farkı" },
  { id: "surec", label: "Süreç" },
  { id: "bakim", label: "Bakım" },
  { id: "secim", label: "Seçim" },
  { id: "sss", label: "SSS" },
]

export default function BalyajArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Erzincan balyaj doğal görünümlü saç aydınlatmasının en popüler tekniğidir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel kuaför hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde erzincan balyaj konusunu detaylı ele alıyor; hizmetlerimiz, randevu süreci ve ipuçlarını paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan balyaj el boyama tekniği ile doğal, yumuşak ve hacimli saç aydınlatması sunar.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {balyajToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="nedir" className="blog-article__section">
        <h2 className="blog-article__heading">Erzincan Balyaj Nedir?</h2>
        <p className="blog-article__paragraph">El boyama tekniği.</p>
        <p className="blog-article__paragraph">Doğal geçiş.</p>
        <p className="blog-article__paragraph">Hacimli görünüm.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Balyaj sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Balyaj kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-balyaj/01.png" alt="Erzincan balyaj" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Balyaj</figcaption>
      </figure>
      <section id="fark" className="blog-article__section">
        <h2 className="blog-article__heading">Balyaj vs Ombre vs Röfle</h2>
        <p className="blog-article__paragraph">Teknik farklar.</p>
        <p className="blog-article__paragraph">Görünüm hedefi.</p>
        <p className="blog-article__paragraph">Uygulama alanı.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Balyaj Fark sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Balyaj Fark kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-balyaj/02.png" alt="Erzincan balyaj aydınlatma" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Aydınlatma</figcaption>
      </figure>
      <section id="surec" className="blog-article__section">
        <h2 className="blog-article__heading">Balyaj Uygulama Süreci</h2>
        <p className="blog-article__paragraph">Renk analizi.</p>
        <p className="blog-article__paragraph">El boyama.</p>
        <p className="blog-article__paragraph">Tonlama fön.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Balyaj Süreç sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Balyaj Süreç kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-balyaj/03.png" alt="Erzincan doğal balyaj" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Doğal balyaj</figcaption>
      </figure>
      <section id="bakim" className="blog-article__section">
        <h2 className="blog-article__heading">Balyaj Bakımı</h2>
        <p className="blog-article__paragraph">Renk koruma.</p>
        <p className="blog-article__paragraph">Mor şampuan.</p>
        <p className="blog-article__paragraph">Saç cila.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Balyaj Bakım sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Balyaj Bakım kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Balyaj el boyama ile doğal hacimli geçiş sağlar.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="secim" className="blog-article__section">
        <h2 className="blog-article__heading">Balyaj Seçim İpuçları</h2>
        <p className="blog-article__paragraph">Referans fotoğraf.</p>
        <p className="blog-article__paragraph">Ten uyumu.</p>
        <p className="blog-article__paragraph">Saç geçmişi.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Balyaj Seçim sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Balyaj Seçim kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={balyajFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Balyaj Randevunuz</h2>
        <p className="blog-article__cta-text">Balyaj planınızı Anka Sanat'ta oluşturalım.</p>
        <p className="blog-article__cta-text">Doğal el boyama aydınlatma.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
