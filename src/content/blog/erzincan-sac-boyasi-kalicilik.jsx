import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const boyaKalicilikFaqs = [
  { question: "Saç boyası kaç hafta kalır?", answer: "Genelde dört-altı hafta; dip boya ihtiyacı bu sürede başlar." },
  { question: "Kalıcılığı artıran faktörler?", answer: "Sülfatsız şampuan, az yıkama, renk koruyucu bakım, ısı koruma." },
  { question: "Açık renkler daha mı çabuk solar?", answer: "Evet, sarı ve platin tonlar daha hızlı solabilir." },
  { question: "Gri kapatma kalıcılığı?", answer: "Koyu tonlarda daha uzun; gri oranı yüksekse dip boya erken gerekir." },
  { question: "Deniz havuz etkisi?", answer: "Klor ve tuz rengi hızla soldurur." },
  { question: "Ev boyası vs salon?", answer: "Salon boyası daha kalıcı ve eşit sonuç verir." },
  { question: "Mor şampuan etkisi?", answer: "Sarılaşmayı geciktirir ama boyayı tamamen korumaz." },
  { question: "Erzincan iklimi?", answer: "Güneş ve kuru hava solmayı hızlandırabilir." },
  { question: "Saç cila faydası?", answer: "Turuncu-sarı tonları nötralize eder, canlılık katar." },
  { question: "Anka Sanat?", answer: "Renk koruma bakım önerisi ile boya hizmeti." },
]

export const boyaKalicilikToc = [
  { id: "sure", label: "Ortalama Süre" },
  { id: "faktor", label: "Etkileyen Faktörler" },
  { id: "ton", label: "Tona Göre" },
  { id: "bakim", label: "Bakım İpuçları" },
  { id: "hatalar", label: "Sık Hatalar" },
  { id: "sss", label: "SSS" },
]

export default function BoyaKalicilikArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Saç boyası ne kadar kalıcı sorusu boya yaptırmadan önce en çok merak edilen konulardan biridir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel hizmet sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde saç boyası ne kadar kalıcı? sorusunu detaylı yanıtlıyor; pratik ipuçları ve salon deneyimimizi paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Saç boyası kalıcılığı saç tipi, renk tonu, şampuan seçimi ve güneşe maruz kalma ile değişir. Tam boya genelde dört-altı hafta canlı kalır.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {boyaKalicilikToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="sure" className="blog-article__section">
        <h2 className="blog-article__heading">Saç Boyası Kalıcılık Süresi</h2>
        <p className="blog-article__paragraph">Dört-altı hafta ortalama.</p>
        <p className="blog-article__paragraph">Dip boya ihtiyacı belirginleşir.</p>
        <p className="blog-article__paragraph">Bakım süreyi uzatır.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Boya Kalıcılık sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Boya Kalıcılık kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-sac-boyasi-kalicilik/01.png" alt="Erzincan saç boyası kalıcılık" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Boya</figcaption>
      </figure>
      <section id="faktor" className="blog-article__section">
        <h2 className="blog-article__heading">Kalıcılığı Etkileyen Faktörler</h2>
        <p className="blog-article__paragraph">Yıkama sıklığı.</p>
        <p className="blog-article__paragraph">Güneş ve ısı.</p>
        <p className="blog-article__paragraph">Şampuan seçimi.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Faktörler sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Faktörler kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-sac-boyasi-kalicilik/02.png" alt="Erzincan renk koruma" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Koruma</figcaption>
      </figure>
      <section id="ton" className="blog-article__section">
        <h2 className="blog-article__heading">Tona Göre Kalıcılık</h2>
        <p className="blog-article__paragraph">Açık tonlar daha hızlı solar.</p>
        <p className="blog-article__paragraph">Koyu tonlar daha dayanıklı.</p>
        <p className="blog-article__paragraph">Gri kapatma özel bakım ister.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Ton Kalıcılık sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Ton Kalıcılık kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-sac-boyasi-kalicilik/03.png" alt="Erzincan dip boya" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Dip boya</figcaption>
      </figure>
      <section id="bakim" className="blog-article__section">
        <h2 className="blog-article__heading">Kalıcılık İçin Bakım</h2>
        <p className="blog-article__paragraph">Sülfatsız şampuan.</p>
        <p className="blog-article__paragraph">Haftalık maske.</p>
        <p className="blog-article__paragraph">Saç cila randevusu.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Bakım sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Bakım kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Sülfatsız şampuan boya kalıcılığını belirgin uzatır.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="hatalar" className="blog-article__section">
        <h2 className="blog-article__heading">Kalıcılığı Kısaltan Hatalar</h2>
        <p className="blog-article__paragraph">Sık yıkama.</p>
        <p className="blog-article__paragraph">Sülfatlı şampuan.</p>
        <p className="blog-article__paragraph">Isı korumasız fön.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Hatalar sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Hatalar kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={boyaKalicilikFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Saç Boyama Randevunuz</h2>
        <p className="blog-article__cta-text">Boya kalıcılığı için Anka Sanat'ta danışalım.</p>
        <p className="blog-article__cta-text">Tam boya, dip boya ve renk koruma bakımı.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
