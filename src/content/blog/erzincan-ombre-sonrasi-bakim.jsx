import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const ombreBakimFaqs = [
  { question: "Ombre sonrası ilk gün ne yapmalı?", answer: "Saçı yıkamayın, toplamayın ve ıslak bırakmayın. İlk 48 saat renk oturması için kritiktir." },
  { question: "Ombre sonrası hangi şampuan?", answer: "Sülfatsız, renk koruyucu şampuan. Mor tonlama şampuanı sarılaşmayı geciktirir." },
  { question: "Ombre sonrası saç ne sıklıkla yıkanmalı?", answer: "Haftada iki-üç kez yeterli. Sık yıkama rengi soldurur." },
  { question: "Ombre sonrası deniz ve havuz?", answer: "Klor ve tuz rengi soldurur; yüzmeden önce saçı ıslatın ve sonrası durulayın." },
  { question: "Mor şampuan ne sıklıkla?", answer: "Haftada bir veya iki; aşırı kullanım morleşmeye yol açabilir." },
  { question: "Ombre sonrası fön ve maşa?", answer: "Isı koruyucu sprey olmadan yapmayın. Aşırı ısı rengi solatır." },
  { question: "Saç cila ne zaman?", answer: "Ombre paketine dahil olabilir; düzenli cila turuncu-sarı tonları nötralize eder." },
  { question: "Erzincan ikliminde ombre bakımı?", answer: "Kuru hava ve güneş nem maskesi ve UV koruma gerektirir." },
  { question: "Ev bakım ürünleri?", answer: "Kerastase Blond Absolu, L'Oréal Serie Expert renk koruma önerilir." },
  { question: "Anka Sanat ombre bakım?", answer: "Randevu sonunda kişiye özel bakım listesi verilir." },
]

export const ombreBakimToc = [
  { id: "ilk-gunler", label: "İlk Günler" },
  { id: "sampuan-secimi", label: "Şampuan Seçimi" },
  { id: "nem-bakimi", label: "Nem Bakımı" },
  { id: "isi-koruma", label: "Isı Koruma" },
  { id: "sac-cila", label: "Saç Cila ve Tonlama" },
  { id: "erzincan-iklimi", label: "Erzincan İklimi" },
  { id: "sss", label: "SSS" },
]

export default function OmbreBakimArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">Ombre yaptırdıktan sonra rengin canlı kalması tamamen bakım disiplinine bağlıdır.</p>
        <p className="blog-article__paragraph">Anka Sanat Kadın Kuaförü Erzincan'da ombre uygulaması sonrası detaylı bakım talimatı veriyoruz.</p>
        <p className="blog-article__paragraph">Bu rehberde ombre sonrası ilk günler, şampuan seçimi, nem bakımı, ısı koruma ve Erzincan iklimi ipuçlarını anlatıyoruz.</p>
        <p className="blog-article__paragraph">Randevu: <a href="tel:+905304703099">0 (530) 470 30 99</a>.</p>
        
        
        
        
        
        
        
        
        
        
        
        
      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Ombre sonrası bakımda ilk 48 saat yıkamama, sülfatsız ve renk koruyucu şampuan, mor tonlama, nem maskesi ve ısı koruyucu kullanımı kritiktir. Anka Sanat Erzincan'da ombre sonrası kişiye özel bakım planı sunar.</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {ombreBakimToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="ilk-gunler" className="blog-article__section">
        <h2 className="blog-article__heading">Ombre Sonrası İlk Günler</h2>
        <p className="blog-article__paragraph">48 saat yıkamayın.</p>
        <p className="blog-article__paragraph">Toplamayın.</p>
        <p className="blog-article__paragraph">Nemden koruyun.</p>
        <p className="blog-article__paragraph">Renk oturması için kritik.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Ombre İlk Günler sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Ombre İlk Günler kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-ombre-sonrasi-bakim/01.png" alt="Erzincan ombre sonrası bakım" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Ombre sonrası bakım</figcaption>
      </figure>
      <section id="sampuan-secimi" className="blog-article__section">
        <h2 className="blog-article__heading">Ombre Sonrası Şampuan Seçimi</h2>
        <p className="blog-article__paragraph">Sülfatsız formül.</p>
        <p className="blog-article__paragraph">Renk koruyucu.</p>
        <p className="blog-article__paragraph">Mor tonlama haftada 1-2.</p>
        <p className="blog-article__paragraph">Kerastase Blond Absolu.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Ombre Şampuan sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Ombre Şampuan kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-ombre-sonrasi-bakim/02.png" alt="Erzincan ombre bakım ürünleri" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Bakım ürünleri</figcaption>
      </figure>
      <section id="nem-bakimi" className="blog-article__section">
        <h2 className="blog-article__heading">Nem Bakımı ve Maskeler</h2>
        <p className="blog-article__paragraph">Haftalık maske.</p>
        <p className="blog-article__paragraph">Saç uçlarına ekstra nem.</p>
        <p className="blog-article__paragraph">Erzincan ikliminde şart.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Ombre Nem Bakımı sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Ombre Nem Bakımı kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-ombre-sonrasi-bakim/03.png" alt="Erzincan ombre saç cila" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">Saç cila tonlama</figcaption>
      </figure>
      <section id="isi-koruma" className="blog-article__section">
        <h2 className="blog-article__heading">Isı Koruma Kuralları</h2>
        <p className="blog-article__paragraph">Fön öncesi sprey.</p>
        <p className="blog-article__paragraph">Maşa sıcaklığını düşürün.</p>
        <p className="blog-article__paragraph">Aşırı ısı rengi solatır.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Ombre Isı Koruma sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Ombre Isı Koruma kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sac-cila" className="blog-article__section">
        <h2 className="blog-article__heading">Saç Cila ve Tonlama Bakımı</h2>
        <p className="blog-article__paragraph">Turuncu-sarı tonları nötralize eder.</p>
        <p className="blog-article__paragraph">Düzenli salon bakımı.</p>
        <p className="blog-article__paragraph">Evde mor şampuan destekler.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Ombre Saç Cila sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Ombre Saç Cila kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
              <p className="blog-article__paragraph">Ombre sonrası ilk 48 saat yıkamak rengin oturmasını bozar.</p>
        <p className="blog-article__paragraph">Mor tonlama şampuanı haftada bir ombre sarılaşmasını geciktirir.</p>
        
        
        <p className="blog-article__paragraph">Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.</p>
        <p className="blog-article__paragraph">WhatsApp üzerinden saç fotoğrafı göndererek randevu öncesi ön değerlendirme yaptırabilirsiniz.</p>
        
        <p className="blog-article__paragraph">Erzincan'ın kuru ikliminde saç bakım rutini sonucu doğrudan etkiler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
</section>
      <section id="erzincan-iklimi" className="blog-article__section">
        <h2 className="blog-article__heading">Erzincan İkliminde Ombre Bakımı</h2>
        <p className="blog-article__paragraph">Güneş UV koruma.</p>
        <p className="blog-article__paragraph">Kuru hava nem maskesi.</p>
        <p className="blog-article__paragraph">Kış kaloriferi elektriklenme.</p>
        
        
        
        
        
        
        <p className="blog-article__paragraph">Erzincan Ombre Bakım sürecinde saç geçmişinizi paylaşmanız planı doğru kılar.</p>
        <p className="blog-article__paragraph">L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase Erzincan Ombre Bakım kalitesini belirler.</p>
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
      </section>
      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={ombreBakimFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Ombre Bakım Randevunuz</h2>
        <p className="blog-article__cta-text">Ombre sonrası bakım ürünleri ve tonlama randevunuz için Anka Sanat'a ulaşın.</p>
        <p className="blog-article__cta-text">Saç cila, tonlama ve ev bakım önerileri.</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
</aside>
    </article>
  )
}
