import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const ombreSaatFaqs = [
  { question: "Erzincan'da ombre ortalama kaç saat sürer?", answer: "Anka Sanat'ta ombre genelde iki ila dört saat sürer. Saç uzunluğu, yoğunluk, açılma seviyesi ve tonlama ihtiyacı süreyi belirler." },
  { question: "Koyu saça ombre daha uzun sürer mi?", answer: "Evet. Koyu saçta açılma süresi uzar; birden fazla açma seansı gerekebilir. Tek seansta platin uç beklentisi süreyi ve seans sayısını artırır." },
  { question: "Ombre randevusuna ne kadar zaman ayırmalıyım?", answer: "En az yarım gün boş bırakmanızı öneriyoruz. Acele randevu geçiş hattını olumsuz etkileyebilir." },
  { question: "Ombre süresini etkileyen faktörler nelerdir?", answer: "Saç uzunluğu, kalınlık, mevcut renk, hedef ton, saç geçmişi, saç cila ve fön paketi süreyi etkiler." },
  { question: "Ombre ile aynı gün kesim yapılır mı?", answer: "Evet, planlamaya göre aynı gün yapılabilir. Kesim öncesi mi sonrası mı saç durumuna göre belirlenir." },
  { question: "WhatsApp ile ombre süresi öğrenilebilir mi?", answer: "Evet. Saç fotoğrafı göndererek tahmini süre bilgisi alabilirsiniz." },
  { question: "Ombre mi balayage mi daha uzun sürer?", answer: "Genelde benzer sürede tamamlanır; uygulama tekniği ve açılma ihtiyacı fark yaratır." },
  { question: "Ombre sonrası fön ne kadar sürer?", answer: "Saç uzunluğuna göre otuz ila altmış dakika ek süre gerekebilir." },
  { question: "Erzincan'da ombre için neden Anka Sanat?", answer: "Deneyimli colorist ekibi, şeffaf süre bilgisi ve Başbağlar'daki merkezi konum." },
  { question: "Ombre iki seansta yapılır mı?", answer: "Çok koyu saçta veya çok açık hedef tonlarda iki seans planlanabilir." },
]

export const ombreSaatToc = [
  { id: "ortalama-sure", label: "Ortalama Süre" },
  { id: "sureyi-etkileyen", label: "Süreyi Etkileyen Faktörler" },
  { id: "asama-asama", label: "Aşama Aşama Süre" },
  { id: "sac-tipine-gore", label: "Saç Tipine Göre Süre" },
  { id: "randevu-ipuclari", label: "Randevu İpuçları" },
  { id: "sss", label: "SSS" },
]

export default function OmbreSaatArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Ombre yaptırmadan önce en çok sorulan sorulardan biri şudur: Bu işlem kaç saat sürer? Cevap tek rakam değildir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü olarak Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize ombre, balayage ve saç boyama hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde ombre süresini etkileyen tüm faktörleri, aşama aşama zaman planını, saç tipine göre süre farklarını ve randevu günü ipuçlarını anlatıyoruz.</p>
        <p className="blog-article__paragraph">Randevu için <a href="tel:+905304703099">0 (530) 470 30 99</a> numaralı telefonu arayabilir veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link> bölümünden ulaşabilirsiniz.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan'da ombre uygulaması saç uzunluğu, açılma seviyesi ve saç geçmişine göre genelde iki ila dört saat sürer. Koyu saçta ve uzun saçta süre uzayabilir. Anka Sanat Kadın Kuaförü Başbağlar Tekin Civaş Bulvarı'nda randevu öncesi tahmini süre paylaşır.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {ombreSaatToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="ortalama-sure" className="blog-article__section">
        <h2 className="blog-article__heading">Ombre Ortalama Kaç Saat Sürer?</h2>
        <p className="blog-article__paragraph">Erzincan'da ombre genelde iki ila dört saat sürer.</p>
        <p className="blog-article__paragraph">Kısa saç ve hafif ton değişiminde süre kısalır.</p>
        <p className="blog-article__paragraph">Uzun kalın saçta süre uzar.</p>
        <p className="blog-article__paragraph">Randevu öncesi tahmini süre paylaşılır.</p>
        <p className="blog-article__paragraph">Acele randevu kaliteyi düşürür.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Ombre Süresi sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Ombre Süresi kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-ombre-kac-saat-surer/01.png" alt="Erzincan ombre uygulama süresi salon" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Ombre uygulama süreci</figcaption>
      </figure>
      <section id="sureyi-etkileyen" className="blog-article__section">
        <h2 className="blog-article__heading">Ombre Süresini Etkileyen Faktörler</h2>
        <p className="blog-article__paragraph">Saç uzunluğu ve yoğunluğu.</p>
        <p className="blog-article__paragraph">Açılma seviyesi ve ton farkı.</p>
        <p className="blog-article__paragraph">Saç geçmişi ve önceki boya.</p>
        <p className="blog-article__paragraph">Saç cila ve tonlama ihtiyacı.</p>
        <p className="blog-article__paragraph">Fön ve bitirme paketi.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Ombre Süre Faktörleri sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Ombre Süre Faktörleri kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-ombre-kac-saat-surer/02.png" alt="Erzincan ombre renk açma aşaması" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Açma aşaması</figcaption>
      </figure>
      <section id="asama-asama" className="blog-article__section">
        <h2 className="blog-article__heading">Aşama Aşama Ombre Süreci</h2>
        <h3 className="blog-article__subheading">Danışma</h3>
        <p className="blog-article__paragraph">15-30 dakika renk analizi.</p>
        <h3 className="blog-article__subheading">Açma</h3>
        <p className="blog-article__paragraph">45-90 dakika saç tipine göre.</p>
        <h3 className="blog-article__subheading">Tonlama ve Fön</h3>
        <p className="blog-article__paragraph">30-60 dakika.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Ombre Aşamaları sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Ombre Aşamaları kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-ombre-kac-saat-surer/03.png" alt="Erzincan ombre fön bitirme" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Fön ve bitirme</figcaption>
      </figure>
      <section id="sac-tipine-gore" className="blog-article__section">
        <h2 className="blog-article__heading">Saç Tipine Göre Süre Farkları</h2>
        <p className="blog-article__paragraph">Koyu kalın saç en uzun süren gruptur.</p>
        <p className="blog-article__paragraph">Daha önce açılmış saçta süre kısalır.</p>
        <p className="blog-article__paragraph">İnce saçta dikkatli uygulama gerekir.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Saç Tipi Süresi sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Saç Tipi Süresi kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Koyu saçta ombre süresi açılma ihtiyacıyla birlikte artar.</p>
        <p className="blog-article__paragraph">Ombre randevusuna geç kalmayın; colorist planı bozulabilir.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="randevu-ipuclari" className="blog-article__section">
        <h2 className="blog-article__heading">Ombre Randevusu İpuçları</h2>
        <p className="blog-article__paragraph">Yarım gün boş bırakın.</p>
        <p className="blog-article__paragraph">Atıştırmalık getirin.</p>
        <p className="blog-article__paragraph">Saç geçmişinizi paylaşın.</p>
        <p className="blog-article__paragraph">WhatsApp ile ön görüşme yapın.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Ombre Randevusu sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Ombre Randevusu kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={ombreSaatFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Ombre Randevunuz</h2>
        <p className="blog-article__cta-text">Başbağlar Tekin Civaş Bulvarı'ndaki Anka Sanat'ta ombre randevunuzu planlayın. Tahmini süre ve paket detayını birlikte netleştirelim.</p>
        <p className="blog-article__cta-text">L'Oréal Professionnel, Wella, Schwarzkopf ve Olaplex ile profesyonel ombre uygulaması.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
