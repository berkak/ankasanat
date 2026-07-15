import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const ombreSombreFaqs = [
  { question: "Ombre mi sombre mi daha doğal?", answer: "Sombre genelde daha doğal; ombre uçlarda belirgin kontrast yaratır." },
  { question: "Bakım farkı var mı?", answer: "Benzer bakım gerekir; sombre dip boya ihtiyacı daha erken başlayabilir." },
  { question: "Koyu saça hangisi?", answer: "Sombre kontrollü; ombre dramatik uç aydınlatması verir." },
  { question: "Ten rengine göre seçim?", answer: "Soğuk ten küllü, sıcak ten bal-karamel tonları destekler." },
  { question: "İlk kez aydınlatma?", answer: "Doğal geçiş isteyenler sombre; belirgin uç isteyenler ombre." },
  { question: "Aynı gün yapılır mı?", answer: "Evet, saç durumuna göre tek seansta planlanabilir." },
  { question: "WhatsApp danışma?", answer: "Referans fotoğraf göndererek ön bilgi alabilirsiniz." },
  { question: "Fiyat farkı?", answer: "Teknik ve açılma ihtiyacına göre değişir." },
  { question: "Balayage ilişkisi?", answer: "Balayage tekniktir; ombre ve sombre geçiş stilleridir." },
  { question: "Anka Sanat?", answer: "Renk analizi ve kişiye özel plan." },
]

export const ombreSombreToc = [
  { id: "fark", label: "Temel Fark" },
  { id: "kime", label: "Kime Uygun?" },
  { id: "ten", label: "Ten Rengine Göre" },
  { id: "bakim", label: "Bakım" },
  { id: "ipuc", label: "Seçim İpuçları" },
  { id: "sss", label: "SSS" },
]

export default function OmbreSombreArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Ombre mi sombre mi sorusu salonumuzda en sık duyulan renk tercihlerinden biridir.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel hizmet sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde ombre mi sombre mi? sorusunu detaylı yanıtlıyor; pratik ipuçları ve salon deneyimimizi paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Ombre belirgin uç aydınlatması sunar; sombre daha yumuşak doğal geçiş tercih eder. Ten rengi ve bakım alışkanlığı seçimi belirler.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {ombreSombreToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="fark" className="blog-article__section">
        <h2 className="blog-article__heading">Ombre ile Sombre Farkı</h2>
        <p className="blog-article__paragraph">Ombre uç odaklı.</p>
        <p className="blog-article__paragraph">Sombre yumuşak geçiş.</p>
        <p className="blog-article__paragraph">Kontrast seviyesi belirler.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Ombre vs Sombre sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Ombre vs Sombre kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-ombre-mi-sombre-mi/01.png" alt="Erzincan ombre sombre" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Ombre</figcaption>
      </figure>
      <section id="kime" className="blog-article__section">
        <h2 className="blog-article__heading">Kime Uygun?</h2>
        <p className="blog-article__paragraph">Belirgin stil: ombre.</p>
        <p className="blog-article__paragraph">Doğal görünüm: sombre.</p>
        <p className="blog-article__paragraph">Referans fotoğraf yardımcı.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Ombre Sombre sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Ombre Sombre kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-ombre-mi-sombre-mi/02.png" alt="Erzincan sombre geçiş" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Sombre</figcaption>
      </figure>
      <section id="ten" className="blog-article__section">
        <h2 className="blog-article__heading">Ten Rengine Göre</h2>
        <p className="blog-article__paragraph">Soğuk ten küllü ton.</p>
        <p className="blog-article__paragraph">Sıcak ten bal-karamel.</p>
        <p className="blog-article__paragraph">Colorist analizi şart.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Ten Seçimi sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Ten Seçimi kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-ombre-mi-sombre-mi/03.png" alt="Erzincan ombre uç" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Uç rengi</figcaption>
      </figure>
      <section id="bakim" className="blog-article__section">
        <h2 className="blog-article__heading">Bakım Farkları</h2>
        <p className="blog-article__paragraph">Sülfatsız şampuan.</p>
        <p className="blog-article__paragraph">Mor tonlama açık uçlarda.</p>
        <p className="blog-article__paragraph">Saç cila önerilir.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Bakım sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Bakım kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Ombre belirgin kontrast; sombre soft geçiş sunar.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="ipuc" className="blog-article__section">
        <h2 className="blog-article__heading">Seçim İpuçları</h2>
        <p className="blog-article__paragraph">Referans getirin.</p>
        <p className="blog-article__paragraph">Bakım rutinini paylaşın.</p>
        <p className="blog-article__paragraph">WhatsApp danışması yapın.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Seçim sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Seçim kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={ombreSombreFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Ombre ve Sombre Randevunuz</h2>
        <p className="blog-article__cta-text">Ombre mi sombre mi? Anka Sanat'ta danışalım.</p>
        <p className="blog-article__cta-text">L'Oréal, Wella ile ombre ve sombre.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
