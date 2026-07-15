import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const dipBoyaZamanFaqs = [
  { question: "Dip boya ne sıklıkla yapılır?", answer: "Genelde dört ila altı haftada bir. Saç büyüme hızına göre değişir." },
  { question: "Gri çıkışı ne zaman dip boya gerektirir?", answer: "Kök bölgesinde beyaz teller belirginleştiğinde dip boya zamanı gelmiştir." },
  { question: "Açık uçlu saçta dip boya yeterli mi?", answer: "Koyu kök açık uç farkında dip açma boyama gerekebilir; sadece dip boya yetmeyebilir." },
  { question: "Dip boya erken yapılırsa ne olur?", answer: "Boya hattı belirginleşebilir; colorist doğru aralığı belirler." },
  { question: "Dip boya geç yapılırsa?", answer: "Kök ayrımı belirginleşir; tam boya ihtiyacı artabilir." },
  { question: "Hamilelikte dip boya?", answer: "Doktor görüşü alınması önerilir; birçok kuaför ventilasyonlu ortamda dikkatli uygular." },
  { question: "Dip boya sonrası bakım?", answer: "Renk koruyucu şampuan ve nem maskesi önerilir." },
  { question: "Erzincan'da dip boya randevusu?", answer: "WhatsApp ile kök fotoğrafı göndererek ön bilgi alabilirsiniz." },
  { question: "Dip boya mı tam boya mı?", answer: "Sadece kök bölgesi için dip boya; tam yenileme için tam boya." },
  { question: "Anka Sanat dip boya?", answer: "Şeffaf fiyat, renk eşleştirme ve profesyonel markalar." },
]

export const dipBoyaZamanToc = [
  { id: "ne-zaman", label: "Ne Zaman Yapılır?" },
  { id: "belirtiler", label: "Randevu Belirtileri" },
  { id: "dip-vs-acma", label: "Dip Boya vs Dip Açma" },
  { id: "gri-kapatma", label: "Gri Kapatma Zamanlaması" },
  { id: "bakim-araligi", label: "Bakım Aralığı" },
  { id: "sss", label: "SSS" },
]

export default function DipBoyaZamanArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Dip boya ne zaman yaptırılmalı sorusu düzenli boyalı saçların en sık sorduğu konudur.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Erzincan Merkez Başbağlar'da dip boya, dip açma ve tam boya hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde dip boya zamanlaması, gri çıkışı, açık uçlu saçlarda dip açma ihtiyacı ve bakım aralıklarını anlatıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Dip boya genelde saç büyümesine göre dört ila altı haftada bir yapılır. Gri çıkışı, kök ayrımı ve renk farkı belirginleştiğinde randevu zamanı gelmiştir. Anka Sanat Erzincan'da dip boya ve dip açma hizmeti sunar.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {dipBoyaZamanToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="ne-zaman" className="blog-article__section">
        <h2 className="blog-article__heading">Dip Boya Ne Zaman Yapılır?</h2>
        <p className="blog-article__paragraph">Dört ila altı haftada bir.</p>
        <p className="blog-article__paragraph">Saç büyüme hızına bağlı.</p>
        <p className="blog-article__paragraph">Gri çıkışı aralığı kısaltır.</p>
        <p className="blog-article__paragraph">Erken randevu kök ayrımını önler.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Dip Boya Zamanlaması sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Dip Boya Zamanlaması kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-dip-boya-ne-zaman-yapilir/01.png" alt="Erzincan dip boya kök uygulaması" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Dip boya kök uygulaması</figcaption>
      </figure>
      <section id="belirtiler" className="blog-article__section">
        <h2 className="blog-article__heading">Dip Boya Randevusu Belirtileri</h2>
        <p className="blog-article__paragraph">Kök rengi belirginleşti.</p>
        <p className="blog-article__paragraph">Gri teller görünür.</p>
        <p className="blog-article__paragraph">Renk farkı oluştu.</p>
        <p className="blog-article__paragraph">Ayna testi: kafanızı hareket ettirin.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Dip Boya Belirtileri sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Dip Boya Belirtileri kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-dip-boya-ne-zaman-yapilir/02.png" alt="Erzincan dip boya gri kapatma" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Gri kapatma dip boya</figcaption>
      </figure>
      <section id="dip-vs-acma" className="blog-article__section">
        <h2 className="blog-article__heading">Dip Boya mı Dip Açma mı?</h2>
        <h3 className="blog-article__subheading">Dip Boya</h3>
        <p className="blog-article__paragraph">Kök rengi mevcut uçla uyumlu.</p>
        <h3 className="blog-article__subheading">Dip Açma</h3>
        <p className="blog-article__paragraph">Koyu kök açık uç farkı var.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Dip Boya vs Dip Açma sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Dip Boya vs Dip Açma kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-dip-boya-ne-zaman-yapilir/03.png" alt="Erzincan dip boya renk eşleştirme" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Renk eşleştirme</figcaption>
      </figure>
      <section id="gri-kapatma" className="blog-article__section">
        <h2 className="blog-article__heading">Gri Kapatma Zamanlaması</h2>
        <p className="blog-article__paragraph">Gri oranı yüksekse aralık kısalır.</p>
        <p className="blog-article__paragraph">Koyu tonlarda dört hafta.</p>
        <p className="blog-article__paragraph">Profesyonel renk eşleştirme şart.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Gri Kapatma sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Gri Kapatma kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Gri çıkışı hızlı olan saçlarda dip boya aralığı üç-dört haftaya inebilir.</p>
        <p className="blog-article__paragraph">Açık uçlu saçta dip boya yerine dip açma gerekebilir.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="bakim-araligi" className="blog-article__section">
        <h2 className="blog-article__heading">Dip Boya Bakım Aralığı</h2>
        <p className="blog-article__paragraph">Takvim oluşturun.</p>
        <p className="blog-article__paragraph">WhatsApp hatırlatması isteyin.</p>
        <p className="blog-article__paragraph">Renk koruyucu bakım kullanın.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Dip Boya Bakımı sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Dip Boya Bakımı kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={dipBoyaZamanFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Dip Boya Randevunuz</h2>
        <p className="blog-article__cta-text">Dip boya randevunuzu Başbağlar Tekin Civaş Bulvarı'ndaki Anka Sanat'ta planlayın.</p>
        <p className="blog-article__cta-text">Gri kapatma, kök boyama ve açık uç eşleştirme hizmetleri.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
