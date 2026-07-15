import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const sacBoyamaFaqs = [
  { question: "Saç boyama türleri neler?", answer: "Tam boya, dip boya, röfle, ombre, sombre, balyaj." },
  { question: "Hangi markalar?", answer: "L'Oréal Professionnel, Wella, Schwarzkopf." },
  { question: "Saç analizi yapılıyor mu?", answer: "Evet, randevu öncesi renk analizi." },
  { question: "Gri kapatma?", answer: "Profesyonel gri kapatma hizmeti." },
  { question: "Bakım önerisi?", answer: "Renk koruyucu şampuan ve saç cila." },
  { question: "Süre?", answer: "Boya türüne göre bir-dört saat." },
  { question: "WhatsApp?", answer: "Saç fotoğrafı gönderin." },
  { question: "Fiyat?", answer: "Paket içeriğine göre; randevuda netleştirilir." },
  { question: "Hamilelik?", answer: "Doktor görüşü önerilir." },
  { question: "Anka Sanat?", answer: "Colorist ekibi ile kişiye özel boya." },
]

export const sacBoyamaToc = [
  { id: "turler", label: "Boya Türleri" },
  { id: "surec", label: "Süreç" },
  { id: "markalar", label: "Markalar" },
  { id: "bakim", label: "Bakım" },
  { id: "secim", label: "Renk Seçimi" },
  { id: "sss", label: "SSS" },
]

export default function SacBoyamaArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Erzincan saç boyama en çok tercih edilen kuaför hizmetlerinden biridir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel kuaför hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde erzincan saç boyama konusunu detaylı ele alıyor; hizmetlerimiz, randevu süreci ve ipuçlarını paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan saç boyama tam boya, dip boya, röfle, ombre ve tonlama hizmetleriyle yeni bir görünüm sunar.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {sacBoyamaToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="turler" className="blog-article__section">
        <h2 className="blog-article__heading">Erzincan Saç Boyama Türleri</h2>
        <p className="blog-article__paragraph">Tam dip boya.</p>
        <p className="blog-article__paragraph">Ombre röfle.</p>
        <p className="blog-article__paragraph">Tonlama cila.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Saç Boyama sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Saç Boyama kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-sac-boyama/01.png" alt="Erzincan saç boyama" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Saç boyama</figcaption>
      </figure>
      <section id="surec" className="blog-article__section">
        <h2 className="blog-article__heading">Saç Boyama Süreci</h2>
        <p className="blog-article__paragraph">Renk analizi.</p>
        <p className="blog-article__paragraph">Uygulama.</p>
        <p className="blog-article__paragraph">Fön bitirme.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Boya Süreç sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Boya Süreç kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-sac-boyama/02.png" alt="Erzincan tam boya" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Tam boya</figcaption>
      </figure>
      <section id="markalar" className="blog-article__section">
        <h2 className="blog-article__heading">Profesyonel Boya Markaları</h2>
        <p className="blog-article__paragraph">L'Oréal.</p>
        <p className="blog-article__paragraph">Wella Schwarzkopf.</p>
        <p className="blog-article__paragraph">Olaplex destek.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Boya Marka sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Boya Marka kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-sac-boyama/03.png" alt="Erzincan renk uygulama" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Renk uygulama</figcaption>
      </figure>
      <section id="bakim" className="blog-article__section">
        <h2 className="blog-article__heading">Boya Sonrası Bakım</h2>
        <p className="blog-article__paragraph">Sülfatsız şampuan.</p>
        <p className="blog-article__paragraph">Saç cila.</p>
        <p className="blog-article__paragraph">Dip boya planı.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Boya Bakım sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Boya Bakım kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Profesyonel saç boyama ev boyasından üstün sonuç verir.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="secim" className="blog-article__section">
        <h2 className="blog-article__heading">Renk Seçim İpuçları</h2>
        <p className="blog-article__paragraph">Ten analizi.</p>
        <p className="blog-article__paragraph">Referans fotoğraf.</p>
        <p className="blog-article__paragraph">Gerçekçi beklenti.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Renk Seçim sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Renk Seçim kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={sacBoyamaFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Saç Boyama Randevunuz</h2>
        <p className="blog-article__cta-text">Saç boyama planınızı Anka Sanat'ta oluşturalım.</p>
        <p className="blog-article__cta-text">L'Oréal Wella Schwarzkopf ile profesyonel boya.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
