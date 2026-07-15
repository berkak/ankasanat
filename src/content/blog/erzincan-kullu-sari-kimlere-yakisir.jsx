import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const kulluSariFaqs = [
  { question: "Küllü sarı kime yakışır?", answer: "Soğuk ten, açık göz ve pembe alt tonlu ciltlere genelde yakışır." },
  { question: "Sıcak ten küllü sarı?", answer: "Riskli olabilir; bal ve honey tonları daha uyumlu." },
  { question: "Koyu saça küllü sarı?", answer: "Aşamalı açılma gerekir; tek seans beklentisi gerçekçi olmalı." },
  { question: "Mor şampuan şart mı?", answer: "Sarılaşmayı geciktirir; haftada bir önerilir." },
  { question: "Küllü sarı bakımı?", answer: "Sülfatsız şampuan, nem maskesi ve saç cila kritik." },
  { question: "Platin vs küllü sarı?", answer: "Platin daha açık; küllü sarı daha yumuşak soğuk ton." },
  { question: "Yaşlılara yakışır mı?", answer: "Yumuşak küllü tonlar doğal görünüm sağlayabilir." },
  { question: "Erzincan'da danışma?", answer: "WhatsApp ile ten fotoğrafı gönderin." },
  { question: "Turuncu ton riski?", answer: "Profesyonel tonlama ve saç cila riski azaltır." },
  { question: "Anka Sanat?", answer: "Ten analizi ile kişiye özel küllü sarı plan." },
]

export const kulluSariToc = [
  { id: "kimlere", label: "Kimlere Yakışır?" },
  { id: "ten", label: "Ten Rengine Göre" },
  { id: "goz", label: "Göz Rengine Göre" },
  { id: "bakim", label: "Bakım" },
  { id: "hatalar", label: "Kaçınılacaklar" },
  { id: "sss", label: "SSS" },
]

export default function KulluSariArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Küllü sarı kimlere yakışır sorusu açık renk düşünen müşterilerimizin en sık sorduğu konulardan biridir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel hizmet sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde küllü sarı kimlere yakışır? sorusunu detaylı yanıtlıyor; pratik ipuçları ve salon deneyimimizi paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Küllü sarı soğuk ten alt tonlarına, açık gözlere ve pembe-bej cilt tonlarına genelde çok yakışır. Ten analizi ile doğru ton seçilir.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {kulluSariToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="kimlere" className="blog-article__section">
        <h2 className="blog-article__heading">Küllü Sarı Kimlere Yakışır?</h2>
        <p className="blog-article__paragraph">Soğuk ten alt tonu.</p>
        <p className="blog-article__paragraph">Açık göz rengi.</p>
        <p className="blog-article__paragraph">Pembe-bej cilt.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Küllü Sarı sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Küllü Sarı kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-kullu-sari-kimlere-yakisir/01.png" alt="Erzincan küllü sarı" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Küllü sarı</figcaption>
      </figure>
      <section id="ten" className="blog-article__section">
        <h2 className="blog-article__heading">Ten Rengine Göre</h2>
        <p className="blog-article__paragraph">Soğuk ten ideal.</p>
        <p className="blog-article__paragraph">Sıcak ten bal ton.</p>
        <p className="blog-article__paragraph">Colorist değerlendirmesi.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Ten Analizi sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Ten Analizi kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-kullu-sari-kimlere-yakisir/02.png" alt="Erzincan platin ton" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Platin</figcaption>
      </figure>
      <section id="goz" className="blog-article__section">
        <h2 className="blog-article__heading">Göz Rengine Göre</h2>
        <p className="blog-article__paragraph">Mavi-gri göz uyumlu.</p>
        <p className="blog-article__paragraph">Kahverengi göz bal ton.</p>
        <p className="blog-article__paragraph">Genel uyum analizi.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Göz Rengi sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Göz Rengi kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-kullu-sari-kimlere-yakisir/03.png" alt="Erzincan saç cila" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Saç cila</figcaption>
      </figure>
      <section id="bakim" className="blog-article__section">
        <h2 className="blog-article__heading">Küllü Sarı Bakımı</h2>
        <p className="blog-article__paragraph">Mor tonlama.</p>
        <p className="blog-article__paragraph">Nem maskesi.</p>
        <p className="blog-article__paragraph">Saç cila.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Bakım sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Bakım kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Ten analizi küllü sarı sonucunu belirler.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="hatalar" className="blog-article__section">
        <h2 className="blog-article__heading">Kaçınılacak Hatalar</h2>
        <p className="blog-article__paragraph">Ev açıcı kullanımı.</p>
        <p className="blog-article__paragraph">Tonlama atlama.</p>
        <p className="blog-article__paragraph">Isı korumasız fön.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Hatalar sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Hatalar kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={kulluSariFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Küllü Sarı Randevunuz</h2>
        <p className="blog-article__cta-text">Küllü sarı size uygun mu? Anka Sanat'ta analiz yapalım.</p>
        <p className="blog-article__cta-text">Röfle, ombre ve tonlama uygulamaları.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
