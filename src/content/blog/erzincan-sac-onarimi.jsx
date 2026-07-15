import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const sacOnarimFaqs = [
  { question: "Saç onarımı nedir?", answer: "Yıpranmış saç tellerini güçlendiren, protein ve nem destekleyen profesyonel bakım uygulamalarıdır." },
  { question: "Kimler saç onarımı yaptırmalı?", answer: "Kırılgan, mat, elektriklenen, boya ve açma sonrası yıpranan saçlar onarım tedavisine ihtiyaç duyar." },
  { question: "Olaplex saç onarımında ne işe yarar?", answer: "Saç bağlarını onarır; açma ve boyama sırasında ve sonrasında hasarı azaltır." },
  { question: "Saç onarımı kaç seans sürer?", answer: "Hasar derecesine göre bir ila üç seans planlanabilir; colorist değerlendirmesi belirler." },
  { question: "Onarım sonrası boyama yapılır mı?", answer: "Önce onarım, sonra renk işlemi planlanması saç sağlığı için idealdir." },
  { question: "Ev bakımı yeterli mi?", answer: "Salon onarımı ev bakımıyla desteklenmelidir; tek başına ev ürünü yeterli olmaz." },
  { question: "Keratin onarım mı?", answer: "Keratin düzleştirme ve parlaklık sağlar; protein onarım farklı ihtiyaçlara yöneliktir." },
  { question: "Erzincan iklimi etkisi?", answer: "Kuru hava saçı yıpratır; onarım sonrası nem rutini şarttır." },
  { question: "WhatsApp danışma?", answer: "Saç fotoğrafı göndererek onarım planı hakkında ön bilgi alabilirsiniz." },
  { question: "Anka Sanat saç onarımı?", answer: "Saç analizi, Olaplex ve profesyonel onarım markaları ile kişiye özel plan." },
]

export const sacOnarimToc = [
  { id: "nedir", label: "Saç Onarımı Nedir?" },
  { id: "belirtiler", label: "Onarım Belirtileri" },
  { id: "yontemler", label: "Onarım Yöntemleri" },
  { id: "olaplex", label: "Olaplex Onarım" },
  { id: "bakim", label: "Sonrası Bakım" },
  { id: "sss", label: "SSS" },
]

export default function SacOnarimArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Erzincan saç onarımı boyama, açma ve ısı işlemleri sonrası en çok ihtiyaç duyulan salon hizmetlerinden biridir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel saç bakım ve onarım hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde erzincan saç onarımı konusunu detaylı ele alıyor; salon deneyimimizden pratik ipuçları paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan'da saç onarımı yıpranmış, boyalı ve açılmış saçları güçlendirir. Olaplex, protein bakımı ve keratin onarım paketleri ile saç telleri yeniden yapılandırılır.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {sacOnarimToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="nedir" className="blog-article__section">
        <h2 className="blog-article__heading">Erzincan Saç Onarımı Nedir?</h2>
        <p className="blog-article__paragraph">Yıpranmış telleri güçlendirir.</p>
        <p className="blog-article__paragraph">Protein ve nem desteği.</p>
        <p className="blog-article__paragraph">Salon ve ev bakımı birlikte.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Saç Onarımı sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Saç Onarımı kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-sac-onarimi/01.png" alt="Erzincan saç onarımı" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Onarım</figcaption>
      </figure>
      <section id="belirtiler" className="blog-article__section">
        <h2 className="blog-article__heading">Saç Onarımı Ne Zaman Gerekir?</h2>
        <p className="blog-article__paragraph">Kırılma ve matlık.</p>
        <p className="blog-article__paragraph">Elektriklenme.</p>
        <p className="blog-article__paragraph">Boya-açma sonrası yıpranma.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Onarım Belirtileri sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Onarım Belirtileri kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-sac-onarimi/02.png" alt="Erzincan Olaplex onarım" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Olaplex</figcaption>
      </figure>
      <section id="yontemler" className="blog-article__section">
        <h2 className="blog-article__heading">Saç Onarım Yöntemleri</h2>
        <p className="blog-article__paragraph">Protein bakım.</p>
        <p className="blog-article__paragraph">Olaplex tedavisi.</p>
        <p className="blog-article__paragraph">Keratin onarım maskesi.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Onarım Yöntemleri sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Onarım Yöntemleri kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-sac-onarimi/03.png" alt="Erzincan saç bakım maskesi" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Maske</figcaption>
      </figure>
      <section id="olaplex" className="blog-article__section">
        <h2 className="blog-article__heading">Olaplex ile Saç Onarımı</h2>
        <p className="blog-article__paragraph">Bağ onarımı.</p>
        <p className="blog-article__paragraph">Açma sırasında koruma.</p>
        <p className="blog-article__paragraph">Seanslı uygulama planı.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Olaplex sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Olaplex kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Boya ve açma öncesi onarım saç sağlığını korur.</p>
        <p className="blog-article__paragraph">Olaplex profesyonel saç onarımının en etkili yöntemlerinden biridir.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="bakim" className="blog-article__section">
        <h2 className="blog-article__heading">Onarım Sonrası Bakım</h2>
        <p className="blog-article__paragraph">Sülfatsız şampuan.</p>
        <p className="blog-article__paragraph">Haftalık maske.</p>
        <p className="blog-article__paragraph">Isı koruma.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Onarım Bakım sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Onarım Bakım kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={sacOnarimFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Saç Onarımı Randevunuz</h2>
        <p className="blog-article__cta-text">Yıpranmış saçlarınız için Anka Sanat'ta onarım planı oluşturalım.</p>
        <p className="blog-article__cta-text">Olaplex, Kerastase ve L'Oréal onarım tedavileri.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
