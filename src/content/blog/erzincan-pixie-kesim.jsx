import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const pixieFaqs = [
  { question: "Pixie kesim nedir?", answer: "Kulak hizası veya daha kısa, katmanlı ve modern kısa saç kesimidir." },
  { question: "Pixie kimlere yakışır?", answer: "Oval, kalp ve elmacık kemikli yüz hatlarına genelde çok yakışır." },
  { question: "Pixie bakımı zor mu?", answer: "Günlük şekillendirme kolay; dört-altı haftada bir kesim gerekir." },
  { question: "İnce saça pixie?", answer: "Hacim katar; doğru katman tekniği kritik." },
  { question: "Kalın saça pixie?", answer: "İnceltme ve texturize kesim ile yönetilebilir." },
  { question: "Pixie büyütür mü?", answer: "Doğru model seçimiyle yüz oranları dengelenir." },
  { question: "Perçemli pixie?", answer: "Curtain bangs veya yan perçem pixie ile popüler kombin." },
  { question: "WhatsApp danışma?", answer: "Yüz fotoğrafı göndererek model önerisi alabilirsiniz." },
  { question: "Pixie kesim süresi?", answer: "Genelde otuz-altmış dakika." },
  { question: "Anka Sanat pixie?", answer: "Yüz analizi ile kişiye özel pixie kesim." },
]

export const pixieToc = [
  { id: "nedir", label: "Pixie Nedir?" },
  { id: "yuz", label: "Yüz Şekli" },
  { id: "modeller", label: "Modeller" },
  { id: "bakim", label: "Bakım" },
  { id: "secim", label: "Seçim İpuçları" },
  { id: "sss", label: "SSS" },
]

export default function PixieKesimArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Erzincan pixie kesim cesur ve modern görünüm isteyen kadınların sık tercih ettiği kısa saç modelidir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel saç kesimi hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde erzincan pixie kesim konusunu detaylı ele alıyor; model seçimi, bakım ve yüz şekli ipuçlarını paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan pixie kesim kısa, modern ve iddialı bir saç modelidir; yüz hatlarını vurgular, bakımı kolaydır ve doğru kesimle her yaşta şık durur.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {pixieToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="nedir" className="blog-article__section">
        <h2 className="blog-article__heading">Erzincan Pixie Kesim Nedir?</h2>
        <p className="blog-article__paragraph">Kısa modern model.</p>
        <p className="blog-article__paragraph">Katmanlı teknik.</p>
        <p className="blog-article__paragraph">Cesur ve şık görünüm.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Pixie Kesim sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Pixie Kesim kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-pixie-kesim/01.png" alt="Erzincan pixie kesim" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Pixie kesim</figcaption>
      </figure>
      <section id="yuz" className="blog-article__section">
        <h2 className="blog-article__heading">Yüz Şekline Göre Pixie</h2>
        <p className="blog-article__paragraph">Oval yüz ideal.</p>
        <p className="blog-article__paragraph">Kalp yüz perçemli pixie.</p>
        <p className="blog-article__paragraph">Yuvarlak yüz hacim dengesi.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Yüz Şekli Pixie sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Yüz Şekli Pixie kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-pixie-kesim/02.png" alt="Erzincan kısa saç pixie" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Kısa pixie</figcaption>
      </figure>
      <section id="modeller" className="blog-article__section">
        <h2 className="blog-article__heading">Popüler Pixie Modelleri</h2>
        <p className="blog-article__paragraph">Klasik pixie.</p>
        <p className="blog-article__paragraph">Textured pixie.</p>
        <p className="blog-article__paragraph">Perçemli pixie.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Pixie Modeller sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Pixie Modeller kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-pixie-kesim/03.png" alt="Erzincan perçemli pixie" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Perçemli pixie</figcaption>
      </figure>
      <section id="bakim" className="blog-article__section">
        <h2 className="blog-article__heading">Pixie Bakım Rutini</h2>
        <p className="blog-article__paragraph">Dört-altı hafta kesim.</p>
        <p className="blog-article__paragraph">Hafif wax veya krem.</p>
        <p className="blog-article__paragraph">Isı koruma.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Pixie Bakım sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Pixie Bakım kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Pixie kesim doğru katman tekniğiyle ince saça hacim katar.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="secim" className="blog-article__section">
        <h2 className="blog-article__heading">Pixie Seçim İpuçları</h2>
        <p className="blog-article__paragraph">Referans fotoğraf getirin.</p>
        <p className="blog-article__paragraph">Yaşam tarzınızı paylaşın.</p>
        <p className="blog-article__paragraph">Prova kesim danışması.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Pixie Seçim sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Pixie Seçim kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={pixieFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Pixie Kesim Randevunuz</h2>
        <p className="blog-article__cta-text">Pixie kesim için Anka Sanat'ta danışalım.</p>
        <p className="blog-article__cta-text">Yüz şekline göre kişiye özel pixie modeller.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
