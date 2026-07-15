import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const lobFaqs = [
  { question: "Lob kesim nedir?", answer: "Omuz hizası veya hafif altında uzun bob; long bob olarak da bilinir." },
  { question: "Lob kimlere yakışır?", answer: "Oval, kalp ve elmacık kemikli yüzlere genelde çok yakışır." },
  { question: "Lob vs bob farkı?", answer: "Bob daha kısa; lob omuz hizasında veya altında uzun bob formundadır." },
  { question: "Katlı lob nedir?", answer: "Lob kesime katman eklenerek hacim ve hareket kazandırılır." },
  { question: "İnce saça lob?", answer: "Hacim katar; katlı lob ince saç için ideal." },
  { question: "Kalın saça lob?", answer: "İnceltme ve texturize kesim ile yönetilir." },
  { question: "Lob bakımı?", answer: "Altı-sekiz haftada bir uç tazeleme önerilir." },
  { question: "WhatsApp danışma?", answer: "Yüz ve saç fotoğrafı göndererek model önerisi alın." },
  { question: "Lob kesim süresi?", answer: "Genelde otuz-altmış dakika." },
  { question: "Anka Sanat lob?", answer: "Yüz analizi ile kişiye özel lob kesim." },
]

export const lobToc = [
  { id: "nedir", label: "Lob Nedir?" },
  { id: "modeller", label: "Lob Modelleri" },
  { id: "yuz", label: "Yüz Şekli" },
  { id: "bakim", label: "Bakım" },
  { id: "stil", label: "Şekillendirme" },
  { id: "sss", label: "SSS" },
]

export default function LobKesimArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Erzincan lob kesim son yılların en popüler orta uzunluk saç modellerinden biridir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel saç kesimi hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde erzincan lob kesim konusunu detaylı ele alıyor; model seçimi, bakım ve yüz şekli ipuçlarını paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan lob kesim omuz hizası veya biraz altında uzun bob modelidir; hem kısa saç pratikliği hem uzun saç feminenliği sunar.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {lobToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="nedir" className="blog-article__section">
        <h2 className="blog-article__heading">Erzincan Lob Kesim Nedir?</h2>
        <p className="blog-article__paragraph">Omuz hizası uzun bob.</p>
        <p className="blog-article__paragraph">Orta uzunluk ideal.</p>
        <p className="blog-article__paragraph">Pratik ve feminen.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Lob Kesim sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Lob Kesim kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-lob-kesim/01.png" alt="Erzincan lob kesim" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Lob kesim</figcaption>
      </figure>
      <section id="modeller" className="blog-article__section">
        <h2 className="blog-article__heading">Popüler Lob Modelleri</h2>
        <p className="blog-article__paragraph">Düz lob.</p>
        <p className="blog-article__paragraph">Katlı lob.</p>
        <p className="blog-article__paragraph">Perçemli lob.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Lob Modeller sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Lob Modeller kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-lob-kesim/02.png" alt="Erzincan katlı lob" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Katlı lob</figcaption>
      </figure>
      <section id="yuz" className="blog-article__section">
        <h2 className="blog-article__heading">Yüz Şekline Göre Lob</h2>
        <p className="blog-article__paragraph">Oval yüz ideal.</p>
        <p className="blog-article__paragraph">Yuvarlak yüz katlı lob.</p>
        <p className="blog-article__paragraph">Uzun yüz yan hacim.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Yüz Şekli Lob sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Yüz Şekli Lob kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-lob-kesim/03.png" alt="Erzincan lob fön" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Lob fön</figcaption>
      </figure>
      <section id="bakim" className="blog-article__section">
        <h2 className="blog-article__heading">Lob Bakım Rutini</h2>
        <p className="blog-article__paragraph">Altı-sekiz hafta kesim.</p>
        <p className="blog-article__paragraph">Nem maskesi.</p>
        <p className="blog-article__paragraph">Uç bakımı.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Lob Bakım sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Lob Bakım kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Lob kesim omuz hizasında en çok tercih edilen orta uzunluk modeldir.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="stil" className="blog-article__section">
        <h2 className="blog-article__heading">Lob Şekillendirme</h2>
        <p className="blog-article__paragraph">Düz fön.</p>
        <p className="blog-article__paragraph">Soft dalga.</p>
        <p className="blog-article__paragraph">Doğal hacim.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Lob Stil sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Lob Stil kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={lobFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Lob Kesim Randevunuz</h2>
        <p className="blog-article__cta-text">Lob kesim modelinizi Anka Sanat'ta planlayalım.</p>
        <p className="blog-article__cta-text">Katlı, düz ve perçemli lob modeller.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
