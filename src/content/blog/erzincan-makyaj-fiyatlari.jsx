import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const makyajFiyatFaqs = [
  { question: "Erzincan'da makyaj fiyatları neye göre değişir?", answer: "Makyaj türü, süre, ürün kalitesi, kirpik takma dahil mi ve özel gün paketi." },
  { question: "Gelin makyajı fiyatı ne kadar?", answer: "Prova dahil mi, sezon yoğunluğu ve paket kapsamına göre değişir; randevuda net bilgi." },
  { question: "Günlük makyaj fiyatı?", answer: "Gece ve gelin makyajından genelde daha ekonomik bantta." },
  { question: "Makyaj + saç paket fiyatı?", answer: "Kombine paketler sorulabilir; düğün günü avantajlı olabilir." },
  { question: "Takma kirpik makyaj fiyatına dahil mi?", answer: "Paket içeriğini randevuda netleştirin." },
  { question: "Nişan makyajı fiyatı?", answer: "Gelin makyajından genelde farklı planlanır." },
  { question: "WhatsApp makyaj fiyat?", answer: "Tarih ve referans fotoğraf gönderin." },
  { question: "Erzincan makyaj sezonu?", answer: "Düğün sezonunda erken randevu önerilir." },
  { question: "Makyaj deneme seansı?", answer: "Prova randevusu gelin makyajında önerilir." },
  { question: "Anka Sanat makyaj fiyat?", answer: "Şeffaf paket, profesyonel ürünler." },
]

export const makyajFiyatToc = [
  { id: "fiyat-turleri", label: "Makyaj Türleri ve Fiyat" },
  { id: "ozel-gun", label: "Özel Gün Makyajı" },
  { id: "paket-icerigi", label: "Paket İçeriği" },
  { id: "kombine-paket", label: "Saç + Makyaj Paketi" },
  { id: "fiyat-ipuclari", label: "Fiyat İpuçları" },
  { id: "sss", label: "SSS" },
]

export default function MakyajFiyatArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Erzincan'da makyaj fiyatları tek bir rakam değildir; hizmet kapsamı, süre, ürün kalitesi ve saç durumuna göre değişir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda şeffaf fiyat politikası ile hizmet veriyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde makyaj fiyatını etkileyen faktörleri, paket karşılaştırma ipuçlarını ve randevu öncesi fiyat öğrenme yollarını anlatıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan'da makyaj fiyatları makyaj türü, özel gün veya günlük kullanım, kirpik-kaş dahil paket ve sezon yoğunluğuna göre değişir. Anka Sanat gelin, nişan ve günlük makyaj hizmeti sunar.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {makyajFiyatToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="fiyat-turleri" className="blog-article__section">
        <h2 className="blog-article__heading">Makyaj Türlerine Göre Fiyat</h2>
        <p className="blog-article__paragraph">Günlük doğal makyaj.</p>
        <p className="blog-article__paragraph">Gece makyajı.</p>
        <p className="blog-article__paragraph">Gelin makyajı.</p>
        <p className="blog-article__paragraph">Nişan makyajı.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Makyaj Fiyatı sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Makyaj Fiyatı kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-makyaj-fiyatlari/01.png" alt="Erzincan makyaj fiyatları gelin" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Gelin makyajı</figcaption>
      </figure>
      <section id="ozel-gun" className="blog-article__section">
        <h2 className="blog-article__heading">Özel Gün Makyaj Fiyatları</h2>
        <p className="blog-article__paragraph">Düğün en yoğun dönem.</p>
        <p className="blog-article__paragraph">Prova ayrı kalem.</p>
        <p className="blog-article__paragraph">Sezon etkisi.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Özel Gün Makyajı sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Özel Gün Makyajı kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-makyaj-fiyatlari/02.png" alt="Erzincan makyaj gece" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Gece makyajı</figcaption>
      </figure>
      <section id="paket-icerigi" className="blog-article__section">
        <h2 className="blog-article__heading">Makyaj Paket İçeriği</h2>
        <p className="blog-article__paragraph">Kirpik dahil mi?</p>
        <p className="blog-article__paragraph">Cilt hazırlığı.</p>
        <p className="blog-article__paragraph">Fixing spray.</p>
        <p className="blog-article__paragraph">Touch-up.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Makyaj Paketi sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Makyaj Paketi kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-makyaj-fiyatlari/03.png" alt="Erzincan makyaj doğal" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Doğal makyaj</figcaption>
      </figure>
      <section id="kombine-paket" className="blog-article__section">
        <h2 className="blog-article__heading">Saç ve Makyaj Kombine Paket</h2>
        <p className="blog-article__paragraph">Gelin saçı + makyaj.</p>
        <p className="blog-article__paragraph">Nişan paketi.</p>
        <p className="blog-article__paragraph">Tek stylist avantajı.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Kombine Paket sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Kombine Paket kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Gelin makyajı fiyatında prova randevusu dahil mi sorun.</p>
        <p className="blog-article__paragraph">Saç ve makyaj kombine paket fiyat avantajı sağlayabilir.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="fiyat-ipuclari" className="blog-article__section">
        <h2 className="blog-article__heading">Makyaj Fiyat Araştırma İpuçları</h2>
        <p className="blog-article__paragraph">Paket karşılaştır.</p>
        <p className="blog-article__paragraph">Ürün kalitesi sor.</p>
        <p className="blog-article__paragraph">Erken rezervasyon.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Makyaj Fiyat Araştırması sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Makyaj Fiyat Araştırması kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={makyajFiyatFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Makyaj Fiyat Teklifi</h2>
        <p className="blog-article__cta-text">Makyaj fiyat teklifi için Başbağlar Tekin Civaş Bulvarı'ndaki Anka Sanat'a ulaşın.</p>
        <p className="blog-article__cta-text">Gelin makyajı, gece makyajı, doğal günlük makyaj paketleri.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
