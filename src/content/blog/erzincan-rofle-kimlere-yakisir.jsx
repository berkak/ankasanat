import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const rofleYakisirFaqs = [
  { question: "Röfle kimlere yakışır?", answer: "Orta-açık ten, doğal alt tonlu ciltler ve hacim isteyen saç yapılarına genelde yakışır. Yüz çevresi aydınlatması yüz hatlarını vurgular." },
  { question: "Koyu ten rengine röfle yakışır mı?", answer: "Evet. Karamel, bal ve bakır tonları koyu tenle uyumlu olabilir; soğuk platin tonlardan kaçınılmalı." },
  { question: "Röfle ince saça yakışır mı?", answer: "Babylights ve hafif röfle ince saça hacim katar; aşırı açılma riski stylist tarafından kontrol edilir." },
  { question: "Yaşlılara röfle yakışır mı?", answer: "Yumuşak balyaj ve sombre doğal görünüm sağlar; sert kontrast yerine yumuşak geçiş tercih edilir." },
  { question: "Röfle kimlere uygun değil?", answer: "Aşırı yıpranmış saç, aktif saç dökülmesi ve bakım rutinine uyamayanlar için önce değerlendirme gerekir." },
  { question: "Yüz şekline göre röfle?", answer: "Money piece oval ve kalp yüze yakışır; yüz çevresi aydınlatması yüzü aydınlatır." },
  { question: "Göz rengine göre röfle tonu?", answer: "Kahverengi gözlere bal tonları, mavi-gri gözlere küllü sarı tonlar uyumlu olabilir." },
  { question: "Erzincan'da röfle danışması?", answer: "WhatsApp ile fotoğraf göndererek ön değerlendirme yapabilirsiniz." },
  { question: "Röfle vs ombre yakışıklık?", answer: "Röfle yüz çevresi odaklı; ombre uç odaklı. Yüz hatlarına göre seçim yapılır." },
  { question: "Anka Sanat röfle?", answer: "Renk analizi, ten uyumu ve profesyonel colorist ekibi." },
]

export const rofleYakisirToc = [
  { id: "kimlere-yakisir", label: "Kimlere Yakışır?" },
  { id: "ten-rengine-gore", label: "Ten Rengine Göre" },
  { id: "yuz-sekline-gore", label: "Yüz Şekline Göre" },
  { id: "sac-tipine-gore", label: "Saç Tipine Göre" },
  { id: "kimlere-degil", label: "Kimlere Uygun Değil?" },
  { id: "sss", label: "SSS" },
]

export default function RofleYakisirArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Röfle yaptırmadan önce 'bana yakışır mı?' sorusu en çok sorulanlardan biridir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Erzincan'da röfle, balyaj ve saç aydınlatma hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde röfle kimlere yakışır, ten rengine göre ton seçimi, yüz şekli etkisi ve kimlere uygun olmadığını anlatıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Röfle orta ila açık ten tonlarına, doğal veya hafif altın alt tonlu ciltlere ve hacim isteyen saç yapılarına genelde çok yakışır. Yüz hatlarını vurgular. Anka Sanat Erzincan'da yüz analizi ile kişiye özel röfle planlar.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {rofleYakisirToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="kimlere-yakisir" className="blog-article__section">
        <h2 className="blog-article__heading">Röfle Kimlere Yakışır?</h2>
        <p className="blog-article__paragraph">Orta-açık ten tonları.</p>
        <p className="blog-article__paragraph">Doğal alt tonlu ciltler.</p>
        <p className="blog-article__paragraph">Hacim isteyen saçlar.</p>
        <p className="blog-article__paragraph">Yüz hatlarını vurgulamak isteyenler.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Röfle Yakışıklık sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Röfle Yakışıklık kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-rofle-kimlere-yakisir/01.png" alt="Erzincan röfle kimlere yakışır" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Röfle uygulama sonucu</figcaption>
      </figure>
      <section id="ten-rengine-gore" className="blog-article__section">
        <h2 className="blog-article__heading">Ten Rengine Göre Röfle Tonları</h2>
        <p className="blog-article__paragraph">Soğuk ten: küllü sarı.</p>
        <p className="blog-article__paragraph">Sıcak ten: bal ve karamel.</p>
        <p className="blog-article__paragraph">Buğday ten: honey blonde.</p>
        <p className="blog-article__paragraph">Colorist analizi şart.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Ten Rengi Röfle sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Ten Rengi Röfle kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-rofle-kimlere-yakisir/02.png" alt="Erzincan röfle money piece" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Money piece röfle</figcaption>
      </figure>
      <section id="yuz-sekline-gore" className="blog-article__section">
        <h2 className="blog-article__heading">Yüz Şekline Göre Röfle</h2>
        <p className="blog-article__paragraph">Money piece yüzü aydınlatır.</p>
        <p className="blog-article__paragraph">Oval yüz çoğu tona uyar.</p>
        <p className="blog-article__paragraph">Yuvarlak yüzde yüz çevresi aydınlatma inceltir.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Yüz Şekli Röfle sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Yüz Şekli Röfle kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-rofle-kimlere-yakisir/03.png" alt="Erzincan röfle balyaj" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Balyaj röfle</figcaption>
      </figure>
      <section id="sac-tipine-gore" className="blog-article__section">
        <h2 className="blog-article__heading">Saç Tipine Göre Röfle</h2>
        <p className="blog-article__paragraph">Kalın saç röfleyi iyi taşır.</p>
        <p className="blog-article__paragraph">İnce saçta babylights tercih edilir.</p>
        <p className="blog-article__paragraph">Koyu saçta aşamalı açılma.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Saç Tipi Röfle sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Saç Tipi Röfle kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Ten rengine uygun röfle tonu seçimi sonucu belirler.</p>
        <p className="blog-article__paragraph">Money piece yüz hatlarını vurgulayan popüler röfle tekniğidir.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="kimlere-degil" className="blog-article__section">
        <h2 className="blog-article__heading">Röfle Kimlere Uygun Değil?</h2>
        <p className="blog-article__paragraph">Aşırı yıpranmış saç.</p>
        <p className="blog-article__paragraph">Bakım rutinine uyamayanlar.</p>
        <p className="blog-article__paragraph">Gerçekçi olmayan tek seans beklentisi.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Röfle Uygun Olmayan sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Röfle Uygun Olmayan kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={rofleYakisirFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Röfle Randevunuz</h2>
        <p className="blog-article__cta-text">Röfle randevunuzu Başbağlar Tekin Civaş Bulvarı'ndaki Anka Sanat'ta planlayın.</p>
        <p className="blog-article__cta-text">Babylights, money piece ve balyaj teknikleri.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
