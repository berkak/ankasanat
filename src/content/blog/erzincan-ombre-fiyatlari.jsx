import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const ombreFiyatFaqs = [
  { question: "Erzincan'da ombre fiyatları neye göre değişir?", answer: "Saç uzunluğu, yoğunluk, açılma seviyesi, tonlama, saç cila, Olaplex ve fön paketi fiyatı belirler." },
  { question: "Erzincan'da ombre ortalama ne kadar tutar?", answer: "Kesin rakam saç analizi sonrası verilir. WhatsApp ile fotoğraf göndererek tahmini aralık alabilirsiniz." },
  { question: "Ombre mi balayage mi daha pahalı?", answer: "Genelde benzer bantta; uygulama süresi ve açılma ihtiyacı fark yaratır." },
  { question: "Koyu saça ombre fiyatı neden yüksek?", answer: "Açılma süresi uzar, daha fazla ürün kullanılır; birden fazla seans gerekebilir." },
  { question: "Ombre fiyatına fön dahil mi?", answer: "Paket içeriğini randevuda sorun; Anka Sanat'ta netleştirilir." },
  { question: "Saç cila ombre fiyatını etkiler mi?", answer: "Evet, tonlama ve saç cila ek kalem olabilir veya pakete dahil edilebilir." },
  { question: "Ombre fiyat karşılaştırması nasıl yapılır?", answer: "Aynı paket içeriği ile karşılaştırın; sadece rakama bakmayın." },
  { question: "WhatsApp ile ombre fiyatı alınır mı?", answer: "Evet, mevcut saç ve hedef renk fotoğrafı gönderin." },
  { question: "Erzincan'da ucuz ombre güvenli mi?", answer: "Çok düşük fiyat kalite ve saç sağlığı riski taşıyabilir." },
  { question: "Anka Sanat ombre fiyat politikası?", answer: "İşleme başlamadan şeffaf paket fiyatı paylaşılır." },
]

export const ombreFiyatToc = [
  { id: "fiyat-belirleyiciler", label: "Fiyat Belirleyiciler" },
  { id: "sac-uzunlugu", label: "Saç Uzunluğu Etkisi" },
  { id: "acilma-ton", label: "Açılma ve Ton" },
  { id: "paket-icerigi", label: "Paket İçeriği" },
  { id: "karsilastirma", label: "Salon Karşılaştırması" },
  { id: "sss", label: "SSS" },
]

export default function OmbreFiyatArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Erzincan'da ombre fiyatları tek bir rakam değildir; hizmet kapsamı, süre, ürün kalitesi ve saç durumuna göre değişir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda şeffaf fiyat politikası ile hizmet veriyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde ombre fiyatını etkileyen faktörleri, paket karşılaştırma ipuçlarını ve randevu öncesi fiyat öğrenme yollarını anlatıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan'da ombre fiyatları saç uzunluğu, açılma seviyesi, tonlama, saç cila ve fön paketine göre değişir. WhatsApp ile fotoğraf göndererek tahmini fiyat alabilirsiniz. Anka Sanat randevu öncesi net paket fiyatı paylaşır.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {ombreFiyatToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="fiyat-belirleyiciler" className="blog-article__section">
        <h2 className="blog-article__heading">Ombre Fiyatını Belirleyen Faktörler</h2>
        <p className="blog-article__paragraph">Saç uzunluğu ve yoğunluğu.</p>
        <p className="blog-article__paragraph">Açılma seviyesi.</p>
        <p className="blog-article__paragraph">Colorist deneyimi.</p>
        <p className="blog-article__paragraph">Ürün markası.</p>
        <p className="blog-article__paragraph">Paket kapsamı.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Ombre Fiyatı sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Ombre Fiyatı kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-ombre-fiyatlari/01.png" alt="Erzincan ombre fiyatları renk uygulama" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Ombre uygulama</figcaption>
      </figure>
      <section id="sac-uzunlugu" className="blog-article__section">
        <h2 className="blog-article__heading">Saç Uzunluğuna Göre Ombre Fiyatı</h2>
        <p className="blog-article__paragraph">Kısa saç daha az ürün.</p>
        <p className="blog-article__paragraph">Omuz altı fiyat artar.</p>
        <p className="blog-article__paragraph">Bel hizası en yüksek tüketim.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Ombre Saç Uzunluğu sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Ombre Saç Uzunluğu kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-ombre-fiyatlari/02.png" alt="Erzincan ombre karamel ton" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Karamel ombre</figcaption>
      </figure>
      <section id="acilma-ton" className="blog-article__section">
        <h2 className="blog-article__heading">Açılma ve Tonlama Maliyeti</h2>
        <p className="blog-article__paragraph">Koyu saçta açılma uzar.</p>
        <p className="blog-article__paragraph">Platin ton daha maliyetli.</p>
        <p className="blog-article__paragraph">Saç cila ek aşama.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Ombre Açılma sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Ombre Açılma kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-ombre-fiyatlari/03.png" alt="Erzincan ombre fön bitirme" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Ombre fön</figcaption>
      </figure>
      <section id="paket-icerigi" className="blog-article__section">
        <h2 className="blog-article__heading">Ombre Paket İçeriği</h2>
        <p className="blog-article__paragraph">Boya, açma, cila, fön.</p>
        <p className="blog-article__paragraph">Olaplex ek ücret.</p>
        <p className="blog-article__paragraph">Randevuda netleştirin.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Ombre Paketi sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Ombre Paketi kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Ombre fiyatında saç cila dahil mi mutlaka sorun.</p>
        <p className="blog-article__paragraph">Koyu saçta ombre fiyatı açılma süresiyle artar.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="karsilastirma" className="blog-article__section">
        <h2 className="blog-article__heading">Ombre Fiyat Karşılaştırma İpuçları</h2>
        <p className="blog-article__paragraph">Paket içeriğini sorun.</p>
        <p className="blog-article__paragraph">Gizli ek ücretlere dikkat.</p>
        <p className="blog-article__paragraph">WhatsApp ön görüşme yapın.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Ombre Karşılaştırma sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Ombre Karşılaştırma kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={ombreFiyatFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Ombre Fiyat Teklifi</h2>
        <p className="blog-article__cta-text">Ombre fiyat teklifi için Başbağlar Tekin Civaş Bulvarı'ndaki Anka Sanat'a ulaşın.</p>
        <p className="blog-article__cta-text">Karamel, honey blonde, küllü sarı ombre — paket detayını birlikte netleştirelim.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
