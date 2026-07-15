import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const curtainFaqs = [
  { question: "Curtain bangs nedir?", answer: "Ortadan ayrılan, yanlara doğru inen perde formunda perçem modelidir." },
  { question: "Curtain bangs kimlere yakışır?", answer: "Oval, kalp ve elmacık kemikli yüzlere genelde çok yakışır." },
  { question: "Curtain bangs bakımı?", answer: "Düzenli tazeleme gerekir; günlük hafif fön veya kurutma." },
  { question: "Curtain vs blunt perçem?", answer: "Curtain yumuşak geçiş; blunt düz ve keskin hat." },
  { question: "Curtain bangs uzun saçla?", answer: "Uzun, lob ve katlı kesimlerle mükemmel uyum." },
  { question: "Curtain bangs kısa saçla?", answer: "Pixie ve bob modellerde de uygulanabilir." },
  { question: "Curtain bangs büyütme?", answer: "Ortadan ayrım yüzü inceltir ve uzatır." },
  { question: "WhatsApp danışma?", answer: "Yüz fotoğrafı göndererek perçem önerisi alın." },
  { question: "Curtain bangs süresi?", answer: "Genelde yirmi-otuz dakika." },
  { question: "Anka Sanat curtain bangs?", answer: "Yüz analizi ile kişiye özel perde perçem." },
]

export const curtainToc = [
  { id: "nedir", label: "Curtain Bangs Nedir?" },
  { id: "yuz", label: "Yüz Şekli" },
  { id: "uyum", label: "Saç Uyumu" },
  { id: "bakim", label: "Bakım" },
  { id: "stil", label: "Şekillendirme" },
  { id: "sss", label: "SSS" },
]

export default function CurtainBangsArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Erzincan curtain bangs son yılların en popüler perçem modellerinden biridir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel saç kesimi hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde erzincan curtain bangs konusunu detaylı ele alıyor; model seçimi, bakım ve yüz şekli ipuçlarını paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan curtain bangs yanlara ayrılan perde perçem modelidir; yüzü çerçeveler, yumuşak geçiş sağlar ve birçok saç uzunluğuyla uyumludur.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {curtainToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="nedir" className="blog-article__section">
        <h2 className="blog-article__heading">Erzincan Curtain Bangs Nedir?</h2>
        <p className="blog-article__paragraph">Perde perçem modeli.</p>
        <p className="blog-article__paragraph">Ortadan ayrım.</p>
        <p className="blog-article__paragraph">Yumuşak geçiş.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Curtain Bangs sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Curtain Bangs kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-curtain-bangs/01.png" alt="Erzincan curtain bangs" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Curtain bangs</figcaption>
      </figure>
      <section id="yuz" className="blog-article__section">
        <h2 className="blog-article__heading">Yüz Şekline Göre Curtain Bangs</h2>
        <p className="blog-article__paragraph">Oval yüz ideal.</p>
        <p className="blog-article__paragraph">Kalp yüz vurgu.</p>
        <p className="blog-article__paragraph">Yuvarlak yüz inceltme.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Yüz Şekli Curtain sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Yüz Şekli Curtain kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-curtain-bangs/02.png" alt="Erzincan perde perçem" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Perde perçem</figcaption>
      </figure>
      <section id="uyum" className="blog-article__section">
        <h2 className="blog-article__heading">Hangi Saç Modelleriyle Uyumlu?</h2>
        <p className="blog-article__paragraph">Uzun saç.</p>
        <p className="blog-article__paragraph">Lob kesim.</p>
        <p className="blog-article__paragraph">Katlı kesim.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Curtain Uyum sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Curtain Uyum kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-curtain-bangs/03.png" alt="Erzincan curtain bangs lob" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Curtain lob</figcaption>
      </figure>
      <section id="bakim" className="blog-article__section">
        <h2 className="blog-article__heading">Curtain Bangs Bakımı</h2>
        <p className="blog-article__paragraph">Dört-altı hafta tazeleme.</p>
        <p className="blog-article__paragraph">Hafif fön.</p>
        <p className="blog-article__paragraph">Uç kırığı kontrolü.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Curtain Bakım sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Curtain Bakım kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Curtain bangs ortadan ayrılarak yüzü yumuşak çerçeveler.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="stil" className="blog-article__section">
        <h2 className="blog-article__heading">Curtain Bangs Şekillendirme</h2>
        <p className="blog-article__paragraph">Yuvarlak fırça.</p>
        <p className="blog-article__paragraph">Difüzör kurutma.</p>
        <p className="blog-article__paragraph">Hafif wax veya krem.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Curtain Stil sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Curtain Stil kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={curtainFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Curtain Bangs Randevunuz</h2>
        <p className="blog-article__cta-text">Curtain bangs perçeminizi Anka Sanat'ta planlayalım.</p>
        <p className="blog-article__cta-text">Yüz şekline göre perde perçem kesimi.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
