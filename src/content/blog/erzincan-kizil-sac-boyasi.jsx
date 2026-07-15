import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const kizilFaqs = [
  { question: "Kızıl saç boyası nedir?", answer: "Bakır kızıl, vişne kızıl ve doğal kızıl tonlarını kapsayan sıcak renk grubudur." },
  { question: "Kimlere yakışır?", answer: "Açık ten, buğday ten, yeşil-kahverengi göz." },
  { question: "Solma hızlı mı?", answer: "Açık tonlardan hızlı solabilir; bakım önemli." },
  { question: "Bakım?", answer: "Renk koruyucu, sülfatsız şampuan." },
  { question: "Koyu saça kızıl?", answer: "Doğrudan uygulama mümkün." },
  { question: "Açık saça kızıl?", answer: "Önce tonlama gerekebilir." },
  { question: "WhatsApp?", answer: "Referans gönderin." },
  { question: "Süre?", answer: "Bir-iki saat." },
  { question: "Bakır fark?", answer: "Kızıl daha kırmızı dominant." },
  { question: "Anka Sanat?", answer: "Profesyonel kızıl tonlama." },
]

export const kizilToc = [
  { id: "tonlar", label: "Kızıl Tonları" },
  { id: "ten", label: "Ten Uyumu" },
  { id: "uygulama", label: "Uygulama" },
  { id: "bakim", label: "Bakım" },
  { id: "secim", label: "Seçim" },
  { id: "sss", label: "SSS" },
]

export default function KizilSacArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Erzincan kızıl saç boyası cesur ve canlı renk isteyenlerin tercih ettiği tonlardan biridir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel saç boyama hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde erzincan kızıl saç boyası konusunu detaylı ele alıyor; renk seçimi, uygulama ve bakım ipuçlarını paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan kızıl saç boyası bakır kızıl, vişne kızıl ve doğal kızıl tonlarında canlı ve dikkat çekici görünüm sağlar.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {kizilToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="tonlar" className="blog-article__section">
        <h2 className="blog-article__heading">Erzincan Kızıl Saç Boyası Tonları</h2>
        <p className="blog-article__paragraph">Bakır kızıl.</p>
        <p className="blog-article__paragraph">Vişne kızıl.</p>
        <p className="blog-article__paragraph">Doğal kızıl.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Kızıl Ton sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Kızıl Ton kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-kizil-sac-boyasi/01.png" alt="Erzincan kızıl saç" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Kızıl saç</figcaption>
      </figure>
      <section id="ten" className="blog-article__section">
        <h2 className="blog-article__heading">Ten Rengine Göre Kızıl</h2>
        <p className="blog-article__paragraph">Açık ten.</p>
        <p className="blog-article__paragraph">Buğday ten.</p>
        <p className="blog-article__paragraph">Göz rengi uyumu.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Kızıl Ten sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Kızıl Ten kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-kizil-sac-boyasi/02.png" alt="Erzincan vişne kızıl" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Vişne kızıl</figcaption>
      </figure>
      <section id="uygulama" className="blog-article__section">
        <h2 className="blog-article__heading">Kızıl Boya Uygulaması</h2>
        <p className="blog-article__paragraph">Saç analizi.</p>
        <p className="blog-article__paragraph">Ton seçimi.</p>
        <p className="blog-article__paragraph">Eşit boyama.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Kızıl Uygulama sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Kızıl Uygulama kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-kizil-sac-boyasi/03.png" alt="Erzincan bakır kızıl" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Bakır kızıl</figcaption>
      </figure>
      <section id="bakim" className="blog-article__section">
        <h2 className="blog-article__heading">Kızıl Saç Bakımı</h2>
        <p className="blog-article__paragraph">Renk koruma.</p>
        <p className="blog-article__paragraph">Güneş koruma.</p>
        <p className="blog-article__paragraph">Düzenli tazeleme.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Kızıl Bakım sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Kızıl Bakım kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Kızıl ton açık ten ve yeşil gözlere canlı uyum sağlar.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="secim" className="blog-article__section">
        <h2 className="blog-article__heading">Kızıl Ton Seçimi</h2>
        <p className="blog-article__paragraph">Referans fotoğraf.</p>
        <p className="blog-article__paragraph">Ten-göz analizi.</p>
        <p className="blog-article__paragraph">Mevcut renk.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Kızıl Seçim sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Kızıl Seçim kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={kizilFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Kızıl Saç Boyası Randevunuz</h2>
        <p className="blog-article__cta-text">Kızıl tonunuzu Anka Sanat'ta planlayalım.</p>
        <p className="blog-article__cta-text">Ten analizi ile kişiye özel kızıl ton.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
