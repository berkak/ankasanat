import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const kulluSariRenkFaqs = [
  { question: "Küllü sarı nedir?", answer: "Soğuk alt tonlu, gri-sarı karışımı açık renktir." },
  { question: "Kimlere yakışır?", answer: "Soğuk ten, açık göz, pembe alt tonlu ciltler." },
  { question: "Kaç seans gerekir?", answer: "Koyu saçta aşamalı açma gerekebilir." },
  { question: "Mor şampuan?", answer: "Sarılaşmayı geciktirir; haftada bir." },
  { question: "Bakım?", answer: "Saç cila, nem maskesi, sülfatsız şampuan." },
  { question: "Turuncu ton riski?", answer: "Profesyonel tonlama ile minimize edilir." },
  { question: "WhatsApp?", answer: "Ten fotoğrafı gönderin." },
  { question: "Süre?", answer: "İki-dört saat." },
  { question: "Platin farkı?", answer: "Platin daha açık; küllü sarı daha yumuşak." },
  { question: "Anka Sanat?", answer: "Colorist ile kişiye özel plan." },
]

export const kulluSariRenkToc = [
  { id: "nedir", label: "Küllü Sarı Nedir?" },
  { id: "ten", label: "Ten Analizi" },
  { id: "surec", label: "Uygulama" },
  { id: "bakim", label: "Bakım" },
  { id: "hatalar", label: "Kaçınılacaklar" },
  { id: "sss", label: "SSS" },
]

export default function KulluSariRenkArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Erzincan küllü sarı en çok tercih edilen soğuk sarı tonlarından biridir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel saç boyama hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde erzincan küllü sarı konusunu detaylı ele alıyor; renk seçimi, uygulama ve bakım ipuçlarını paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan küllü sarı soğuk alt tonlu platin-sarı arası renktir; ten analizi, aşamalı açma ve mor tonlama gerektirir.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {kulluSariRenkToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="nedir" className="blog-article__section">
        <h2 className="blog-article__heading">Erzincan Küllü Sarı Nedir?</h2>
        <p className="blog-article__paragraph">Soğuk alt ton.</p>
        <p className="blog-article__paragraph">Ash blonde.</p>
        <p className="blog-article__paragraph">Modern sarı ton.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Küllü Sarı sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Küllü Sarı kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-kullu-sari/01.png" alt="Erzincan küllü sarı" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Küllü sarı</figcaption>
      </figure>
      <section id="ten" className="blog-article__section">
        <h2 className="blog-article__heading">Ten Rengine Göre Küllü Sarı</h2>
        <p className="blog-article__paragraph">Soğuk ten ideal.</p>
        <p className="blog-article__paragraph">Colorist değerlendirmesi.</p>
        <p className="blog-article__paragraph">Göz rengi uyumu.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Ten Analizi sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Ten Analizi kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-kullu-sari/02.png" alt="Erzincan ash blonde" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Ash blonde</figcaption>
      </figure>
      <section id="surec" className="blog-article__section">
        <h2 className="blog-article__heading">Küllü Sarı Uygulama Süreci</h2>
        <p className="blog-article__paragraph">Aşamalı açma.</p>
        <p className="blog-article__paragraph">Tonlama.</p>
        <p className="blog-article__paragraph">Saç cila.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Küllü Sarı Süreç sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Küllü Sarı Süreç kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-kullu-sari/03.png" alt="Erzincan küllü sarı cila" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Saç cila</figcaption>
      </figure>
      <section id="bakim" className="blog-article__section">
        <h2 className="blog-article__heading">Küllü Sarı Bakımı</h2>
        <p className="blog-article__paragraph">Mor tonlama.</p>
        <p className="blog-article__paragraph">Nem maskesi.</p>
        <p className="blog-article__paragraph">UV koruma.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Küllü Sarı Bakım sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Küllü Sarı Bakım kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Ten analizi küllü sarı sonucunu belirler.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="hatalar" className="blog-article__section">
        <h2 className="blog-article__heading">Kaçınılacak Hatalar</h2>
        <p className="blog-article__paragraph">Ev açıcı.</p>
        <p className="blog-article__paragraph">Tonlama atlama.</p>
        <p className="blog-article__paragraph">Isı korumasız fön.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Hatalar sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Hatalar kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={kulluSariRenkFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Küllü Sarı Randevunuz</h2>
        <p className="blog-article__cta-text">Küllü sarı tonunuzu Anka Sanat'ta planlayalım.</p>
        <p className="blog-article__cta-text">Ten analizi ile kişiye özel küllü sarı.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
