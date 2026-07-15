import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const shadowFaqs = [
  { question: "Shadow root nedir?", answer: "Kök bölgesinde kasıtlı koyu ton bırakarak yumuşak geçiş oluşturan tekniktir." },
  { question: "Shadow root faydası?", answer: "Dip boya ihtiyacını geciktirir, doğal görünüm sağlar." },
  { question: "Kimler tercih eder?", answer: "Balyaj, ombre ve açık uçlu saç yaptıranlar." },
  { question: "Shadow root vs dip boya?", answer: "Shadow root planlı koyu kök; dip boya kök boyamadır." },
  { question: "Ne kadar dayanır?", answer: "Genelde sekiz-on iki hafta." },
  { question: "Ev uygulaması?", answer: "Profesyonel colorist planlaması şart." },
  { question: "Süre?", answer: "Genelde otuz-altmış dakika." },
  { question: "WhatsApp?", answer: "Mevcut saç fotoğrafı gönderin." },
  { question: "Bakım?", answer: "Renk koruyucu şampuan." },
  { question: "Anka Sanat?", answer: "Kişiye özel shadow root planı." },
]

export const shadowToc = [
  { id: "nedir", label: "Shadow Root Nedir?" },
  { id: "fayda", label: "Faydaları" },
  { id: "uyum", label: "Hangi Saçlara?" },
  { id: "surec", label: "Uygulama" },
  { id: "bakim", label: "Bakım" },
  { id: "sss", label: "SSS" },
]

export default function ShadowRootArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Erzincan shadow root balyaj ve ombre sonrası popüler kök yönetim tekniğidir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel saç boyama hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde erzincan shadow root konusunu detaylı ele alıyor; uygulama, bakım ve seçim ipuçlarını paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan shadow root kök bölgesinde koyu veya doğal ton bırakarak yumuşak geçiş ve düşük bakım sağlar.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {shadowToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="nedir" className="blog-article__section">
        <h2 className="blog-article__heading">Erzincan Shadow Root Nedir?</h2>
        <p className="blog-article__paragraph">Koyu kök tekniği.</p>
        <p className="blog-article__paragraph">Yumuşak geçiş.</p>
        <p className="blog-article__paragraph">Düşük bakım.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Shadow Root sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Shadow Root kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-shadow-root/01.png" alt="Erzincan shadow root" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Shadow root</figcaption>
      </figure>
      <section id="fayda" className="blog-article__section">
        <h2 className="blog-article__heading">Shadow Root Faydaları</h2>
        <p className="blog-article__paragraph">Dip boya gecikmesi.</p>
        <p className="blog-article__paragraph">Doğal görünüm.</p>
        <p className="blog-article__paragraph">Modern stil.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Shadow Fayda sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Shadow Fayda kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-shadow-root/02.png" alt="Erzincan kök geçiş" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Kök geçiş</figcaption>
      </figure>
      <section id="uyum" className="blog-article__section">
        <h2 className="blog-article__heading">Hangi Saçlara Uygulanır?</h2>
        <p className="blog-article__paragraph">Balyaj.</p>
        <p className="blog-article__paragraph">Ombre.</p>
        <p className="blog-article__paragraph">Açık uçlu saç.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Shadow Uyum sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Shadow Uyum kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-shadow-root/03.png" alt="Erzincan shadow root balyaj" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Balyaj shadow</figcaption>
      </figure>
      <section id="surec" className="blog-article__section">
        <h2 className="blog-article__heading">Shadow Root Uygulaması</h2>
        <p className="blog-article__paragraph">Renk analizi.</p>
        <p className="blog-article__paragraph">Kök tonlama.</p>
        <p className="blog-article__paragraph">Geçiş harmanlama.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Shadow Süreç sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Shadow Süreç kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Shadow root dip boya ihtiyacını belirgin geciktirir.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="bakim" className="blog-article__section">
        <h2 className="blog-article__heading">Shadow Root Bakımı</h2>
        <p className="blog-article__paragraph">Sülfatsız şampuan.</p>
        <p className="blog-article__paragraph">Düzenli nem.</p>
        <p className="blog-article__paragraph">Ton koruma.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Shadow Bakım sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Shadow Bakım kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={shadowFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Shadow Root Randevunuz</h2>
        <p className="blog-article__cta-text">Shadow root planınızı Anka Sanat'ta oluşturalım.</p>
        <p className="blog-article__cta-text">Doğal kök geçişi ve düşük bakım.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
