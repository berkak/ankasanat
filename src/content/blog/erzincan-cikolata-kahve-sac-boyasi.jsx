import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const cikolataFaqs = [
  { question: "Çikolata kahve nedir?", answer: "Sıcak çikolata, espresso ve kakao alt tonlu kahverengi renktir." },
  { question: "Kimlere yakışır?", answer: "Çoğu ten tonuna uyumlu; özellikle buğday ve sıcak ten." },
  { question: "Gri kapatma?", answer: "Koyu çikolata tonları gri kapatmada etkilidir." },
  { question: "Açık saça uygulama?", answer: "Tonlama ile mümkün." },
  { question: "Bakım?", answer: "Renk koruyucu şampuan." },
  { question: "Solma?", answer: "Güneş ve sık yıkama hızlandırır." },
  { question: "WhatsApp?", answer: "Referans ton gönderin." },
  { question: "Süre?", answer: "Genelde bir-iki saat." },
  { question: "Kızıl fark?", answer: "Çikolata kahve daha nötr kahve ton." },
  { question: "Anka Sanat?", answer: "Profesyonel kahve ton eşleştirme." },
]

export const cikolataToc = [
  { id: "tonlar", label: "Ton Seçenekleri" },
  { id: "ten", label: "Ten Uyumu" },
  { id: "uygulama", label: "Uygulama" },
  { id: "gri", label: "Gri Kapatma" },
  { id: "bakim", label: "Bakım" },
  { id: "sss", label: "SSS" },
]

export default function CikolataKahveArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Erzincan çikolata kahve saç boyası en çok tercih edilen doğal kahve tonlarından biridir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel saç boyama hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde erzincan çikolata kahve saç boyası konusunu detaylı ele alıyor; renk seçimi, uygulama ve bakım ipuçlarını paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan çikolata kahve saç boyası sıcak çikolata, espresso ve kakao tonlarında doğal ve zarif görünüm sunar.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {cikolataToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="tonlar" className="blog-article__section">
        <h2 className="blog-article__heading">Çikolata Kahve Tonları</h2>
        <p className="blog-article__paragraph">Sıcak çikolata.</p>
        <p className="blog-article__paragraph">Espresso.</p>
        <p className="blog-article__paragraph">Kakao kahve.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Çikolata Ton sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Çikolata Ton kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-cikolata-kahve-sac-boyasi/01.png" alt="Erzincan çikolata kahve" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Çikolata kahve</figcaption>
      </figure>
      <section id="ten" className="blog-article__section">
        <h2 className="blog-article__heading">Ten Rengine Göre Çikolata Kahve</h2>
        <p className="blog-article__paragraph">Buğday ten.</p>
        <p className="blog-article__paragraph">Sıcak ten.</p>
        <p className="blog-article__paragraph">Nötr ten.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Ten Uyumu sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Ten Uyumu kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-cikolata-kahve-sac-boyasi/02.png" alt="Erzincan espresso saç" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Espresso</figcaption>
      </figure>
      <section id="uygulama" className="blog-article__section">
        <h2 className="blog-article__heading">Çikolata Kahve Uygulaması</h2>
        <p className="blog-article__paragraph">Saç analizi.</p>
        <p className="blog-article__paragraph">Renk seçimi.</p>
        <p className="blog-article__paragraph">Eşit uygulama.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Uygulama sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Uygulama kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-cikolata-kahve-sac-boyasi/03.png" alt="Erzincan kakao kahve" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Kakao kahve</figcaption>
      </figure>
      <section id="gri" className="blog-article__section">
        <h2 className="blog-article__heading">Gri Kapatma ve Çikolata Kahve</h2>
        <p className="blog-article__paragraph">Koyu ton gri kapatır.</p>
        <p className="blog-article__paragraph">Düzenli dip boya.</p>
        <p className="blog-article__paragraph">Profesyonel eşleştirme.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Gri Kapatma sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Gri Kapatma kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Çikolata kahve ton çoğu ten rengine doğal uyum sağlar.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="bakim" className="blog-article__section">
        <h2 className="blog-article__heading">Çikolata Kahve Bakımı</h2>
        <p className="blog-article__paragraph">Renk koruma.</p>
        <p className="blog-article__paragraph">Nem maskesi.</p>
        
        
        
        
        
        
        
        <p className="blog-article__paragraph">Bakım sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Bakım kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={cikolataFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Çikolata Kahve Randevunuz</h2>
        <p className="blog-article__cta-text">Çikolata kahve tonunuzu Anka Sanat'ta seçelim.</p>
        <p className="blog-article__cta-text">Doğal kahve tonları ve gri kapatma.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
