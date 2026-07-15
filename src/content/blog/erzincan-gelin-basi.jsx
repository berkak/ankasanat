import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const gelinBasiFaqs = [
  { question: "Erzincan gelin başı nedir?", answer: "Saç modeli, makyaj, duvak ve aksesuarın bir arada planlandığı bütüncül gelin görünümüdür." },
  { question: "Gelin başı provası ne zaman?", answer: "Düğünden iki-üç hafta önce prova randevusu önerilir." },
  { question: "Saç ve makyaj aynı gün mü?", answer: "Evet, düğün günü saç ve makyaj aynı salon ve ekip ile koordineli yapılır." },
  { question: "Gelin başı aksesuar uyumu?", answer: "Taç, duvak ve takılar saç modeline göre planlanır." },
  { question: "Erzincan'da gelin başı paketi?", answer: "Saç, makyaj ve prova paketleri birlikte sunulabilir." },
  { question: "Gelin başı ne kadar sürer?", answer: "Saç ve makyaj birlikte üç-beş saat sürebilir." },
  { question: "Prova zorunlu mu?", answer: "Şiddetle önerilir; sürprizleri önler." },
  { question: "WhatsApp danışma?", answer: "Referans fotoğraf göndererek ön plan yapabilirsiniz." },
  { question: "Sezon etkisi?", answer: "Yaz düğünlerinde erken randevu şart." },
  { question: "Anka Sanat gelin başı?", answer: "Deneyimli ekip, prova ve düğün günü koordinasyonu." },
]

export const gelinBasiToc = [
  { id: "nedir", label: "Gelin Başı Nedir?" },
  { id: "prova", label: "Prova Süreci" },
  { id: "aksesuar", label: "Aksesuar Uyumu" },
  { id: "gun", label: "Düğün Günü" },
  { id: "paket", label: "Paket Planlama" },
  { id: "sss", label: "SSS" },
]

export default function GelinBasiArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Erzincan gelin başı düğün gününüzün en önemli görünüm detaylarından biridir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen gelinlerimize profesyonel saç ve makyaj hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde erzincan gelin başı konusunu detaylı ele alıyor; prova süreci, model seçimi ve düğün günü ipuçlarını paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan gelin başı saç ve makyajın bütünleşik planlamasıdır; prova, aksesuar uyumu ve düğün günü koordinasyonu kritiktir.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {gelinBasiToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="nedir" className="blog-article__section">
        <h2 className="blog-article__heading">Erzincan Gelin Başı Nedir?</h2>
        <p className="blog-article__paragraph">Saç ve makyaj bütünlüğü.</p>
        <p className="blog-article__paragraph">Duvak ve aksesuar planı.</p>
        <p className="blog-article__paragraph">Kişiye özel görünüm.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Gelin Başı sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Gelin Başı kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-gelin-basi/01.png" alt="Erzincan gelin başı" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Gelin başı</figcaption>
      </figure>
      <section id="prova" className="blog-article__section">
        <h2 className="blog-article__heading">Gelin Başı Prova Süreci</h2>
        <p className="blog-article__paragraph">İki-üç hafta önce.</p>
        <p className="blog-article__paragraph">Model ve makyaj testi.</p>
        <p className="blog-article__paragraph">Fotoğraf çekimi önerilir.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Prova sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Prova kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-gelin-basi/02.png" alt="Erzincan gelin prova" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Prova</figcaption>
      </figure>
      <section id="aksesuar" className="blog-article__section">
        <h2 className="blog-article__heading">Aksesuar ve Duvak Uyumu</h2>
        <p className="blog-article__paragraph">Taç yerleşimi.</p>
        <p className="blog-article__paragraph">Duvak uzunluğu.</p>
        <p className="blog-article__paragraph">Kına-düğün farkı.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Aksesuar sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Aksesuar kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-gelin-basi/03.png" alt="Erzincan gelin aksesuar" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Aksesuar</figcaption>
      </figure>
      <section id="gun" className="blog-article__section">
        <h2 className="blog-article__heading">Düğün Günü Planlaması</h2>
        <p className="blog-article__paragraph">Erken randevu.</p>
        <p className="blog-article__paragraph">Sabitleme kontrolü.</p>
        <p className="blog-article__paragraph">Touch-up planı.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Düğün Günü sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Düğün Günü kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Gelin başı provası düğün günü sürprizlerini önler.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="paket" className="blog-article__section">
        <h2 className="blog-article__heading">Gelin Başı Paket Seçimi</h2>
        <p className="blog-article__paragraph">Saç+makyaj kombine.</p>
        <p className="blog-article__paragraph">Prova dahil paket.</p>
        <p className="blog-article__paragraph">WhatsApp bilgi.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Paket sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Paket kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={gelinBasiFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Gelin Başı Randevunuz</h2>
        <p className="blog-article__cta-text">Gelin başı paketinizi Anka Sanat'ta planlayalım.</p>
        <p className="blog-article__cta-text">Saç, makyaj ve aksesuar koordinasyonu.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
