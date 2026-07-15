import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const ombreYenileFaqs = [
  { question: "Ombre kaç ayda yenilenir?", answer: "Genelde üç-altı ay; kök büyümesi ve ton solmasına göre değişir." },
  { question: "Sadece tonlama yeterli mi?", answer: "Hafif solmada tonlama ve saç cila yeterli olabilir." },
  { question: "Tam yenileme ne zaman?", answer: "Belirgin kök farkı ve uç matlaşmasında tam ombre önerilir." },
  { question: "Dip boya ombre ile birlikte mi?", answer: "Evet, kök ayrımı belirginleşince dip boya veya dip açma planlanır." },
  { question: "Bakım yenilemeyi uzatır mı?", answer: "Evet, sülfatsız şampuan ve mor tonlama süreyi uzatır." },
  { question: "Yaz aylarında daha erken mi?", answer: "Güneş ve deniz solmayı hızlandırabilir." },
  { question: "Erzincan iklimi etkisi?", answer: "Kuru hava ve güneş bakım rutinini önemli kılar." },
  { question: "WhatsApp danışma?", answer: "Kök fotoğrafı göndererek değerlendirme alın." },
  { question: "Ombre yenileme süresi?", answer: "İlk uygulamaya benzer; saç durumuna göre iki-dört saat." },
  { question: "Anka Sanat?", answer: "Yenileme ve bakım paketi planlaması." },
]

export const ombreYenileToc = [
  { id: "sure", label: "Yenileme Süresi" },
  { id: "belirti", label: "Belirtiler" },
  { id: "tonlama", label: "Tonlama vs Tam" },
  { id: "bakim", label: "Bakım" },
  { id: "plan", label: "Planlama" },
  { id: "sss", label: "SSS" },
]

export default function OmbreYenileArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Ombre ne kadar sürede yenilenir sorusu ombre yaptıran müşterilerimizin en sık sorduğu bakım konusudur.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel hizmet sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde ombre ne kadar sürede yenilenir? sorusunu detaylı yanıtlıyor; pratik ipuçları ve salon deneyimimizi paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Ombre genelde üç-altı ayda bir yenilenir; dip boya ihtiyacı, ton solması ve kök büyümesi zamanlamayı belirler.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {ombreYenileToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="sure" className="blog-article__section">
        <h2 className="blog-article__heading">Ombre Yenileme Aralığı</h2>
        <p className="blog-article__paragraph">Üç-altı ay ortalama.</p>
        <p className="blog-article__paragraph">Kök büyümesi belirleyici.</p>
        <p className="blog-article__paragraph">Bakım süreyi uzatır.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Ombre Yenileme sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Ombre Yenileme kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-ombre-ne-kadar-yenilenir/01.png" alt="Erzincan ombre yenileme" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Yenileme</figcaption>
      </figure>
      <section id="belirti" className="blog-article__section">
        <h2 className="blog-article__heading">Yenileme Belirtileri</h2>
        <p className="blog-article__paragraph">Kök ayrımı belirgin.</p>
        <p className="blog-article__paragraph">Uç ton solmuş.</p>
        <p className="blog-article__paragraph">Mat ve cansız görünüm.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Belirtiler sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Belirtiler kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-ombre-ne-kadar-yenilenir/02.png" alt="Erzincan ombre tonlama" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Tonlama</figcaption>
      </figure>
      <section id="tonlama" className="blog-article__section">
        <h2 className="blog-article__heading">Tonlama mı Tam Yenileme mi?</h2>
        <p className="blog-article__paragraph">Hafif solma: tonlama.</p>
        <p className="blog-article__paragraph">Belirgin fark: tam ombre.</p>
        <p className="blog-article__paragraph">Colorist karar verir.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Tonlama sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Tonlama kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-ombre-ne-kadar-yenilenir/03.png" alt="Erzincan ombre bakım" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Bakım</figcaption>
      </figure>
      <section id="bakim" className="blog-article__section">
        <h2 className="blog-article__heading">Yenilemeyi Geciktiren Bakım</h2>
        <p className="blog-article__paragraph">Mor şampuan.</p>
        <p className="blog-article__paragraph">Saç cila.</p>
        <p className="blog-article__paragraph">Isı koruma.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Bakım sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Bakım kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Düzenli tonlama tam ombre yenilemeyi geciktirebilir.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="plan" className="blog-article__section">
        <h2 className="blog-article__heading">Yenileme Planlaması</h2>
        <p className="blog-article__paragraph">Takvim oluşturun.</p>
        <p className="blog-article__paragraph">Yoğun sezonda erken randevu.</p>
        <p className="blog-article__paragraph">WhatsApp hatırlatma.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Plan sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Plan kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={ombreYenileFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Ombre Yenileme Randevunuz</h2>
        <p className="blog-article__cta-text">Ombre yenileme zamanı geldi mi? Anka Sanat'a ulaşın.</p>
        <p className="blog-article__cta-text">Ombre, tonlama ve saç cila hizmetleri.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
