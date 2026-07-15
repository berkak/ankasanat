import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const dugunSacFaqs = [
  { question: "Düğün saçı modelleri neler?", answer: "Topuz, açık dalga, Hollywood, half-up half-down popüler." },
  { question: "Prova ne zaman?", answer: "Düğünden iki-üç hafta önce." },
  { question: "Düğün saçı ne kadar dayanır?", answer: "Profesyonel sabitleme ile gece boyu." },
  { question: "Duvak uyumu?", answer: "Saç modeline göre duvak yerleşimi planlanır." },
  { question: "Erzincan yaz düğünü?", answer: "Nem ve sıcaklık için güçlü sabitleme." },
  { question: "Saç uzunluğu etkisi?", answer: "Uzun saç daha fazla model seçeneği sunar." },
  { question: "WhatsApp danışma?", answer: "Referans fotoğraf gönderin." },
  { question: "Düğün saçı süresi?", answer: "Genelde bir-üç saat." },
  { question: "Misafir saçı da yapılır mı?", answer: "Grup randevuları planlanabilir." },
  { question: "Anka Sanat düğün saçı?", answer: "Prova, sabitleme ve touch-up desteği." },
]

export const dugunSacToc = [
  { id: "modeller", label: "Popüler Modeller" },
  { id: "prova", label: "Prova" },
  { id: "sabitleme", label: "Sabitleme" },
  { id: "mevsim", label: "Mevsim İpuçları" },
  { id: "plan", label: "Randevu Planı" },
  { id: "sss", label: "SSS" },
]

export default function DugunSacArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Erzincan düğün saçı özel gününüzün en çok fotoğraflanan detayıdır.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen gelinlerimize profesyonel saç ve makyaj hizmeti sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde erzincan düğün saçı konusunu detaylı ele alıyor; prova süreci, model seçimi ve düğün günü ipuçlarını paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Erzincan düğün saçı topuz, açık model ve Hollywood dalgası seçenekleriyle prova ve düğün günü profesyonel uygulama sunar.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {dugunSacToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="modeller" className="blog-article__section">
        <h2 className="blog-article__heading">Erzincan Düğün Saçı Modelleri</h2>
        <p className="blog-article__paragraph">Topuz modeller.</p>
        <p className="blog-article__paragraph">Açık dalga.</p>
        <p className="blog-article__paragraph">Half-up.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Düğün Saçı sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Düğün Saçı kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-dugun-saci/01.png" alt="Erzincan düğün saçı" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Düğün saçı</figcaption>
      </figure>
      <section id="prova" className="blog-article__section">
        <h2 className="blog-article__heading">Düğün Saçı Provası</h2>
        <p className="blog-article__paragraph">Model testi.</p>
        <p className="blog-article__paragraph">Duvak denemesi.</p>
        <p className="blog-article__paragraph">Fotoğraf önerisi.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Prova sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Prova kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-dugun-saci/02.png" alt="Erzincan düğün topuz" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Topuz</figcaption>
      </figure>
      <section id="sabitleme" className="blog-article__section">
        <h2 className="blog-article__heading">Düğün Saçı Sabitleme</h2>
        <p className="blog-article__paragraph">Profesyonel sprey.</p>
        <p className="blog-article__paragraph">Pin tekniği.</p>
        <p className="blog-article__paragraph">Gece dayanıklılığı.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Sabitleme sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Sabitleme kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-dugun-saci/03.png" alt="Erzincan Hollywood dalga" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Hollywood</figcaption>
      </figure>
      <section id="mevsim" className="blog-article__section">
        <h2 className="blog-article__heading">Mevsimsel İpuçlar</h2>
        <p className="blog-article__paragraph">Yaz nem kontrolü.</p>
        <p className="blog-article__paragraph">Kış elektriklenme.</p>
        <p className="blog-article__paragraph">Erzincan iklimi.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Mevsim sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Mevsim kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Düğün saçı provası model seçimini kesinleştirir.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="plan" className="blog-article__section">
        <h2 className="blog-article__heading">Randevu Planlaması</h2>
        <p className="blog-article__paragraph">Erken rezervasyon.</p>
        <p className="blog-article__paragraph">Prova takvimi.</p>
        <p className="blog-article__paragraph">WhatsApp iletişim.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Plan sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Plan kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={dugunSacFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Düğün Saçı Randevunuz</h2>
        <p className="blog-article__cta-text">Düğün saçınızı Anka Sanat'ta planlayalım.</p>
        <p className="blog-article__cta-text">Prova ve düğün günü sabitleme garantisi.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
