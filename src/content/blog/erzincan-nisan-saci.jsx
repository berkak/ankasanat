import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const nisanSacFaqs = [
  { question: "Nişan saçı düğün saçından farkı?", answer: "Genelde daha sade, doğal ve hafif modeller." },
  { question: "Popüler nişan saç modelleri?", answer: "Yumuşak dalga, low bun, half-up, sade topuz." },
  { question: "Nişan saçı aksesuar?", answer: "Taşlı tokalar, inci detaylar popüler." },
  { question: "Prova gerekli mi?", answer: "Önerilir ama düğün kadar zorunlu değil." },
  { question: "Nişan makyaj koordinasyonu?", answer: "Saç ve makyaj birlikte planlanmalı." },
  { question: "Saç uzunluğu?", answer: "Kısa saçta aksesuar ve doku öne çıkar." },
  { question: "Erzincan nişan randevusu?", answer: "Törenden bir hafta önce randevu ideal." },
  { question: "WhatsApp danışma?", answer: "Elbise ve saç referansı gönderin." },
  { question: "Nişan saçı süresi?", answer: "Genelde bir-iki saat." },
  { question: "Anka Sanat nişan saçı?", answer: "Şık ve doğal nişan modelleri." },
]

export const nisanSacToc = [
  { id: "fark", label: "Düğünden Farkı" },
  { id: "modeller", label: "Modeller" },
  { id: "aksesuar", label: "Aksesuar" },
  { id: "makyaj", label: "Makyaj Uyumu" },
  { id: "randevu", label: "Randevu" },
  { id: "sss", label: "SSS" },
]

export default function NisanSacArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Erzincan nişan saçı nişan töreninizde zarif ve fotojenik görünmenizi sağlar.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen gelinlerimize profesyonel saç ve makyaj hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde erzincan nişan saçı konusunu detaylı ele alıyor; prova süreci, model seçimi ve düğün günü ipuçlarını paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan nişan saçı düğünden daha sade ve şık modellerle planlanır; dalga, yarı topuz ve aksesuar detayları öne çıkar.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {nisanSacToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="fark" className="blog-article__section">
        <h2 className="blog-article__heading">Nişan Saçı vs Düğün Saçı</h2>
        <p className="blog-article__paragraph">Daha sade stil.</p>
        <p className="blog-article__paragraph">Doğal dalga.</p>
        <p className="blog-article__paragraph">Hafif aksesuar.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Nişan Saçı sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Nişan Saçı kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-nisan-saci/01.png" alt="Erzincan nişan saçı" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Nişan saçı</figcaption>
      </figure>
      <section id="modeller" className="blog-article__section">
        <h2 className="blog-article__heading">Popüler Nişan Saç Modelleri</h2>
        <p className="blog-article__paragraph">Low bun.</p>
        <p className="blog-article__paragraph">Soft wave.</p>
        <p className="blog-article__paragraph">Half-up.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Nişan Modeller sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Nişan Modeller kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-nisan-saci/02.png" alt="Erzincan nişan dalga" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Dalga</figcaption>
      </figure>
      <section id="aksesuar" className="blog-article__section">
        <h2 className="blog-article__heading">Nişan Saç Aksesuarları</h2>
        <p className="blog-article__paragraph">İnci detay.</p>
        <p className="blog-article__paragraph">Taşlı toka.</p>
        <p className="blog-article__paragraph">Minimal taç.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Aksesuar sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Aksesuar kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-nisan-saci/03.png" alt="Erzincan nişan topuz" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Topuz</figcaption>
      </figure>
      <section id="makyaj" className="blog-article__section">
        <h2 className="blog-article__heading">Nişan Makyaj Koordinasyonu</h2>
        <p className="blog-article__paragraph">Doğal ton.</p>
        <p className="blog-article__paragraph">Soft glam.</p>
        <p className="blog-article__paragraph">Elbise uyumu.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Makyaj sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Makyaj kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Nişan saçı düğün saçından genelde daha sade planlanır.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="randevu" className="blog-article__section">
        <h2 className="blog-article__heading">Nişan Randevu Planı</h2>
        <p className="blog-article__paragraph">Bir hafta önce.</p>
        <p className="blog-article__paragraph">WhatsApp danışma.</p>
        <p className="blog-article__paragraph">Erken rezervasyon.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Randevu sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Randevu kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={nisanSacFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Nişan Saçı Randevunuz</h2>
        <p className="blog-article__cta-text">Nişan saç modelinizi Anka Sanat'ta seçelim.</p>
        <p className="blog-article__cta-text">Dalga, topuz ve aksesuarlı modeller.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
