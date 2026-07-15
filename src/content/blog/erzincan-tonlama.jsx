import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const tonlamaFaqs = [
  { question: "Tonlama nedir?", answer: "Saç rengini tazeleme ve istenmeyen alt tonları düzeltme işlemidir." },
  { question: "Tonlama vs saç cila?", answer: "Saç cila tonlama ve parlaklık veren uygulamadır; tonlama genel kavram." },
  { question: "Ne zaman gerekir?", answer: "Sarılaşma, turuncu ton, mat görünüm." },
  { question: "Mor şampuan vs salon tonlama?", answer: "Salon tonlama daha güçlü ve kalıcı." },
  { question: "Süre?", answer: "Genelde otuz-altmış dakika." },
  { question: "Boyalı saça?", answer: "Evet, özellikle açık tonlarda." },
  { question: "WhatsApp?", answer: "Saç fotoğrafı gönderin." },
  { question: "Sıklık?", answer: "Genelde dört-altı haftada bir değerlendirme." },
  { question: "Erzincan iklimi?", answer: "Güneş solmayı hızlandırır." },
  { question: "Anka Sanat?", answer: "Profesyonel tonlama ve saç cila." },
]

export const tonlamaToc = [
  { id: "nedir", label: "Tonlama Nedir?" },
  { id: "fark", label: "Saç Cila Farkı" },
  { id: "ne-zaman", label: "Ne Zaman?" },
  { id: "surec", label: "Süreç" },
  { id: "bakim", label: "Bakım" },
  { id: "sss", label: "SSS" },
]

export default function TonlamaArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Erzincan tonlama boyalı ve açılmış saçlarda renk canlılığını korumanın temel adımıdır.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel saç boyama hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde erzincan tonlama konusunu detaylı ele alıyor; renk seçimi, uygulama ve bakım ipuçlarını paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan tonlama saç rengini tazeler, istenmeyen sarı-turuncu tonları nötralize eder ve parlaklık kazandırır.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {tonlamaToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="nedir" className="blog-article__section">
        <h2 className="blog-article__heading">Erzincan Tonlama Nedir?</h2>
        <p className="blog-article__paragraph">Renk tazeleme.</p>
        <p className="blog-article__paragraph">Alt ton düzeltme.</p>
        <p className="blog-article__paragraph">Parlaklık.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Tonlama sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Tonlama kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-tonlama/01.png" alt="Erzincan tonlama" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Tonlama</figcaption>
      </figure>
      <section id="fark" className="blog-article__section">
        <h2 className="blog-article__heading">Tonlama vs Saç Cila vs Mor Şampuan</h2>
        <p className="blog-article__paragraph">Salon tonlama güçlü.</p>
        <p className="blog-article__paragraph">Saç cila uygulama.</p>
        <p className="blog-article__paragraph">Ev destek mor şampuan.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Tonlama Fark sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Tonlama Fark kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-tonlama/02.png" alt="Erzincan saç tonlama" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Saç tonlama</figcaption>
      </figure>
      <section id="ne-zaman" className="blog-article__section">
        <h2 className="blog-article__heading">Ne Zaman Tonlama Yaptırılır?</h2>
        <p className="blog-article__paragraph">Sarılaşma.</p>
        <p className="blog-article__paragraph">Turuncu ton.</p>
        <p className="blog-article__paragraph">Solmuş renk.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Tonlama Zaman sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Tonlama Zaman kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-tonlama/03.png" alt="Erzincan mor tonlama" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Mor tonlama</figcaption>
      </figure>
      <section id="surec" className="blog-article__section">
        <h2 className="blog-article__heading">Tonlama Uygulama Süreci</h2>
        <p className="blog-article__paragraph">Saç analizi.</p>
        <p className="blog-article__paragraph">Ton seçimi.</p>
        <p className="blog-article__paragraph">Bekleme ve durulama.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Tonlama Süreç sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Tonlama Süreç kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Salon tonlama ev mor şampuanından daha güçlü sonuç verir.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="bakim" className="blog-article__section">
        <h2 className="blog-article__heading">Tonlama Sonrası Bakım</h2>
        <p className="blog-article__paragraph">Sülfatsız şampuan.</p>
        <p className="blog-article__paragraph">Renk koruma.</p>
        <p className="blog-article__paragraph">Düzenli salon bakımı.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Tonlama Bakım sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Tonlama Bakım kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={tonlamaFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Tonlama Randevunuz</h2>
        <p className="blog-article__cta-text">Saç tonlamanızı Anka Sanat'ta planlayalım.</p>
        <p className="blog-article__cta-text">Mor-mavi bazlı profesyonel tonlama.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
