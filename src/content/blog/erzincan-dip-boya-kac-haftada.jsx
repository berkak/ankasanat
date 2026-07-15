import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const dipHaftaFaqs = [
  { question: "Dip boya kaç haftada bir?", answer: "Genelde dört-altı hafta; gri oranı yüksekse üç-dört hafta." },
  { question: "Saç ne hızda uzar?", answer: "Ayda yaklaşık bir santimetre; kişiden kişiye değişir." },
  { question: "Erken dip boya zararlı mı?", answer: "Boya hattı oluşabilir; colorist doğru aralığı belirler." },
  { question: "Geç dip boya?", answer: "Kök ayrımı belirginleşir; tam boya ihtiyacı artabilir." },
  { question: "Açık uçlu saçta?", answer: "Dip açma boyama gerekebilir." },
  { question: "Gri kapatma aralığı?", answer: "Gri hızlı çıkıyorsa üç-dört hafta." },
  { question: "Ev boyası aralığı?", answer: "Profesyonel dip boya daha eşit sonuç verir." },
  { question: "Erzincan randevu?", answer: "WhatsApp ile kök fotoğrafı gönderin." },
  { question: "Takvim oluşturma?", answer: "İlk randevudan sonra düzenli aralık planlayın." },
  { question: "Anka Sanat?", answer: "Gri kapatma ve renk eşleştirme uzmanlığı." },
]

export const dipHaftaToc = [
  { id: "aralik", label: "Haftalık Aralık" },
  { id: "gri", label: "Gri Etkisi" },
  { id: "belirti", label: "Belirtiler" },
  { id: "dip-acma", label: "Dip Açma" },
  { id: "ipuc", label: "İpuçları" },
  { id: "sss", label: "SSS" },
]

export default function DipHaftaArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Dip boya kaç haftada bir yapılır sorusu düzenli boyalı saçların en sık sorduğu konudur.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel hizmet sunuyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde dip boya kaç haftada bir yapılır? sorusunu detaylı yanıtlıyor; pratik ipuçları ve salon deneyimimizi paylaşıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a> veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Dip boya genelde dört-altı haftada bir yapılır. Saç büyüme hızı, gri oranı ve renk farkı aralığı belirler.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {dipHaftaToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="aralik" className="blog-article__section">
        <h2 className="blog-article__heading">Dip Boya Haftalık Aralık</h2>
        <p className="blog-article__paragraph">Dört-altı hafta standart.</p>
        <p className="blog-article__paragraph">Gri oranı kısaltır.</p>
        <p className="blog-article__paragraph">Saç büyüme hızı etkiler.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Dip Boya Aralık sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Dip Boya Aralık kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-dip-boya-kac-haftada/01.png" alt="Erzincan dip boya hafta" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Dip boya</figcaption>
      </figure>
      <section id="gri" className="blog-article__section">
        <h2 className="blog-article__heading">Gri Oranı Etkisi</h2>
        <p className="blog-article__paragraph">Yüksek gri üç-dört hafta.</p>
        <p className="blog-article__paragraph">Koyu ton dört hafta.</p>
        <p className="blog-article__paragraph">Profesyonel eşleştirme.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Gri Etkisi sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Gri Etkisi kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-dip-boya-kac-haftada/02.png" alt="Erzincan gri kapatma" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Gri kapatma</figcaption>
      </figure>
      <section id="belirti" className="blog-article__section">
        <h2 className="blog-article__heading">Dip Boya Zamanı Belirtileri</h2>
        <p className="blog-article__paragraph">Kök rengi belirgin.</p>
        <p className="blog-article__paragraph">Gri teller görünür.</p>
        <p className="blog-article__paragraph">Ayna testi yapın.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Belirtiler sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Belirtiler kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-dip-boya-kac-haftada/03.png" alt="Erzincan kök boyama" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Kök boyama</figcaption>
      </figure>
      <section id="dip-acma" className="blog-article__section">
        <h2 className="blog-article__heading">Dip Açma Ne Zaman?</h2>
        <p className="blog-article__paragraph">Koyu kök açık uç farkı.</p>
        <p className="blog-article__paragraph">Sarı platin saçlarda.</p>
        <p className="blog-article__paragraph">Colorist değerlendirmesi.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Dip Açma sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Dip Açma kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Gri oranı yüksek saçlarda dip boya aralığı üç-dört haftaya inebilir.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="ipuc" className="blog-article__section">
        <h2 className="blog-article__heading">Dip Boya İpuçları</h2>
        <p className="blog-article__paragraph">Düzenli takvim.</p>
        <p className="blog-article__paragraph">Renk koruyucu bakım.</p>
        <p className="blog-article__paragraph">Erken randevu alın.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">İpuçlar sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase İpuçlar kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={dipHaftaFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Dip Boya Randevunuz</h2>
        <p className="blog-article__cta-text">Dip boya zamanı mı? Anka Sanat'ta randevu alın.</p>
        <p className="blog-article__cta-text">Dip boya, dip açma ve gri kapatma.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
