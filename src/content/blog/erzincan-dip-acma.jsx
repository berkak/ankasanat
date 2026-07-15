import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const dipAcmaKokFaqs = [
  { question: "Dip açma nedir?", answer: "Saç kök bölgesinin kontrollü aydınlatılmasıdır; koyu kök-açık uç farkını giderir." },
  { question: "Dip açma vs dip boya?", answer: "Dip boya renk verir; dip açma önce aydınlatma sonra ton eşleştirme gerektirir." },
  { question: "Ne sıklıkla yapılır?", answer: "Genelde altı-on haftada bir, saç büyümesine göre." },
  { question: "Kimler yaptırmalı?", answer: "Koyu kök çıkışı olan sarı, platin ve balyajlı saçlar." },
  { question: "Olaplex gerekli mi?", answer: "Hasarı azaltmak için önerilir." },
  { question: "Ev açıcı riski?", answer: "Yüksek; profesyonel uygulama şart." },
  { question: "Süre ne kadar?", answer: "Genelde bir-iki saat." },
  { question: "WhatsApp danışma?", answer: "Kök fotoğrafı gönderin." },
  { question: "Erzincan iklimi?", answer: "Bakım rutini önemli." },
  { question: "Anka Sanat dip açma?", answer: "Colorist ekibi ile renk eşleştirme." },
]

export const dipAcmaKokToc = [
  { id: "nedir", label: "Dip Açma Nedir?" },
  { id: "fark", label: "Dip Boya Farkı" },
  { id: "surec", label: "Süreç" },
  { id: "bakim", label: "Bakım" },
  { id: "kimler", label: "Kimler İçin?" },
  { id: "sss", label: "SSS" },
]

export default function DipAcmaKokArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Erzincan dip açma sarı, platin ve balyajlı saçlarda en sık uygulanan kök aydınlatma işlemidir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel saç boyama hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde erzincan dip açma konusunu detaylı ele alıyor; uygulama, bakım ve seçim ipuçlarını paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan dip açma kök bölgesinde kontrollü aydınlatma yaparak koyu kök ile açık uç arasındaki farkı giderir.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {dipAcmaKokToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="nedir" className="blog-article__section">
        <h2 className="blog-article__heading">Erzincan Dip Açma Nedir?</h2>
        <p className="blog-article__paragraph">Kök aydınlatma işlemi.</p>
        <p className="blog-article__paragraph">Renk eşleştirme.</p>
        <p className="blog-article__paragraph">Profesyonel uygulama.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Dip Açma sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Dip Açma kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-dip-acma/01.png" alt="Erzincan dip açma" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Dip açma</figcaption>
      </figure>
      <section id="fark" className="blog-article__section">
        <h2 className="blog-article__heading">Dip Açma vs Dip Boya</h2>
        <p className="blog-article__paragraph">Aydınlatma gerekir.</p>
        <p className="blog-article__paragraph">Ton eşleştirme.</p>
        <p className="blog-article__paragraph">Colorist deneyimi.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Dip Açma Fark sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Dip Açma Fark kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-dip-acma/02.png" alt="Erzincan kök aydınlatma" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Kök açma</figcaption>
      </figure>
      <section id="surec" className="blog-article__section">
        <h2 className="blog-article__heading">Dip Açma Süreci</h2>
        <p className="blog-article__paragraph">Saç analizi.</p>
        <p className="blog-article__paragraph">Kontrollü açma.</p>
        <p className="blog-article__paragraph">Tonlama ve boyama.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Dip Açma Sürec sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Dip Açma Sürec kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-dip-acma/03.png" alt="Erzincan dip açma sonuç" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Sonuç</figcaption>
      </figure>
      <section id="bakim" className="blog-article__section">
        <h2 className="blog-article__heading">Dip Açma Sonrası Bakım</h2>
        <p className="blog-article__paragraph">Sülfatsız şampuan.</p>
        <p className="blog-article__paragraph">Mor tonlama.</p>
        <p className="blog-article__paragraph">Nem maskesi.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Dip Açma Bakım sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Dip Açma Bakım kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Dip açma koyu kök açık uç farkını profesyonelce giderir.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="kimler" className="blog-article__section">
        <h2 className="blog-article__heading">Kimler Dip Açma Yaptırmalı?</h2>
        <p className="blog-article__paragraph">Sarı platin saçlar.</p>
        <p className="blog-article__paragraph">Balyajlı saçlar.</p>
        <p className="blog-article__paragraph">Koyu kök farkı.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Dip Açma Kimler sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Dip Açma Kimler kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={dipAcmaKokFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Dip Açma Randevunuz</h2>
        <p className="blog-article__cta-text">Dip açma için Anka Sanat'ta danışalım.</p>
        <p className="blog-article__cta-text">Olaplex destekli profesyonel dip açma.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
