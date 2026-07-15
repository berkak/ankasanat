import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const yuzSekliFaqs = [
  { question: "Oval yüze hangi kesim?", answer: "Oval yüz çoğu modele uyar; katlı, düz ve perçemli modeller yakışır." },
  { question: "Yuvarlak yüz kesimi?", answer: "Uzun katlar, yan ayrım ve yüz çevresinde hacim azaltıcı kesimler." },
  { question: "Uzun yüz kesimi?", answer: "Perçem, yatay katlar ve hacim yanlarda denge sağlar." },
  { question: "Kalp yüz kesimi?", answer: "Çene hattını dengeleyen katlar ve yumuşak perçem." },
  { question: "Kare yüz kesimi?", answer: "Yumuşak katlar ve ovalleştirici hatlar." },
  { question: "WhatsApp danışma?", answer: "Yüz fotoğrafı göndererek ön öneri alabilirsiniz." },
  { question: "Saç tipi etkisi?", answer: "İnce kalın saç yapısı kesim seçimini etkiler." },
  { question: "Perçem yüz şekli?", answer: "Alın genişliği ve yüz oranına göre belirlenir." },
  { question: "Erzincan trendleri?", answer: "Katlı kesim, curtain bangs ve düz bob popüler." },
  { question: "Anka Sanat?", answer: "Yüz analizi ile kişiye özel kesim planı." },
]

export const yuzSekliToc = [
  { id: "oval", label: "Oval Yüz" },
  { id: "yuvarlak", label: "Yuvarlak Yüz" },
  { id: "uzun", label: "Uzun Yüz" },
  { id: "kalp", label: "Kalp Yüz" },
  { id: "percem", label: "Perçem Seçimi" },
  { id: "sss", label: "SSS" },
]

export default function YuzSekliArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Yüz şekline göre saç kesimi doğru model seçiminin temelidir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel hizmet sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde yüz şekline göre saç kesimi sorusunu detaylı yanıtlıyor; pratik ipuçları ve salon deneyimimizi paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Oval yüz çoğu modele uyar; yuvarlak yüzde katlı kesim, uzun yüzde perçem ve hacim denge sağlar. Stylist analizi önemlidir.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {yuzSekliToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="oval" className="blog-article__section">
        <h2 className="blog-article__heading">Oval Yüz Saç Kesimi</h2>
        <p className="blog-article__paragraph">En uyumlu yüz tipi.</p>
        <p className="blog-article__paragraph">Çoğu model yakışır.</p>
        <p className="blog-article__paragraph">Denge kolay.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Oval Yüz sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Oval Yüz kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-yuz-sekline-gore-sac-kesimi/01.png" alt="Erzincan yüz şekli kesim" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Kesim</figcaption>
      </figure>
      <section id="yuvarlak" className="blog-article__section">
        <h2 className="blog-article__heading">Yuvarlak Yüz Saç Kesimi</h2>
        <p className="blog-article__paragraph">Uzun katlar inceltir.</p>
        <p className="blog-article__paragraph">Yan ayrım tercih.</p>
        <p className="blog-article__paragraph">Hacim azaltma.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Yuvarlak Yüz sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Yuvarlak Yüz kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-yuz-sekline-gore-sac-kesimi/02.png" alt="Erzincan katlı kesim" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Katlı kesim</figcaption>
      </figure>
      <section id="uzun" className="blog-article__section">
        <h2 className="blog-article__heading">Uzun Yüz Saç Kesimi</h2>
        <p className="blog-article__paragraph">Perçem kısaltır.</p>
        <p className="blog-article__paragraph">Yatay katlar.</p>
        <p className="blog-article__paragraph">Yan hacim.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Uzun Yüz sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Uzun Yüz kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-yuz-sekline-gore-sac-kesimi/03.png" alt="Erzincan perçem kesim" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Perçem</figcaption>
      </figure>
      <section id="kalp" className="blog-article__section">
        <h2 className="blog-article__heading">Kalp Yüz Saç Kesimi</h2>
        <p className="blog-article__paragraph">Çene dengeleyici kat.</p>
        <p className="blog-article__paragraph">Yumuşak perçem.</p>
        <p className="blog-article__paragraph">Ovalleştirici hat.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Kalp Yüz sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Kalp Yüz kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Yüz analizi doğru kesim modelinin temelidir.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="percem" className="blog-article__section">
        <h2 className="blog-article__heading">Perçem ve Yüz Şekli</h2>
        <p className="blog-article__paragraph">Alın genişliği.</p>
        <p className="blog-article__paragraph">Yüz oranı.</p>
        <p className="blog-article__paragraph">Curtain bangs trend.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Perçem sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Perçem kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={yuzSekliFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Saç Kesimi Randevunuz</h2>
        <p className="blog-article__cta-text">Yüz şeklinize uygun kesim için Anka Sanat'a ulaşın.</p>
        <p className="blog-article__cta-text">Katlı, düz, perçem ve kakül kesimleri.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
