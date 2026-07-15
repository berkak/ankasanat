import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const platinFaqs = [
  { question: "Platin sarı nedir?", answer: "En açık sarı-beyaz ton; neredeyse beyaz görünüm." },
  { question: "Kaç seans?", answer: "Koyu saçta birden fazla seans gerekebilir." },
  { question: "Kimlere yakışır?", answer: "Soğuk ten, açık göz." },
  { question: "Bakım yoğun mu?", answer: "Evet; mor şampuan, saç cila, nem maskesi şart." },
  { question: "Hasar riski?", answer: "Aşamalı profesyonel açma ile minimize edilir." },
  { question: "Olaplex?", answer: "Platin açmada önerilir." },
  { question: "WhatsApp?", answer: "Saç fotoğrafı gönderin." },
  { question: "Süre?", answer: "İki-dört saat veya çok seans." },
  { question: "Küllü sarı fark?", answer: "Platin daha açık ve beyaza yakın." },
  { question: "Anka Sanat?", answer: "Güvenli aşamalı platin uygulaması." },
]

export const platinToc = [
  { id: "nedir", label: "Platin Sarı Nedir?" },
  { id: "surec", label: "Uygulama" },
  { id: "bakim", label: "Bakım" },
  { id: "risk", label: "Dikkat Edilecekler" },
  { id: "secim", label: "Seçim" },
  { id: "sss", label: "SSS" },
]

export default function PlatinSariArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Erzincan platin sarı en iddialı açık saç renklerinden biridir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel saç boyama hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde erzincan platin sarı konusunu detaylı ele alıyor; renk seçimi, uygulama ve bakım ipuçlarını paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan platin sarı en açık sarı-beyaz tonudur; aşamalı açma, güçlü tonlama ve yoğun bakım gerektirir.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {platinToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="nedir" className="blog-article__section">
        <h2 className="blog-article__heading">Erzincan Platin Sarı Nedir?</h2>
        <p className="blog-article__paragraph">En açık ton.</p>
        <p className="blog-article__paragraph">Beyaza yakın.</p>
        <p className="blog-article__paragraph">İddialı renk.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Platin Sarı sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Platin Sarı kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-platin-sari/01.png" alt="Erzincan platin sarı" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Platin sarı</figcaption>
      </figure>
      <section id="surec" className="blog-article__section">
        <h2 className="blog-article__heading">Platin Sarı Uygulama</h2>
        <p className="blog-article__paragraph">Aşamalı açma.</p>
        <p className="blog-article__paragraph">Güçlü tonlama.</p>
        <p className="blog-article__paragraph">Olaplex onarım.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Platin Süreç sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Platin Süreç kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-platin-sari/02.png" alt="Erzincan platin tonlama" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Tonlama</figcaption>
      </figure>
      <section id="bakim" className="blog-article__section">
        <h2 className="blog-article__heading">Platin Sarı Bakımı</h2>
        <p className="blog-article__paragraph">Mor şampuan.</p>
        <p className="blog-article__paragraph">Haftalık maske.</p>
        <p className="blog-article__paragraph">Saç cila.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Platin Bakım sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Platin Bakım kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-platin-sari/03.png" alt="Erzincan platin bakım" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Bakım</figcaption>
      </figure>
      <section id="risk" className="blog-article__section">
        <h2 className="blog-article__heading">Dikkat Edilecek Noktalar</h2>
        <p className="blog-article__paragraph">Saç sağlığı.</p>
        <p className="blog-article__paragraph">Gerçekçi beklenti.</p>
        <p className="blog-article__paragraph">Bakım disiplini.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Platin Risk sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Platin Risk kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Platin sarı aşamalı profesyonel açma gerektirir.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="secim" className="blog-article__section">
        <h2 className="blog-article__heading">Platin Sarı Seçim</h2>
        <p className="blog-article__paragraph">Ten analizi.</p>
        <p className="blog-article__paragraph">Saç geçmişi.</p>
        <p className="blog-article__paragraph">Referans fotoğraf.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Platin Seçim sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Platin Seçim kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={platinFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Platin Sarı Randevunuz</h2>
        <p className="blog-article__cta-text">Platin sarı planınızı Anka Sanat'ta oluşturalım.</p>
        <p className="blog-article__cta-text">Aşamalı açma ve profesyonel tonlama.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
