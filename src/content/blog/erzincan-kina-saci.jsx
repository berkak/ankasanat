import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const kinaSacFaqs = [
  { question: "Kına saçı modelleri neler?", answer: "Geleneksel örgü, yarı topuz, dalgalı açık saç, taçlı modeller." },
  { question: "Bindallı ile uyum?", answer: "Yüksek topuz ve geleneksel örgü bindallı yakasıyla uyumlu." },
  { question: "Kına aksesuar?", answer: "Yüzük ve pul detaylı tokalar popüler." },
  { question: "Kına vs düğün saçı?", answer: "Kına daha geleneksel ve detaylı olabilir." },
  { question: "Prova gerekli mi?", answer: "Yoğun sezonda önerilir." },
  { question: "Kına saçı süresi?", answer: "Genelde bir-iki saat." },
  { question: "Gece dayanıklılığı?", answer: "Profesyonel sabitleme ile dans boyunca." },
  { question: "WhatsApp danışma?", answer: "Bindallı fotoğrafı ile birlikte gönderin." },
  { question: "Erzincan kına randevusu?", answer: "Kına gecesinden birkaç gün önce." },
  { question: "Anka Sanat kına saçı?", answer: "Geleneksel ve modern kına modelleri." },
]

export const kinaSacToc = [
  { id: "modeller", label: "Kına Modelleri" },
  { id: "bindalli", label: "Bindallı Uyumu" },
  { id: "aksesuar", label: "Aksesuar" },
  { id: "sabitleme", label: "Sabitleme" },
  { id: "randevu", label: "Randevu" },
  { id: "sss", label: "SSS" },
]

export default function KinaSacArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Erzincan kına saçı kına gecenizde bindallı ve aksesuarlarla uyumlu görünmenizi sağlar.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen gelinlerimize profesyonel saç ve makyaj hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde erzincan kına saçı konusunu detaylı ele alıyor; prova süreci, model seçimi ve özel gün ipuçlarını paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan kına saçı geleneksel ve modern modellerle planlanır; bindallı uyumu, aksesuar ve gece boyu sabitleme önemlidir.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {kinaSacToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="modeller" className="blog-article__section">
        <h2 className="blog-article__heading">Erzincan Kına Saç Modelleri</h2>
        <p className="blog-article__paragraph">Geleneksel örgü.</p>
        <p className="blog-article__paragraph">Taçlı topuz.</p>
        <p className="blog-article__paragraph">Dalgalı açık.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Kına Saçı sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Kına Saçı kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-kina-saci/01.png" alt="Erzincan kına saçı" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Kına saçı</figcaption>
      </figure>
      <section id="bindalli" className="blog-article__section">
        <h2 className="blog-article__heading">Bindallı ile Saç Uyumu</h2>
        <p className="blog-article__paragraph">Yaka hattı.</p>
        <p className="blog-article__paragraph">Renk koordinasyonu.</p>
        <p className="blog-article__paragraph">Aksesuar dengesi.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Bindallı sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Bindallı kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-kina-saci/02.png" alt="Erzincan kına topuz" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Kına topuz</figcaption>
      </figure>
      <section id="aksesuar" className="blog-article__section">
        <h2 className="blog-article__heading">Kına Saç Aksesuarları</h2>
        <p className="blog-article__paragraph">Pul detay.</p>
        <p className="blog-article__paragraph">Geleneksel tokalar.</p>
        <p className="blog-article__paragraph">Taç seçimi.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Aksesuar sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Aksesuar kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-kina-saci/03.png" alt="Erzincan kına aksesuar" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Aksesuar</figcaption>
      </figure>
      <section id="sabitleme" className="blog-article__section">
        <h2 className="blog-article__heading">Kına Gecesi Sabitleme</h2>
        <p className="blog-article__paragraph">Dans dayanıklılığı.</p>
        <p className="blog-article__paragraph">Profesyonel sprey.</p>
        <p className="blog-article__paragraph">Touch-up.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Sabitleme sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Sabitleme kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Kına saçı bindallı yakası ile uyumlu planlanmalıdır.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="randevu" className="blog-article__section">
        <h2 className="blog-article__heading">Kına Randevu Planı</h2>
        <p className="blog-article__paragraph">Erken rezervasyon.</p>
        <p className="blog-article__paragraph">WhatsApp danışma.</p>
        <p className="blog-article__paragraph">Prova seçeneği.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Randevu sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Randevu kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={kinaSacFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Kına Saçı Randevunuz</h2>
        <p className="blog-article__cta-text">Kına geceniz için saç modelinizi Anka Sanat'ta planlayalım.</p>
        <p className="blog-article__cta-text">Geleneksel ve modern kına saç modelleri.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
