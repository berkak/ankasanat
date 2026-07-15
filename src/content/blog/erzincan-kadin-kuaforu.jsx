import { Link } from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'
import { getWhatsAppUrl, PHONE_DISPLAY } from '../../constants/contact'

const waOnBilgi = getWhatsAppUrl(
  [
    'Merhaba Anka Sanat Kadın Kuaförü,',
    '',
    'Web sitenizdeki Erzincan Kadın Kuaförü sayfasından yazıyorum.',
    'Mevcut saç durumum hakkında ön bilgi almak istiyorum.',
    '',
    'Teşekkürler.',
    '',
    '— ankasanatkuafor.com üzerinden iletilmiştir',
  ].join('\n'),
)

export const kadinKuaforFaqs = [
  {
    question: 'İlk kez salona gelenler ne hazırlamalı?',
    answer:
      'Son üç ayda yaptırdığınız boya, açma veya keratin geçmişini kısaca yazmanız yeterli. Beğendiğiniz bir referans fotoğraf varsa getirin; renk ekran görüntüsü gerçek tonu yansıtmayabilir. Aktif saç derisi sorununuz varsa randevu öncesinde belirtin.',
  },
  {
    question: 'Randevu almadan önce fotoğraf göndermek zorunlu mu?',
    answer:
      'Zorunlu değil ama renk dönüşümü veya onarım planlıyorsanız çok faydalı. Gün ışığında çekilmiş ön, arka ve yan açı fotoğrafları formül ve süre tahminini netleştirir. Kesim randevularında fotoğraf şart değildir.',
  },
  {
    question: 'Salona otopark var mı, toplu taşımayla nasıl gelinir?',
    answer:
      'Tekin Civaş Bulvarı üzerinde araçla ulaşım kolaydır; yakın çevrede kısa süreli park imkânı vardır. Merkez hat minibüs ve taksi ile Başbağlar yönüne ulaşılabilir. Detaylı yol tarifi için Google Haritalar\'da "Anka Sanat Kuaförü" aratabilirsiniz.',
  },
  {
    question: 'Saç boyasına alerjim olabilir mi, ne yapmalıyım?',
    answer:
      'Daha önce kızarıklık, kaşıntı veya kabarcık yaşadıysanız mutlaka söyleyin. Gerekirse kulak arkası patch test uygulanır. Hamilelik ve emzirme döneminde bazı formüller ertelenebilir; durumunuzu paylaşmanız yeterli.',
  },
  {
    question: 'Koyu saçtan açık tona tek seansta geçilebilir mi?',
    answer:
      'Saç geçmişine bağlıdır. Ev boyası, siyah ton veya sık açma geçmişi varsa çoğu zaman iki veya üç seanslı plan gerekir. Saç sağlığını korumak için hedef tonu aşamalı hedeflemek daha güvenlidir; ilk görüşmede seans takvimi netleştirilir.',
  },
  {
    question: 'Gelin saçı için prova şart mı?',
    answer:
      'Düğün günü sürpriz yaşamamak için prova öneriyoruz. Prova gününde model, duvak yüksekliği, aksesuar ve makyaj uyumu netleşir. Düğünden iki ila dört hafta önce prova randevusu idealdir.',
  },
  {
    question: 'Fiyat bilgisini nasıl alabilirim?',
    answer:
      'Fiyat; saç uzunluğu, işlem türü ve paket içeriğine göre değişir. Kısa telefon görüşmesi veya WhatsApp fotoğrafı sonrası net paket fiyatı paylaşılır. İşleme başlamadan önce fiyat onayı alınır.',
  },
  {
    question: 'Yoğun saatler hangi günler?',
    answer:
      'Cumartesi ve hafta sonu öğleden sonrası en yoğun dönemlerdir. Gelin saçı, ombre ve keratin randevularında en az bir hafta önceden rezervasyon öneriyoruz. Salı günleri kapalıyız.',
  },
  {
    question: 'Evde boyama ile salon uygulaması arasındaki fark nedir?',
    answer:
      'Salonda renk eşitleme, geçiş kontrolü, saç sağlığı değerlendirmesi ve doğru ton seçimi bir arada yapılır. Ev uygulamalarında düzensiz renk, turuncu-sarı ton ve yıpranma riski yüksektir.',
  },
  {
    question: 'Keratin sonrası ne zaman yüzebilirim?',
    answer:
      'İlk 72 saat saç tellerinin formunu oturtmak için kritiktir; bu sürede yıkama, toka ve lastik kullanımından kaçınılır. Havuz, deniz ve yoğun terleme sonrası sülfatsız bakım rutini birlikte planlanır.',
  },
]

export const kadinKuaforToc = [
  { id: 'hizmetlerimiz', label: 'Hizmetlerimiz' },
  { id: 'neden-anka-sanat', label: 'Neden Anka Sanat?' },
  { id: 'sac-boyama', label: 'Saç Boyama' },
  { id: 'sac-kesimi', label: 'Saç Kesimi' },
  { id: 'sac-bakimi', label: 'Saç Bakımı ve Keratin' },
  { id: 'gelin-saci-makyaj', label: 'Gelin Saçı ve Makyaj' },
  { id: 'markalar', label: 'Kullandığımız Markalar' },
  { id: 'uzmanlik-sureci', label: 'Salonda Nasıl Çalışıyoruz?' },
  { id: 'konum', label: 'Salonumuz Nerede?' },
  { id: 'randevu-sureci', label: 'Randevu Süreci' },
  { id: 'sss', label: 'Sık Sorulan Sorular' },
]

export default function KadinKuaforArticleContent() {
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
        <p className="blog-article__paragraph">
          Anka Sanat, Başbağlar&apos;da saç tasarımı, renk uygulamaları, bakım ve özel gün
          hazırlığı sunan tam kapsamlı bir kuaför salonudur. Tekin Civaş Bulvarı üzerindeki
          salonumuzda saç uzmanlarımız; kesimden ombre&apos;ye, keratin bakımından gelin saçına
          kadar kişiye özel planlama yapar.
        </p>
        <p className="blog-article__paragraph">
          Aşağıda hizmet kapsamımızı, çalışma prensibimizi ve randevu adımlarını bulacaksınız.
          Renk, kesim veya özel gün planınız için doğrudan ilgili bölüme geçebilirsiniz.
        </p>
      </div>

      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">
          Anka Sanat Başbağlar&apos;da saç kesimi, boyama, ombre, röfle, keratin bakımı, gelin
          saçı ve profesyonel makyaj sunar. Randevu öncesi saç analizi yapılır; L&apos;Oréal
          Professionnel, Wella, Schwarzkopf, Kerastase ve Olaplex kullanılır. Telefon:{' '}
          {PHONE_DISPLAY}.
        </p>
      </aside>

      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {kadinKuaforToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="hizmetlerimiz" className="blog-article__section">
        <h2 className="blog-article__heading">Hizmetlerimiz</h2>
        <p className="blog-article__paragraph">
          Salonumuz yalnızca saç kesimi yapan bir dükkân değil; renk, bakım, şekillendirme ve
          özel gün hazırlığını bir arada sunan tam kapsamlı bir güzellik merkezidir. En sık
          talep edilen alanlar:
        </p>
        <ul className="blog-article__list">
          <li className="blog-article__list-item">
            Saç kesimi ve model değişimi (katlı, bob, lob, perçem, topuz)
          </li>
          <li className="blog-article__list-item">
            Saç boyama ve renk dönüşümü (tam boya, dip boya, açık ton geçişleri)
          </li>
          <li className="blog-article__list-item">
            Işıltı ve aydınlatma (ombre, sombre, röfle, balyaj, babylights)
          </li>
          <li className="blog-article__list-item">
            Saç bakımı ve onarım (keratin, saç cila, tonlama, Olaplex)
          </li>
          <li className="blog-article__list-item">
            Gelin saçı, nişan-kına saçı ve profesyonel makyaj
          </li>
          <li className="blog-article__list-item">Cilt bakımı, manikür ve pedikür</li>
        </ul>
        <p className="blog-article__paragraph">
          Detaylı rehberler için{' '}
          <Link to="/blog/erzincan-sac-boyama">saç boyama</Link>,{' '}
          <Link to="/blog/erzincan-ombre">ombre</Link> veya{' '}
          <Link to="/blog/erzincan-gelin-saci-rehberi">gelin saçı</Link> sayfalarına
          bakabilirsiniz.
        </p>
      </section>

      <section id="neden-anka-sanat" className="blog-article__section">
        <h2 className="blog-article__heading">Neden Anka Sanat?</h2>
        <p className="blog-article__paragraph">
          Şehir merkezinde birçok salon vardır; farkımız üç noktada öne çıkar: danışma
          disiplini, marka kalitesi ve şeffaf iletişim.
        </p>
        <h3 className="blog-article__subheading">Kişiye özel planlama</h3>
        <p className="blog-article__paragraph">
          Aynı rengi veya modeli herkese uygulamayız. Saç kalınlığı, geçmiş boya, yüz hatları
          ve bakım alışkanlığınız sonucu belirler. &quot;Instagram&apos;da gördüm, bana da aynısını
          yapın&quot; cümlesiyle başlayan görüşmelerde bile önce saçınızın taşıyıp taşımayacağını
          konuşuruz — referans fotoğraf hedef tonu gösterir, formülü belirlemez.
        </p>
        <h3 className="blog-article__subheading">Profesyonel ürün ve ekipman</h3>
        <p className="blog-article__paragraph">
          Renk ve bakımda ev tipi veya bilinmeyen marka ürün kullanmayız. Önceki kimyasal
          işlemler değerlendirilmeden açıcı veya boya formülü seçilmez; gereksiz hasarı önlemek
          için bu adım atlanmaz.
        </p>
        <h3 className="blog-article__subheading">Şeffaf fiyat ve süre bilgisi</h3>
        <p className="blog-article__paragraph">
          Randevu öncesi tahmini süre ve paket içeriği paylaşılır. Sürpriz ek ücret çıkmaması
          için işlem başlamadan fiyat onayı alınır. Koyu saçtan açık tona geçiş gibi çok seanslı
          planlarda takvim baştan konuşulur.
        </p>
      </section>

      <section id="sac-boyama" className="blog-article__section">
        <h2 className="blog-article__heading">Saç Boyama ve Renk Uygulamaları</h2>
        <p className="blog-article__paragraph">
          Renk işlemleri salonumuzun en yoğun talep gören alanlarından biridir.{' '}
          <Link to="/blog/erzincan-tam-boya">Tam boya</Link> ile kökten uca eşit renk,
          <Link to="/blog/erzincan-dip-boya"> dip boya</Link> ile kök tazeleme,
          <Link to="/blog/erzincan-dip-acma"> dip açma</Link> ile koyu kök-açık uç eşleştirmesi
          yapılır.
        </p>
        <p className="blog-article__paragraph">
          Geçişli görünüm isteyenler için{' '}
          <Link to="/blog/erzincan-ombre">ombre</Link>,{' '}
          <Link to="/blog/erzincan-sombre">sombre</Link>,{' '}
          <Link to="/blog/erzincan-rofle">röfle</Link> ve{' '}
          <Link to="/blog/erzincan-balyaj">balyaj</Link> uygulanır. Sık tercih edilen tonlar:{' '}
          <Link to="/blog/erzincan-karamel-ombre">karamel ombre</Link>,{' '}
          <Link to="/blog/erzincan-kullu-sari">küllü sarı</Link>,{' '}
          <Link to="/blog/erzincan-cikolata-kahve-sac-boyasi">çikolata kahve</Link>.
        </p>
        <p className="blog-article__paragraph">
          Boya sonrası turuncu-sarı ton için{' '}
          <Link to="/blog/erzincan-tonlama">tonlama</Link> ve{' '}
          <Link to="/blog/erzincan-sac-cila">saç cila</Link> devreye girer. Ağır açılma
          gereken işlemlerde <Link to="/blog/erzincan-sac-acma">saç açma</Link> aşamalı yapılır;
          yıpranmış tellerde Olaplex destekli onarım eklenir.
        </p>
      </section>

      <section id="sac-kesimi" className="blog-article__section">
        <h2 className="blog-article__heading">Saç Kesimi ve Şekillendirme</h2>
        <p className="blog-article__paragraph">
          <Link to="/blog/erzincan-sac-kesimi">Saç kesimi</Link> yüz şeklinize, saç tipinize ve
          günlük rutininize göre planlanır. Katlı kesim hacim kazandırır;
          <Link to="/blog/erzincan-lob-kesim"> lob</Link> ve bob omuz hizasında pratiklik sunar;{' '}
          <Link to="/blog/erzincan-pixie-kesim">pixie</Link> cesur bir siluet verir.
        </p>
        <p className="blog-article__paragraph">
          <Link to="/blog/erzincan-curtain-bangs">Curtain bangs</Link> ve{' '}
          <Link to="/blog/erzincan-percem-kesimi">perçem kesimi</Link> yüz hatlarını yumuşatır.
          Kesim sonrası <Link to="/blog/erzincan-duz-fon">düz fön</Link>,{' '}
          <Link to="/blog/erzincan-hareketli-fon">hareketli fön</Link> veya{' '}
          <Link to="/blog/erzincan-daginik-topuz">topuz</Link> tamamlayıcı olarak uygulanabilir.
          Model seçimi için{' '}
          <Link to="/blog/erzincan-yuz-sekline-gore-sac-kesimi">
            yüz şekline göre saç kesimi
          </Link>{' '}
          rehberine bakın.
        </p>
      </section>

      <section id="sac-bakimi" className="blog-article__section">
        <h2 className="blog-article__heading">Saç Bakımı ve Keratin</h2>
        <p className="blog-article__paragraph">
          Boya, açma ve ısı kullanımı telleri zayıflatır.{' '}
          <Link to="/blog/erzincan-sac-bakimi">Saç bakımı</Link> ve{' '}
          <Link to="/blog/erzincan-sac-onarimi">saç onarımı</Link> renk planının parçası
          olmalıdır. <Link to="/blog/erzincan-keratin">Keratin bakımı</Link> kuru, elektriklenen
          saçlarda formu düzleştirir.
        </p>
        <p className="blog-article__paragraph">
          Bölgenin kuru havası rengi soldurabilir; nem maskesi ve renk koruyucu şampuan ev
          rutininin temelini oluşturur. Keratin sonrası bakım kuralları uygulama günü birlikte
          yazılır — detaylar SSS bölümünde.
        </p>
      </section>

      <section id="gelin-saci-makyaj" className="blog-article__section">
        <h2 className="blog-article__heading">Gelin Saçı ve Profesyonel Makyaj</h2>
        <p className="blog-article__paragraph">
          Düğün, nişan ve kına günlerinde bütüncül bir görünüm gerekir.{' '}
          <Link to="/blog/erzincan-gelin-saci-rehberi">Gelin saçı</Link>,{' '}
          <Link to="/blog/erzincan-gelin-basi">gelin başı</Link>,{' '}
          <Link to="/blog/erzincan-gelin-makyaji">gelin makyajı</Link> ve{' '}
          <Link to="/blog/erzincan-makyaj">profesyonel makyaj</Link> aynı gün koordineli
          planlanabilir.
        </p>
        <p className="blog-article__paragraph">
          Topuz, Hollywood dalgası, açık gelin saçı ve duvaklı modeller arasından gelinlik yakasına
          uygun seçim yapılır. Prova gününde model ve aksesuar test edilir; düğün sabahı süre
          daralmaz.
        </p>
      </section>

      <section id="markalar" className="blog-article__section">
        <h2 className="blog-article__heading">Kullandığımız Profesyonel Markalar</h2>
        <p className="blog-article__paragraph">
          Marka seçimi en pahalı ürünü kullanmak değil; saç tipinize ve hedef sonuca en uygun
          formülü seçmektir:
        </p>
        <ul className="blog-article__list">
          <li className="blog-article__list-item">
            <strong>L&apos;Oréal Professionnel &amp; Wella:</strong> Renk ve açıcı uygulamalarında
            geniş ton skalası.
          </li>
          <li className="blog-article__list-item">
            <strong>Schwarzkopf:</strong> Gri kapatma ve koyu-kahve ton geçişleri.
          </li>
          <li className="blog-article__list-item">
            <strong>Kerastase:</strong> Nem, onarım ve renk koruma serileri.
          </li>
          <li className="blog-article__list-item">
            <strong>Olaplex:</strong> Açma ve boya sırasında bağ onarımı.
          </li>
        </ul>
      </section>

      <section id="uzmanlik-sureci" className="blog-article__section">
        <h2 className="blog-article__heading">Salonda Nasıl Çalışıyoruz?</h2>
        <p className="blog-article__paragraph">
          Her randevu aynı iskeleti izler; adımlar işleme göre genişler veya kısalır:
        </p>
        <ol className="blog-article__list">
          <li className="blog-article__list-item">
            <strong>Karşılama ve hedef:</strong> Ne istediğiniz, ne zaman yaptırdığınız ve
            referans görseliniz konuşulur.
          </li>
          <li className="blog-article__list-item">
            <strong>Saç analizi:</strong> Elastikiyet, nem, kırılma noktaları ve önceki kimyasal
            işlemler değerlendirilir.
          </li>
          <li className="blog-article__list-item">
            <strong>Test tutamı (gerekirse):</strong> Belirsiz ton veya yıpranmış saçta küçük
            bölgede deneme.
          </li>
          <li className="blog-article__list-item">
            <strong>Uygulama:</strong> Onaylanan plan doğrultusunda kesim, renk veya bakım.
          </li>
          <li className="blog-article__list-item">
            <strong>Bitirme:</strong> Fön, şekillendirme ve ev bakım talimatı.
          </li>
        </ol>
        <p className="blog-article__paragraph">
          Ortalama süreler: kesim 30–60 dk, boya 1,5–3 saat, ombre/röfle 2–4 saat, keratin 2–3
          saat, gelin paketi 3–5 saat.
        </p>
      </section>

      <section id="konum" className="blog-article__section">
        <h2 className="blog-article__heading">Salonumuz Nerede?</h2>
        <p className="blog-article__paragraph">
          Başbağlar Mahallesi, Tekin Civaş Bulvarı No 25D, 24002 Merkez. Araştırma Hastanesi
          yoluna birkaç dakika mesafedeyiz. Pazar–Pazartesi, Çarşamba–Cumartesi 08:00–20:00
          açığız; Salı kapalı.
        </p>
      </section>

      <section id="randevu-sureci" className="blog-article__section">
        <h2 className="blog-article__heading">Randevu Nasıl Alınır?</h2>
        <p className="blog-article__paragraph">
          Telefon veya WhatsApp ile ulaşabilirsiniz. Renk dönüşümü ve gelin paketlerinde en az bir
          hafta önceden rezervasyon öneriyoruz.{' '}
          <Link to="/#iletisim">Ana sayfadaki iletişim formu</Link> ile de talep iletebilirsiniz.
        </p>
      </section>

      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={kadinKuaforFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Randevu ve Ön Görüşme</h2>
        <p className="blog-article__cta-text">
          Saç durumunuzu değerlendirmemiz için WhatsApp üzerinden yazın; renk veya onarım
          planlıyorsanız fotoğraf ekleyin.
        </p>
        <div className="blog-article__cta-actions">
          <a
            className="blog-article__cta-link"
            href={waOnBilgi}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp ile Yaz
          </a>
          <a className="blog-article__cta-phone" href="tel:+905304703099">
            {PHONE_DISPLAY}
          </a>
          <Link className="blog-article__cta-link" to="/#iletisim">
            Online Randevu
          </Link>
        </div>
      </aside>
    </article>
  )
}
