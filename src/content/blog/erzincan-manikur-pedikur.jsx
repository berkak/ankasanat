import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const manPedFaqs = [
  { question: "Manikür pedikür nedir?", answer: "El ve ayak tırnak bakımı, et kesimi, masaj ve oje uygulamasıdır." },
  { question: "Ne sıklıkla?", answer: "Genelde iki-dört haftada bir." },
  { question: "Oje seçenekleri?", answer: "Klasik oje ve kalıcı oje seçenekleri." },
  { question: "Hijyen?", answer: "Steril alet ve tek kullanımlık malzeme." },
  { question: "Süre?", answer: "Manikür otuz-kırk five; pedikür kırk-altmış dakika." },
  { question: "Birlikte paket?", answer: "Manikür pedikür kombine paket sunulabilir." },
  { question: "WhatsApp?", answer: "Randevu için yazın." },
  { question: "Mevsimsel bakım?", answer: "Yaz aylarında pedikür talebi artar." },
  { question: "Fiyat?", answer: "Paket içeriğine göre." },
  { question: "Anka Sanat?", answer: "Profesyonel el ayak bakımı." },
]

export const manPedToc = [
  { id: "hizmet", label: "Hizmetler" },
  { id: "surec", label: "Süreç" },
  { id: "oje", label: "Oje Seçenekleri" },
  { id: "bakim", label: "Ev Bakımı" },
  { id: "randevu", label: "Randevu" },
  { id: "sss", label: "SSS" },
]

export default function ManPedArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Erzincan manikür pedikür el ve ayak bakımının vazgeçilmez kuaför hizmetidir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel kuaför hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde erzincan manikür pedikür konusunu detaylı ele alıyor; hizmetlerimiz, randevu süreci ve ipuçlarını paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan manikür pedikür el ve ayak bakımı, oje uygulaması ve tırnak sağlığı hizmetleri sunar.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {manPedToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="hizmet" className="blog-article__section">
        <h2 className="blog-article__heading">Erzincan Manikür Pedikür Hizmetleri</h2>
        <p className="blog-article__paragraph">El bakımı manikür.</p>
        <p className="blog-article__paragraph">Ayak bakımı pedikür.</p>
        <p className="blog-article__paragraph">Oje uygulama.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Manikür Pedikür sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Manikür Pedikür kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-manikur-pedikur/01.png" alt="Erzincan manikür pedikür" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Manikür pedikür</figcaption>
      </figure>
      <section id="surec" className="blog-article__section">
        <h2 className="blog-article__heading">Uygulama Süreci</h2>
        <p className="blog-article__paragraph">Tırnak şekillendirme.</p>
        <p className="blog-article__paragraph">Et bakımı.</p>
        <p className="blog-article__paragraph">Masaj oje.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Man Ped Süreç sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Man Ped Süreç kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-manikur-pedikur/02.png" alt="Erzincan manikür" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Manikür</figcaption>
      </figure>
      <section id="oje" className="blog-article__section">
        <h2 className="blog-article__heading">Oje ve Renk Seçenekleri</h2>
        <p className="blog-article__paragraph">Klasik oje.</p>
        <p className="blog-article__paragraph">Kalıcı oje.</p>
        <p className="blog-article__paragraph">Mevsim renkleri.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Oje sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Oje kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-manikur-pedikur/03.png" alt="Erzincan pedikür" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Pedikür</figcaption>
      </figure>
      <section id="bakim" className="blog-article__section">
        <h2 className="blog-article__heading">Ev Bakım İpuçları</h2>
        <p className="blog-article__paragraph">Nemlendirici.</p>
        <p className="blog-article__paragraph">Tırnak yağı.</p>
        <p className="blog-article__paragraph">Düzenli bakım.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Ev Bakım sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Ev Bakım kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Manikür pedikür kombine paket pratik bir tercihtir.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="randevu" className="blog-article__section">
        <h2 className="blog-article__heading">Randevu Planlaması</h2>
        <p className="blog-article__paragraph">Kombine paket.</p>
        <p className="blog-article__paragraph">WhatsApp iletişim.</p>
        <p className="blog-article__paragraph">Erken rezervasyon.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Randevu sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Randevu kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={manPedFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Manikür Pedikür Randevunuz</h2>
        <p className="blog-article__cta-text">El ve ayak bakımınızı Anka Sanat'ta planlayalım.</p>
        <p className="blog-article__cta-text">Manikür, pedikür ve oje hizmetleri.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
