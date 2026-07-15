import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const gelinMakyajFaqs = [
  { question: "Gelin makyajı ne kadar sürer?", answer: "Uygulama genelde bir-iki saat; prova ayrı planlanır." },
  { question: "Prova makyaj gerekli mi?", answer: "Evet, ton ve stil düğün günü sürprizini önler." },
  { question: "Soft glam nedir?", answer: "Doğal ama belirgin; fotoğraf dostu gelin makyajı stili." },
  { question: "Cilt tipine göre makyaj?", answer: "Kuru, yağlı ve karma cilt için farklı baz ve sabitleme." },
  { question: "Gelin makyajı kalıcılığı?", answer: "Profesyonel sabitleme ile gece boyu dayanıklı." },
  { question: "Saç ile koordinasyon?", answer: "Saç modeli ve makyaj tonu birlikte planlanmalı." },
  { question: "Erzincan yaz düğünü makyaj?", answer: "Su geçirmez ve mat sabitleme önerilir." },
  { question: "WhatsApp danışma?", answer: "Referans makyaj fotoğrafı gönderin." },
  { question: "Gelin makyajı fiyatı?", answer: "Paket içeriğine göre değişir; randevuda netleştirilir." },
  { question: "Anka Sanat gelin makyajı?", answer: "Profesyonel ürünler ve prova hizmeti." },
]

export const gelinMakyajToc = [
  { id: "stiller", label: "Makyaj Stilleri" },
  { id: "prova", label: "Prova Makyaj" },
  { id: "cilt", label: "Cilt Tipine Göre" },
  { id: "sabitleme", label: "Sabitleme" },
  { id: "sac", label: "Saç Koordinasyonu" },
  { id: "sss", label: "SSS" },
]

export default function GelinMakyajArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Erzincan gelin makyajı düğün gününüzde fotoğraflarda kusursuz görünmenizi sağlar.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen gelinlerimize profesyonel saç ve makyaj hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde erzincan gelin makyajı konusunu detaylı ele alıyor; prova süreci, model seçimi ve düğün günü ipuçlarını paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan gelin makyajı cilt tipine göre planlanır; soft glam, doğal ve klasik gelin makyajı seçenekleri sunulur.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {gelinMakyajToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="stiller" className="blog-article__section">
        <h2 className="blog-article__heading">Gelin Makyaj Stilleri</h2>
        <p className="blog-article__paragraph">Soft glam.</p>
        <p className="blog-article__paragraph">Doğal gelin.</p>
        <p className="blog-article__paragraph">Klasik glam.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Gelin Makyaj sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Gelin Makyaj kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-gelin-makyaji/01.png" alt="Erzincan gelin makyajı" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Gelin makyaj</figcaption>
      </figure>
      <section id="prova" className="blog-article__section">
        <h2 className="blog-article__heading">Prova Makyaj Süreci</h2>
        <p className="blog-article__paragraph">Ton testi.</p>
        <p className="blog-article__paragraph">Fotoğraf ışığı kontrolü.</p>
        <p className="blog-article__paragraph">Düğün günü planı.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Prova Makyaj sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Prova Makyaj kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-gelin-makyaji/02.png" alt="Erzincan soft glam" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Soft glam</figcaption>
      </figure>
      <section id="cilt" className="blog-article__section">
        <h2 className="blog-article__heading">Cilt Tipine Göre Makyaj</h2>
        <p className="blog-article__paragraph">Kuru cilt nem baz.</p>
        <p className="blog-article__paragraph">Yağlı cilt mat sabitleme.</p>
        <p className="blog-article__paragraph">Hassas cilt ürün seçimi.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Cilt Tipi sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Cilt Tipi kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-gelin-makyaji/03.png" alt="Erzincan gelin makyaj prova" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Prova</figcaption>
      </figure>
      <section id="sabitleme" className="blog-article__section">
        <h2 className="blog-article__heading">Gelin Makyaj Sabitleme</h2>
        <p className="blog-article__paragraph">Setting spray.</p>
        <p className="blog-article__paragraph">Touch-up kit.</p>
        <p className="blog-article__paragraph">Gece dayanıklılığı.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Sabitleme sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Sabitleme kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Prova makyaj düğün günü ton sürprizini önler.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="sac" className="blog-article__section">
        <h2 className="blog-article__heading">Saç ile Makyaj Koordinasyonu</h2>
        <p className="blog-article__paragraph">Ton uyumu.</p>
        <p className="blog-article__paragraph">Aksesuar planı.</p>
        <p className="blog-article__paragraph">Bütüncül gelin görünümü.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Koordinasyon sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Koordinasyon kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={gelinMakyajFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Gelin Makyajı Randevunuz</h2>
        <p className="blog-article__cta-text">Gelin makyajınızı Anka Sanat'ta planlayalım.</p>
        <p className="blog-article__cta-text">Prova makyaj ve düğün günü uygulama.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
