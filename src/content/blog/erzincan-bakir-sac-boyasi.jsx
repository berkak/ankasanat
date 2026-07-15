import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const bakirFaqs = [
  { question: "Bakır saç boyası nedir?", answer: "Sıcak bakır, kızıl-bakır ve bal bakır tonlarını kapsayan renk grubudur." },
  { question: "Kimlere yakışır?", answer: "Sıcak ten, buğday ten, kahverengi göz." },
  { question: "Açık saça bakır?", answer: "Tonlama ile uygulanır." },
  { question: "Koyu saça bakır?", answer: "Doğrudan boyama mümkün." },
  { question: "Solma?", answer: "Renk koruyucu bakım ile geciktirilir." },
  { question: "Bakım?", answer: "Sülfatsız şampuan, nem maskesi." },
  { question: "WhatsApp?", answer: "Referans ton gönderin." },
  { question: "Süre?", answer: "Genelde bir-iki saat." },
  { question: "Kızıl fark?", answer: "Bakır daha sıcak turuncu-kızıl ton." },
  { question: "Anka Sanat?", answer: "L'Oréal Wella ile bakır tonlama." },
]

export const bakirToc = [
  { id: "tonlar", label: "Bakır Tonları" },
  { id: "ten", label: "Ten Uyumu" },
  { id: "uygulama", label: "Uygulama" },
  { id: "bakim", label: "Bakım" },
  { id: "secim", label: "Seçim" },
  { id: "sss", label: "SSS" },
]

export default function BakirSacArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Erzincan bakır saç boyası sıcak ten ve kahverengi gözlere uyumlu popüler bir renktir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel saç boyama hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde erzincan bakır saç boyası konusunu detaylı ele alıyor; renk seçimi, uygulama ve bakım ipuçlarını paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan bakır saç boyası sıcak bakır, kızıl-bakır ve bal bakır tonlarıyla canlı ve modern görünüm sağlar.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {bakirToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="tonlar" className="blog-article__section">
        <h2 className="blog-article__heading">Erzincan Bakır Saç Boyası Tonları</h2>
        <p className="blog-article__paragraph">Sıcak bakır.</p>
        <p className="blog-article__paragraph">Bal bakır.</p>
        <p className="blog-article__paragraph">Kızıl-bakır.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Bakır Ton sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Bakır Ton kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-bakir-sac-boyasi/01.png" alt="Erzincan bakır saç" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Bakır saç</figcaption>
      </figure>
      <section id="ten" className="blog-article__section">
        <h2 className="blog-article__heading">Ten Rengine Göre Bakır</h2>
        <p className="blog-article__paragraph">Sıcak ten ideal.</p>
        <p className="blog-article__paragraph">Buğday ten uyumlu.</p>
        <p className="blog-article__paragraph">Colorist analizi.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Bakır Ten sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Bakır Ten kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-bakir-sac-boyasi/02.png" alt="Erzincan bakır ton" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Bakır ton</figcaption>
      </figure>
      <section id="uygulama" className="blog-article__section">
        <h2 className="blog-article__heading">Bakır Boya Uygulaması</h2>
        <p className="blog-article__paragraph">Saç analizi.</p>
        <p className="blog-article__paragraph">Renk seçimi.</p>
        <p className="blog-article__paragraph">Ton eşleştirme.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Bakır Uygulama sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Bakır Uygulama kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-bakir-sac-boyasi/03.png" alt="Erzincan bakır boya" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Bakır boya</figcaption>
      </figure>
      <section id="bakim" className="blog-article__section">
        <h2 className="blog-article__heading">Bakır Saç Bakımı</h2>
        <p className="blog-article__paragraph">Renk koruma.</p>
        <p className="blog-article__paragraph">Nem maskesi.</p>
        <p className="blog-article__paragraph">Güneş koruma.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Bakır Bakım sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Bakır Bakım kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Bakır ton sıcak tenlere doğal uyum sağlar.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="secim" className="blog-article__section">
        <h2 className="blog-article__heading">Bakır Ton Seçimi</h2>
        <p className="blog-article__paragraph">Referans fotoğraf.</p>
        <p className="blog-article__paragraph">Ten-göz uyumu.</p>
        <p className="blog-article__paragraph">Mevcut renk.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Bakır Seçim sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Bakır Seçim kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={bakirFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Bakır Saç Boyası Randevunuz</h2>
        <p className="blog-article__cta-text">Bakır tonunuzu Anka Sanat'ta seçelim.</p>
        <p className="blog-article__cta-text">Ten analizi ile kişiye özel bakır ton.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
