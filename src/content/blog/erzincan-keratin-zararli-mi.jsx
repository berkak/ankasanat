import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const keratinZararFaqs = [
  { question: "Keratin saça zarar verir mi?", answer: "Profesyonel uygulama ve doğru bakımla genelde zarar vermez; saçı düzleştirir ve güçlendirir." },
  { question: "Formaldehit riski var mı?", answer: "Kaliteli salon ürünleri düşük formaldehit veya formaldehit-free formüller kullanır." },
  { question: "Ev keratin kiti güvenli mi?", answer: "Salon uygulamasından daha riskli; yanlış kullanım saçı yıpratabilir." },
  { question: "Boyalı saça keratin?", answer: "Yapılabilir; colorist değerlendirmesi ile planlanır." },
  { question: "Hamileler keratin yaptırabilir mi?", answer: "Doktor görüşü önerilir; ventilasyonlu ortamda dikkatli uygulama yapılır." },
  { question: "Keratin sonrası saç dökülmesi?", answer: "Normal değil; aşırı yıpranmış saçta önce onarım önerilir." },
  { question: "Ne sıklıkla yaptırılmalı?", answer: "Genelde üç-altı ayda bir değerlendirme yapılır." },
  { question: "Erzincan'da güvenli keratin?", answer: "Anka Sanat profesyonel markalar ve saç analizi kullanır." },
  { question: "Keratin mi botoks mu?", answer: "Farklı formüller; saç ihtiyacına göre stylist önerir." },
  { question: "İlk 72 saat neden önemli?", answer: "Keratin oturması için yıkamama kuralı kalıcılığı belirler." },
]

export const keratinZararToc = [
  { id: "guvenlik", label: "Güvenlik" },
  { id: "formaldehit", label: "Formaldehit" },
  { id: "ev-vs-salon", label: "Ev vs Salon" },
  { id: "kimler", label: "Kimler Yaptırmalı?" },
  { id: "bakim", label: "Doğru Bakım" },
  { id: "sss", label: "SSS" },
]

export default function KeratinZararArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Keratin zararlı mı sorusu keratin yaptırmadan önce en çok sorulan konulardan biridir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel hizmet sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde keratin zararlı mı? sorusunu detaylı yanıtlıyor; pratik ipuçları ve salon deneyimimizi paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Profesyonel keratin bakımı doğru uygulama ve formaldehit kontrollü ürünlerle güvenli yapılır. Ev kitleri ve aşırı ısı risk oluşturabilir.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {keratinZararToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="guvenlik" className="blog-article__section">
        <h2 className="blog-article__heading">Keratin Güvenli mi?</h2>
        <p className="blog-article__paragraph">Profesyonel uygulama güvenli.</p>
        <p className="blog-article__paragraph">Saç analizi öncesi yapılır.</p>
        <p className="blog-article__paragraph">Kaliteli marka seçimi önemli.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Keratin Güvenlik sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Keratin Güvenlik kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-keratin-zararli-mi/01.png" alt="Erzincan keratin güvenlik" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Keratin</figcaption>
      </figure>
      <section id="formaldehit" className="blog-article__section">
        <h2 className="blog-article__heading">Formaldehit ve Ürün Kalitesi</h2>
        <p className="blog-article__paragraph">Salon ürünleri kontrollü formül.</p>
        <p className="blog-article__paragraph">Koku ve havalandırma önemli.</p>
        <p className="blog-article__paragraph">Güvenilir marka tercih edin.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Formaldehit sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Formaldehit kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-keratin-zararli-mi/02.png" alt="Erzincan keratin uygulama" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Uygulama</figcaption>
      </figure>
      <section id="ev-vs-salon" className="blog-article__section">
        <h2 className="blog-article__heading">Ev Kitleri vs Salon</h2>
        <p className="blog-article__paragraph">Ev kitleri daha riskli.</p>
        <p className="blog-article__paragraph">Salon sonucu üstün.</p>
        <p className="blog-article__paragraph">Uzman uygulama şart.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Ev vs Salon sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Ev vs Salon kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-keratin-zararli-mi/03.png" alt="Erzincan keratin sonuç" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Sonuç</figcaption>
      </figure>
      <section id="kimler" className="blog-article__section">
        <h2 className="blog-article__heading">Kimler Yaptırmalı?</h2>
        <p className="blog-article__paragraph">Kuru yıpranmış saç fayda görür.</p>
        <p className="blog-article__paragraph">Aşırı hasarlı saçta önce onarım.</p>
        <p className="blog-article__paragraph">Bakım rutinine uyum gerekli.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Uygunluk sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Uygunluk kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Profesyonel keratin ev kitlerinden çok daha güvenli sonuç verir.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="bakim" className="blog-article__section">
        <h2 className="blog-article__heading">Doğru Bakım</h2>
        <p className="blog-article__paragraph">Sülfatsız şampuan.</p>
        <p className="blog-article__paragraph">Isı koruma.</p>
        <p className="blog-article__paragraph">İlk 72 saat kuralı.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Keratin Bakım sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Keratin Bakım kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={keratinZararFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Keratin Bakımı Randevunuz</h2>
        <p className="blog-article__cta-text">Keratin hakkında sorularınız için Anka Sanat'a ulaşın.</p>
        <p className="blog-article__cta-text">Kerastase ve L'Oréal ile profesyonel keratin.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
