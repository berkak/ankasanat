import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const sariSacFaqs = [
  { question: "Sarı saç nasıl bakılır?", answer: "Sülfatsız şampuan, mor tonlama, nem maskesi ve ısı koruma temel adımlardır." },
  { question: "Mor şampuan ne sıklıkla?", answer: "Haftada bir veya iki; aşırı kullanım morleşme yapabilir." },
  { question: "Sarılaşma neden olur?", answer: "Mineral, güneş, klor ve yanlış bakım sarılaşmayı hızlandırır." },
  { question: "Saç cila ne işe yarar?", answer: "Turuncu-sarı tonları nötralize eder, parlaklık katar." },
  { question: "Deniz havuz bakımı?", answer: "Yüzmeden önce ıslatın, sonrası durulayın ve maske uygulayın." },
  { question: "Erzincan iklimi?", answer: "Güneş ve kuru hava UV koruma ve nem gerektirir." },
  { question: "Ev ürün önerisi?", answer: "Kerastase Blond Absolu ve L'Oréal Serie Expert önerilir." },
  { question: "Fön kuralları?", answer: "Isı koruyucu olmadan fön yapmayın." },
  { question: "Yıkama sıklığı?", answer: "Haftada iki-üç kez yeterli." },
  { question: "Anka Sanat?", answer: "Sarı saç bakım paketi ve saç cila hizmeti." },
]

export const sariSacToc = [
  { id: "rutin", label: "Bakım Rutini" },
  { id: "mor", label: "Mor Tonlama" },
  { id: "nem", label: "Nem Bakımı" },
  { id: "cila", label: "Saç Cila" },
  { id: "iklim", label: "Erzincan İklimi" },
  { id: "sss", label: "SSS" },
]

export default function SariSacArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Sarı saç bakımı nasıl yapılır sorusu açık renkli saçlarda en çok merak edilen konudur.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel hizmet sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde sarı saç bakımı nasıl yapılır? sorusunu detaylı yanıtlıyor; pratik ipuçları ve salon deneyimimizi paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Sarı saç bakımında mor tonlama, sülfatsız şampuan, nem maskesi, saç cila ve ısı koruma kritik adımlardır.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {sariSacToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="rutin" className="blog-article__section">
        <h2 className="blog-article__heading">Sarı Saç Bakım Rutini</h2>
        <p className="blog-article__paragraph">Sülfatsız şampuan.</p>
        <p className="blog-article__paragraph">Mor tonlama.</p>
        <p className="blog-article__paragraph">Haftalık maske.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Sarı Bakım sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Sarı Bakım kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-sari-sac-bakimi/01.png" alt="Erzincan sarı saç bakım" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Sarı bakım</figcaption>
      </figure>
      <section id="mor" className="blog-article__section">
        <h2 className="blog-article__heading">Mor Şampuan Kullanımı</h2>
        <p className="blog-article__paragraph">Haftada 1-2.</p>
        <p className="blog-article__paragraph">Aşırı kullanım riski.</p>
        <p className="blog-article__paragraph">Sarılaşmayı geciktirir.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Mor Tonlama sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Mor Tonlama kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-sari-sac-bakimi/02.png" alt="Erzincan mor şampuan" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Mor şampuan</figcaption>
      </figure>
      <section id="nem" className="blog-article__section">
        <h2 className="blog-article__heading">Nem ve Onarım</h2>
        <p className="blog-article__paragraph">Saç uçlarına maske.</p>
        <p className="blog-article__paragraph">Leave-in nem.</p>
        <p className="blog-article__paragraph">Erzincan ikliminde şart.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Nem Bakımı sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Nem Bakımı kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-sari-sac-bakimi/03.png" alt="Erzincan saç cila" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Saç cila</figcaption>
      </figure>
      <section id="cila" className="blog-article__section">
        <h2 className="blog-article__heading">Saç Cila Bakımı</h2>
        <p className="blog-article__paragraph">Salonda düzenli cila.</p>
        <p className="blog-article__paragraph">Turuncu ton nötralize.</p>
        <p className="blog-article__paragraph">Parlaklık katar.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Saç Cila sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Saç Cila kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Mor tonlama sarı saç bakımının vazgeçilmez adımıdır.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="iklim" className="blog-article__section">
        <h2 className="blog-article__heading">Erzincan İkliminde Sarı Saç</h2>
        <p className="blog-article__paragraph">UV koruma.</p>
        <p className="blog-article__paragraph">Kuru hava nem.</p>
        <p className="blog-article__paragraph">Güneş şapkası.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Erzincan Sarı Saç sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Erzincan Sarı Saç kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={sariSacFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Sarı Saç Bakım Randevunuz</h2>
        <p className="blog-article__cta-text">Sarı saç bakımı için Anka Sanat'a ulaşın.</p>
        <p className="blog-article__cta-text">Saç cila, tonlama ve bakım ürünleri.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
