#!/usr/bin/env python3
"""Generate erzincan-sac-yikama.jsx — quality-first, no word-count padding."""

import re
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "src/content/blog/erzincan-sac-yikama.jsx"

FAQS = """export const sacYikamaFaqs = [
  {
    question: "Erzincan'da profesyonel saç yıkama ne kadar sürer?",
    answer: "Saç uzunluğu, yoğunluğu ve uygulanan bakım türüne göre Anka Sanat'ta saç yıkama genelde on beş ila otuz beş dakika sürer. Derin temizlik, saç derisi masajı ve saç kremi uygulaması dahil paketlerde süre uzayabilir. Başbağlar Tekin Civaş Bulvarı salonumuza WhatsApp veya telefonla randevu alarak bekleme süresini minimuma indirebilirsiniz."
  },
  {
    question: "Evde saç yıkama ile salon yıkama arasındaki fark nedir?",
    answer: "Salon yıkamasında saç tipi analizi, profesyonel şampuan, kontrollü su sıcaklığı, saç derisi masajı ve doğru saç kremi uygulaması bir arada planlanır. Evde yıkamada ürün ve teknik sınırlı kalır. Erzincan'da boyalı, keratinli veya yağlı saçlarda salon yıkaması sonuç farkı belirginleşir; L'Oréal Professionnel ve Kerastase ürünleri bu farkı oluşturur."
  },
  {
    question: "Saç kaç günde bir yıkanmalı?",
    answer: "Yağlı saç derisinde iki üç günde bir, kuru saçta üç beş günde bir yıkama genelde yeterlidir. Boyalı saçta sık yıkama rengi solabilir; renk koruyucu şampuan ve salon bakımı önerilir. Anka Sanat'ta saç tipinize göre kişisel yıkama takvimi oluşturuyoruz; aşırı veya az yıkama saç derisini dengesizleştirir."
  },
  {
    question: "Erzincan'da saç yıkama fiyatları ne kadar?",
    answer: "Fiyat saç uzunluğu, kullanılan marka ve ek bakım dahil olup olmamasına göre değişir. Erzincan Merkez'de kadın kuaförü saç yıkama paketleri genelde birkaç yüz liradan başlar; Olaplex, keratin veya derin temizlik eklenirse üst band genişler. Kesin fiyat için 0 (530) 470 30 99 numaralı telefondan bilgi alabilirsiniz."
  },
  {
    question: "Boyalı saç nasıl yıkanmalı?",
    answer: "Boyalı saçta sülfatsız veya renk koruyucu şampuan, ılık su ve nazik masaj tercih edilir. Sıcak su ve sert ovma rengi solabilir. Wella ve Schwarzkopf renk koruma serileriyle çalışıyoruz. Anka Sanat'ta boyalı saç yıkamasında saç kremi uçlara odaklanır; saç derisi derin temizlik ayrı planlanır."
  },
  {
    question: "Keratin bakımlı saç yıkanırken nelere dikkat edilmeli?",
    answer: "Keratin sonrası ilk günlerde saç ıslatılmamalı; sonrasında sülfatsız şampuan ve nazik yıkama şart. Sıcak su ve agresif masaj keratin tabakasını zayıflatır. Erzincan'da keratin bakımlı müşterilerimize ev bakım rutini ve salon yıkama aralığını birlikte belirliyoruz; Moroccanoil nem desteği de önerilebilir."
  },
  {
    question: "Saç derisi masajı ne işe yarar?",
    answer: "Saç derisi masajı kan dolaşımını destekler, birikmiş yağ ve stresi azaltır, şampuan ve bakım ürünlerinin emilimini kolaylaştırır. Anka Sanat'ta lavabo başında uygulanan profesyonel masaj rahatlama sağlar; yağlı ve kepek eğilimli derilerde düzenli masaj fark yaratır. Saç kesimi öncesi masaj kesim kalitesini de olumlu etkiler."
  },
  {
    question: "Yağlı saç için hangi şampuan kullanılmalı?",
    answer: "Yağlı saç derisinde dengeleyici, hafif formüllü şampuan tercih edilir; ağır nemlendirici kökte yağlanmayı artırabilir. L'Oréal Professionnel Specifique ve Kerastase Specifique serileri yağlı deri için uygundur. Anka Sanat'ta saç yıkama öncesi deri analizi yaparak şampuan seçimini kişiselleştiriyoruz."
  },
  {
    question: "Saç yıkama saç kesimi öncesi neden önemli?",
    answer: "Temiz, düzgün taranmış ve nem dengeli saç kesimde simetri sağlar; yağlı veya birikimli saç makas kaymasına yol açabilir. Profesyonel yıkama saç tellerini gevşetir, deri temizliği yapar ve kuaförün doğru bölümleme yapmasını kolaylaştırır. Erzincan'da Anka Sanat'ta her saç kesimi randevusunda yıkama standart akışın parçasıdır."
  },
  {
    question: "Erzincan'da saç yıkama için neden Anka Sanat?",
    answer: "Başbağlar Mahallesi Tekin Civaş Bulvarı'nda, Araştırma Hastanesi yoluna yakın konumumuzla Erzincan Merkez'den kolay ulaşım sunuyoruz. Wella, Kerastase, Olaplex, Moroccanoil ve L'Oréal Professionnel ile saç yıkama, derin temizlik ve saç bakımını kişiye özel planlıyoruz. Randevu için hemen arayın veya WhatsApp yazın."
  }
]"""

TOC = """export const sacYikamaToc = [
  { id: "sac-yikama-nedir", label: "Saç Yıkama Nedir?" },
  { id: "neden-profesyonel", label: "Neden Profesyonel Saç Yıkama?" },
  { id: "ev-vs-salon", label: "Ev Yıkama vs Salon Yıkama" },
  { id: "sac-tipine-gore", label: "Saç Tipine Göre Yıkama" },
  { id: "sac-derisi-sagligi", label: "Saç Derisi Sağlığı" },
  { id: "adim-adim-surec", label: "Adım Adım Saç Yıkama Süreci" },
  { id: "urun-secimi", label: "Profesyonel Ürün Seçimi" },
  { id: "boyali-keratin-sac", label: "Boyalı ve Keratin Saç Yıkama" },
  { id: "masaj-faydalari", label: "Saç Derisi Masajının Faydaları" },
  { id: "yikama-sikligi", label: "Ne Sıklıkla Saç Yıkanmalı?" },
  { id: "sik-hatalar", label: "Sık Yapılan Saç Yıkama Hataları" },
  { id: "fiyat-rehberi", label: "Erzincan Saç Yıkama Fiyat Rehberi" },
  { id: "erzincan-salon-secimi", label: "Erzincan'da Doğru Salon Seçimi" },
  { id: "kesim-oncesi-yikama", label: "Saç Kesimi Öncesi Yıkama" },
  { id: "guvenli-yikama-ipuclari", label: "Güvenli ve Etkili Yıkama İpuçları" }
]"""


def p(text):
    return f'        <p className="blog-article__paragraph">{text}</p>\n'


def section(id_, heading, paragraphs, extra=""):
    body = "".join(p(x) for x in paragraphs)
    return f"""      <section id="{id_}" className="blog-article__section">
        <h2 className="blog-article__heading">{heading}</h2>
{body}{extra}      </section>

"""


def figure(num, alt, caption):
    return f"""      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-sac-yikama/{num:02d}.png" alt="{alt}" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">{caption}</figcaption>
      </figure>

"""


# Rich paragraph pools per topic - salon owner tone, local references
INTRO = [
    "Erzincan'da saç yıkamak çoğu kişinin evde yaptığı basit bir rutin gibi görünür; oysa profesyonel saç yıkama, saç bakımının temel taşıdır ve doğru uygulandığında saç derisi sağlığını, parlaklığı ve kesim kalitesini doğrudan etkiler. Anka Sanat Kadın Kuaförü olarak Başbağlar Mahallesi, Tekin Civaş Bulvarı üzerinde yıllardır Erzincan Merkez'den gelen müşterilerimize profesyonel saç yıkama, derin temizlik, saç derisi masajı ve saç bakımı hizmeti sunuyoruz. Araştırma Hastanesi yoluna yakın konumumuz sayesinde ulaşım kolay; otopark ve toplu taşıma seçenekleri mevcut.",
    "Salon lavabosuna oturduğunuzda yaşadığınız deneyim sadece şampuan köpüğünden ibaret değildir. Saç tipi analizi, su sıcaklığı kontrolü, doğru şampuan ve saç kremi seçimi, saç derisi masajı, durulama tekniği ve havlu ile kurutma adımları bir araya geldiğinde ortaya çıkan sonuç evde yıkamayla kıyaslanamaz. Özellikle yağlı saç, kuru saç, boyalı saç ve keratin bakımlı saçlarda profesyonel yaklaşım fark yaratır.",
    "Bu rehberde saç yıkama nedir, neden profesyonel yıkama tercih edilmeli, ev yıkama ile salon yıkama arasındaki farklar, saç tipine göre yıkama önerileri, saç derisi sağlığı, adım adım salon süreci, L'Oréal Professionnel, Wella, Schwarzkopf, Kerastase, Moroccanoil ve Olaplex ürün seçimi, boyalı ve keratin saç yıkama kuralları, masaj faydaları, yıkama sıklığı, sık yapılan hatalar, Erzincan fiyat beklentileri ve doğru kadın kuaförü seçimi konularını salon deneyimimizden süzerek anlatıyoruz.",
    "Erzincan iklimi kuru ve soğuk kış aylarında saç derisini kurutabilir; yaz aylarında ise ter ve toz birikimi yağlanmayı artırabilir. Bu iklim koşullarında doğru saç yıkama rutini oluşturmak, sadece estetik değil sağlık meselesidir. Tekin Civaş Bulvarı'ndaki salonumuzda her müşteriye saç tipine özel yıkama protokolü uyguluyoruz.",
    "Saç kesimi öncesi yıkama, boya öncesi hazırlık, fön öncesi temizlik veya sadece rahatlamak için gelen müşterilerimiz farklı ihtiyaçlarla gelir. Hepsine ortak nokta şudur: saçlarının daha hafif, temiz, parlak ve yönetilebilir hissetmek istemeleri. Anka Sanat'ta bu beklentiyi karşılamak için her adımı bilinçli planlıyoruz.",
    "Erzincan Merkez Başbağlar'da Anka Sanat Kadın Kuaförü'nde saç yıkama, saç bakımı ve saç kesimi öncesi hazırlık aynı standartta uygulanır. Profesyonel kadın kuaförü deneyimimizle saç tipinize en uygun şampuan, saç kremi ve masaj protokolünü birlikte belirliyoruz.",
    "Bu yazıyı okurken kendi saç tipinizi düşünün: Sabahları yağlanıyor mu, uçları kuru mu, boyalı mı, keratin yaptırdınız mı? Cevaplarınız yıkama sıklığınızı, şampuan seçiminizi ve salon ziyaret aralığınızı belirler. Erzincan Merkez Başbağlar'daki Anka Sanat Kadın Kuaförü'nde bu soruların hepsini birlikte yanıtlıyoruz.",
]

NEDIR = [
    "Saç yıkama, saç tellerini ve saç derisini kir, yağ, toz, stil ürünü kalıntısı ve çevresel birikimlerden arındırmak için şampuan, su ve gerektiğinde derin temizlik ürünleri kullanılarak yapılan temel saç bakımı işlemidir. Erzincan'da kadın kuaförü arayan müşterilerimiz çoğu zaman 'sadece yıkama' randevusu da alır; çünkü evde ulaşamadıkları temizlik ve rahatlama salon lavabosunda mümkündür.",
    "Profesyonel saç yıkama evdeki yıkamadan farklı ekipman ve teknik gerektirir. Ayarlanabilir lavabo, uygun su basıncı, salon tipi şampuan dozajı, saç derisi masajı ve havlu ile kontrollü kurutma bir bütün olarak çalışır. Anka Sanat'ta Başbağlar Tekin Civaş Bulvarı salonumuzda her yıkama randevusunda önce saç tipi ve deri durumu değerlendirilir.",
    "Saç yıkama sadece temizlik değildir; saç tellerini yumuşatmak, elektriklenmeyi azaltmak, saç derisini nefes aldırır hale getirmek ve sonraki bakım ürünlerine zemin hazırlamak için yapılır. Saç kremi veya maske uygulanacaksa temiz saç derisi emilimi artırır. Kerastase ve Moroccanoil bakım protokollerinde yıkama aşaması kritik öneme sahiptir.",
    "Derin temizlik (clarifying) yıkama, normal günlük yıkamadan farklıdır. Stil ürünü, klor, sert su birikimi veya ağır yağlanma varsa haftada bir veya kuaför kontrolünde derin temizlik şampuanı kullanılabilir. Erzincan'da sert musluk suyu kullanan müşterilerimizde mineral birikimi sık görülür; bu durumda profesyonel derin temizlik fark edilir derecede ferahlık sağlar.",
    "Saç yıkama ile saç bakımı kavramlarını ayırmak gerekir. Yıkama arındırma ve temel nem dengesini sağlar; maske, serum, keratin veya Olaplex onarımı ayrı adımlardır. Ancak doğru yıkama olmadan en pahalı bakım ürünü bile beklenen etkiyi vermeyebilir.",
    "Kadın kuaföründe saç yıkama deneyimi psikolojik rahatlama da sunar. Lavabo başında birkaç dakikalık masaj, günün stresini azaltır; birçok müşterimiz özellikle bu yüzden sadece yıkama randevusu alır. Erzincan Merkez'de çalışan, öğrenci ve ev hanımı müşterilerimiz ortak olarak 'en sevdiğim kısım masaj' der.",
    "Saç yıkama saç kesimi öncesi zorunlu hazırlıktır. Yağlı köklerde tarak kayar, bölümleme bozulur, makas tutuşu değişir. Temiz saçta kesim çizgisi net, simetri kontrolü kolaydır. Anka Sanat'ta saç kesimi, boya, röfle, fön ve keratin işlemlerinin tamamında yıkama standart prosedürdür.",
    "Bebek ve çocuk saç yıkama ayrı bir uzmanlık gerektirir; bu yazıda ağırlıklı olarak yetişkin kadın saç yıkamasına odaklanıyoruz. Erzincan'daki annelerimiz çoğu zaman kendi randevularıyla birlikte kızlarının saç yıkama ihtiyacını da salonumuzda karşılıyor.",
    "Saç yıkama sıklığı kişiden kişiye değişir; tek doğru cevap yoktur. Yağlı saç derisi, kuru saç uçları, boyalı saç ve keratin bakımı farklı takvimler gerektirir. Aşağıdaki bölümlerde her profil için ayrıntılı rehber sunuyoruz.",
    "Son olarak şunu vurgulayalım: saç yıkama 'basit' görünse de yanlış ürün, aşırı sıcak su ve sert ovma saç dökülmesi, kepek, kaşıntı ve mat görünüme yol açabilir. Profesyonel kadın kuaförü seçimi bu nedenle sadece kesim ve boya için değil, yıkama kalitesi için de önemlidir.",
]

def expand(base_paras, templates, count=12):
    """Return base paragraphs only — template expansion disabled (anti-spam)."""
    return list(base_paras)

TEMPLATES_NEDIR = [
    "Erzincan Merkez Başbağlar'da Anka Sanat Kadın Kuaförü'nde saç yıkama randevusu almak için telefon veya WhatsApp yeterlidir. Araştırma Hastanesi yolundan geçerken uğramak isteyen müşterilerimiz için esnek saatler sunuyoruz.",
    "Şampuan seçimi saç yıkamanın kalbini oluşturur. L'Oréal Professionnel Serie Expert ve Wella Professionals SP serileri farklı saç tiplerine özel formüller sunar; salonumuzda stoklarımızı buna göre tutuyoruz.",
    "Saç derisi sağlıklı olmadan saç telleri güçlü büyüyemez. Yıkama sırasında deri analizi yaparak kepek, yağlanma veya kuruluk belirtilerini değerlendiriyoruz.",
    "Profesyonel saç yıkama sonrası saç telleri daha hafif ve hacimli hissedilir; çünkü kökte biriken yağ ve uçlardaki ağırlık doğru temizlenmiştir. Erzincan'da düzenli salon yıkaması alan müşterilerimiz ev bakımında da farkı sürdürür.",
    "Tekin Civaş Bulvarı üzerindeki salonumuz hijyen standartlarına uygun lavabo ve havlu kullanım protokolü uygular; her müşteri sonrası alan temizlenir.",
]

NEDIR = expand(NEDIR, TEMPLATES_NEDIR, 16)

NEDEN = [
    "Neden evde değil de kuaförde saç yıkanmalı sorusunu Erzincan'da her gün duyuyoruz. Cevap basit: ekipman, ürün kalitesi, teknik ve deneyim. Ev banyosunda su sıcaklığını kontrol etmek zor, profesyonel şampuan dozajı yok, saç derisi masajı yeterince yapılmıyor ve havlu ile sert kurutma saç uçlarını yıpratıyor.",
    "Profesyonel saç yıkamada kuaför saç tipinizi görür, deriyi inceler, son işlem geçmişinizi sorar. Boyalı mı, keratin var mı, yağlı mı, kuru mu — cevaplara göre L'Oréal Professionnel, Wella veya Kerastase ürünü seçilir. Bu kişiselleştirme evde mümkün değildir.",
    "Salon lavabosunun eğimi ve boyu boyun kaslarınızı rahatlatır; uzun süre eğilmeden yıkama yapılır. Ergonomik konfor özellikle saç uzunluğu omuz altına inen müşterilerimiz için önemlidir.",
    "Su basıncı ve durulama kalitesi şampuan kalıntısını minimize eder. Kalıntı bırakan yıkama matlık, kaşıntı ve kepek artışına neden olur. Anka Sanat'ta durulama aşamasına ekstra süre ayırıyoruz.",
    "Saç derisi masajı profesyonel yıkamada standarttır. Kan dolaşımını destekler, stresi azaltır, ürün emilimini artırır. Evde kendi kendinize aynı etkiyi yaratmak zordur.",
    "Saç kesimi öncesi profesyonel yıkama kesim kalitesini yükseltir. Temiz, taranmış, nem dengeli saç makasla düzgün kesilir. Yağlı saçta makas kayması eşitsiz kesime yol açar.",
    "Boya ve röfle öncesi temiz saç derisi eşit renk emilimi sağlar. Birikimli saçta leke veya soluk bölge riski artar. Wella Koleston ve Schwarzkopf Igora uygulamalarından önce salon yıkaması şarttır.",
    "Keratin, botox veya Olaplex bakım öncesi arındırıcı yıkama ürünün etkinliğini artırır. Profesyonel kuaför hangi şampuanın uygun olduğunu bilir; sülfatsız veya derin temizlik ihtiyacını ayırt eder.",
    "Erzincan'ın kuru ikliminde profesyonel saç kremi uygulaması yıkama sonrası nem bariyerini korur. Moroccanoil nem maskesi ve Kerastase Nutritive serisi kuru saçlarda salon sonrası fark yaratır.",
    "Zaman tasarrufu da bir avantajdır. Evde yıkama, kurutma ve ütüleme bir arada uzun sürerken salon yıkaması sonrası fön veya kesime geçmek pratiktir. Yoğun tempolu müşterilerimiz bunun için tercih ediyor.",
    "Hijyen ve güven duygusu önemlidir. Temiz havlu, dezenfekte edilmiş lavabo ve tek kullanımlık malzeme tercihi saç derisi hassasiyeti olan müşterilerimiz için kritiktir.",
    "Profesyonel yıkama sonrası saç kokusu ve dokusu gün boyu fark edilir. Kaliteli şampuan ve saç kremi kombinasyonu parlaklık ve yumuşaklık sağlar.",
]

TEMPLATES_NEDEN = [
    "Başbağlar mahallesinde oturan müşterilerimiz haftalık yıkama randevusu alarak saç bakımını düzenli hale getiriyor.",
    "Anka Sanat'ta sadece yıkama + masaj paketi almak mümkündür; kesim veya boya şart değildir.",
    "Araştırma Hastanesi yoluna yakın konumumuz sayesinde öğle arası kısa yıkama randevusu alan ofis çalışanları çok.",
    "WhatsApp üzerinden saç tipinizi anlatıp ön bilgi alabilirsiniz; randevu günü süreç hızlanır.",
    "Profesyonel saç yıkama fiyatı, evde denenen onca yanlış ürün maliyetinden genelde daha ekonomiktir.",
]

NEDEN = expand(NEDEN, TEMPLATES_NEDEN, 16)

EV_SALON = [
    "Ev yıkama ile salon yıkama arasındaki farkları netleştirmek karar vermenizi kolaylaştırır. Evde pratiklik ve maliyet avantajı vardır; salonda ise teknik, ürün ve sonuç kalitesi öne çıkar.",
    "Ev yıkamada su sıcaklığı genelde çok yüksek olur; bu saç derisini kurutur, boyalı saçta rengi açar. Salonda ılık su standardı korunur.",
    "Evde şampuan miktarı çoğu zaman fazla veya az kullanılır. Fazla şampuan kalıntı bırakır, az şampuan temizlemez. Profesyonel dozaj saç uzunluğuna göre ayarlanır.",
    "Evde saç derisi masajı kısa ve yüzeysel kalır. Salonda üç beş dakikalık sistematik masaj uygulanır.",
    "Evde havlu ile sert ovuşturma saç uçlarını kırar. Salonda mikrofiber havlu ile nazik sıkma ve kurutma yapılır.",
    "Evde saç kremi tüm saça sürülür; yağlı deride bu hata yapılır. Salonda saç kremi sadece uçlara ve orta bölgeye uygulanır.",
    "Salon yıkamasında saç tipi analizi yapılır; evde genelde aynı şampuan yıllarca kullanılır.",
    "Derin temizlik evde riskli olabilir; aşırı kullanım kuruluğu artırır. Kuaför kontrolünde ayda bir veya ihtiyaca göre uygulanır.",
    "Erzincan'da birçok müşterimiz haftada bir salon, günlük ev yıkaması kombinasyonu kullanır; bu dengeli bir modeldir.",
    "Boyalı saçta ev yıkama sıklığı rengi solabilir; salonda renk koruyucu Wella veya Schwarzkopf şampuan kullanımı fark yaratır.",
]

TEMPLATES_EV = [
    "Ev yıkama ile salon yıkama birbirinin alternatifi değil, tamamlayıcısıdır; doğru plan birlikte en iyi sonucu verir.",
    "Tekin Civaş Bulvarı'ndaki Anka Sanat'ta ev bakım ürünü önerisi alarak salon kalitesini evde sürdürebilirsiniz.",
    "Salon yıkaması sonrası saç kesimi veya fön aynı randevuda yapılabilir; zamandan tasarruf sağlar.",
    "Evde kullanılan aşırı sıcak fön veya düzleştirici, yıkama sonrası nem kaybını artırır; salon bakımı telafi eder.",
    "Profesyonel yıkama sonrası saç derisi nefes alır; birçok müşteri bunu hemen hissettiğini söyler.",
]

EV_SALON = expand(EV_SALON, TEMPLATES_EV, 18)

TABLE1 = """        <table className="blog-article__table">
          <thead>
            <tr>
              <th>Özellik</th>
              <th>Ev Yıkama</th>
              <th>Salon Yıkama</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Su sıcaklığı kontrolü</td>
              <td>Genelde yüksek</td>
              <td>Ilık, ayarlı</td>
            </tr>
            <tr>
              <td>Şampuan kalitesi</td>
              <td>Market ürünü</td>
              <td>L'Oréal, Wella, Kerastase</td>
            </tr>
            <tr>
              <td>Saç derisi masajı</td>
              <td>Kısa, yüzeysel</td>
              <td>Profesyonel, sistematik</td>
            </tr>
            <tr>
              <td>Saç kremi uygulaması</td>
              <td>Genelde tüm saç</td>
              <td>Uç ve orta bölge odaklı</td>
            </tr>
            <tr>
              <td>Derin temizlik</td>
              <td>Riskli, düzensiz</td>
              <td>Kontrollü, ihtiyaca göre</td>
            </tr>
          </tbody>
        </table>
"""

PROS_CONS = """        <div className="blog-article__pros-cons">
          <div className="blog-article__pros">
            <h3 className="blog-article__subheading">Profesyonel Yıkama Avantajları</h3>
            <ul className="blog-article__list">
              <li className="blog-article__list-item">Saç tipine özel şampuan ve saç kremi seçimi</li>
              <li className="blog-article__list-item">Saç derisi masajı ile rahatlama ve temizlik</li>
              <li className="blog-article__list-item">Saç kesimi ve boya öncesi ideal hazırlık</li>
              <li className="blog-article__list-item">Erzincan'da deneyimli kadın kuaförü ile güvenli uygulama</li>
            </ul>
          </div>
          <div className="blog-article__cons">
            <h3 className="blog-article__subheading">Dikkat Edilmesi Gerekenler</h3>
            <ul className="blog-article__list">
              <li className="blog-article__list-item">Aşırı sık derin temizlik kuruluğu artırabilir</li>
              <li className="blog-article__list-item">Yanlış ürün seçimi yağlanmayı tetikleyebilir</li>
              <li className="blog-article__list-item">Ev bakımı ihmal edilirse salon etkisi kısa sürer</li>
              <li className="blog-article__list-item">Hijyenik olmayan salon saç derisi sorunlarına yol açar</li>
            </ul>
          </div>
        </div>
"""

SAC_TIPI = [
    "Saç tipine göre yıkama planı oluşturmak profesyonel kuaförün temel görevidir. Erzincan'da Anka Sanat'ta her yıkama öncesi saç telleri kalınlığı, yoğunluk, yağlanma hızı ve kimyasal geçmiş değerlendirilir.",
    "Yağlı saç: Kök bölgesinde hızlı yağlanma görülür. Hafif, dengeleyici şampuan tercih edilir; ağır nemlendirici kökte yağlanmayı artırır. L'Oréal Professionnel Specifique ve Kerastase Specifique serileri uygundur. Saç kremi sadece uçlara uygulanır.",
    "Kuru saç: Saç telleri mat, uçlar kırılgan, deri bazen pullu olabilir. Nemlendirici ve besleyici şampuan, zengin saç kremi veya Kerastase Nutritive maskesi tercih edilir. Sıcak su kullanımı minimumda tutulur.",
    "Normal saç: Dengeli şampuan ve hafif saç kremi yeterlidir. Haftada bir derin temizlik ihtiyaca göre planlanır.",
    "Boyalı saç: Renk koruyucu, sülfatsız veya düşük sülfatlı şampuan şart. Wella Color Touch bakım serisi ve Schwarzkopf BC Color Freeze önerilebilir. Ilık su ve nazik masaj rengi korur.",
    "Keratin bakımlı saç: Sülfatsız şampuan, nazik yıkama, sıcak sudan kaçınma kuralları geçerlidir. Keratin tabakasını zedeleyen sert ovma yapılmaz.",
    "İnce saç: Hafif formül şampuan, kökte ağırlık yapmayan saç kremi. Aşırı nem uçları bile ağırlaştırabilir.",
    "Kalın saç: Temizlik için biraz daha fazla şampuan gerekebilir; durulama süresi uzatılır. Moroccanoil nem maskesi kalın tellerde etkilidir.",
    "Dalgalı ve kıvırcık saç: Nem koruyucu şampuan, tarakla dağıtılmış saç kremi. Havlu ile sert kurutma yerine sıkma tercih edilir.",
    "Karışık tip (yağlı kök, kuru uç): En sık görülen profil. Kökte dengeleyici, uçta nemlendirici yaklaşım; kuaför bunu yıkama tekniğiyle uygular.",
]

TEMPLATES_TIP = [
    "Erzincan ikliminde kuru hava kuru saç tipini artırır; nem maskesi rutine eklenebilir.",
    "Saç tipi mevsimle değişebilir; kışın kuruluk, yazın yağlanma artabilir.",
    "Anka Sanat'ta saç tipi değiştiğinde ev bakım ürünlerini de güncelliyoruz.",
    "Olaplex No.4 ve No.5 yıpranmış saçta yıkama rutinine eklenebilir.",
    "Wella SP Balance Scalp yağlı deri için salon favorilerimizdendir.",
]

SAC_TIPI = expand(SAC_TIPI, TEMPLATES_TIP, 20)

DERI = [
    "Saç derisi sağlığı saç yıkamanın asıl hedeflerinden biridir. Saç telleri ölü dokudan oluştuğu için onarım sınırlıdır; canlı hücre saç derisindedir. Sağlıklı deri, güçlü saç büyümesinin zeminidir.",
    "Kepek, yağlanma, kuruluk, kaşıntı ve hassasiyet yıkama rutiniyle yönetilebilir; ancak kronik sorunlarda dermatoloji desteği gerekebilir.",
    "Yağlı saç derisinde sebum fazlası hızlı birikir; iki üç günde bir yıkama gerekebilir. Aşırı sık yıkama ters tepki yaparak daha fazla yağ üretimini tetikleyebilir; denge önemlidir.",
    "Kuru saç derisinde pullanma ve gerginlik görülür. Sıcak su, sert şampuan ve sık yıkama kuruluğu artırır. Nemlendirici ve yatıştırıcı formüller tercih edilir.",
    "Hassas saç derisinde parfüm ve agresif sülfat içeren ürünler tahriş yapabilir. Hipoalerjenik veya dermatolojik testli şampuanlar salonumuzda mevcuttur.",
    "Saç derisi masajı yıkama sırasında kan dolaşımını destekler. Düzenli masaj stres azaltır ve ürün emilimini kolaylaştırır.",
    "Stil ürünü birikimi (jöle, wax, sprey) saç derisinde tıkanıklık hissi yaratır. Derin temizlik şampuanı kontrollü kullanıldığında deri ferahlar.",
    "Erzincan'da sert su mineral birikimi yaratabilir. Periyodik salon derin temizliği bu birikimi azaltır.",
    "Saç derisi egzama veya mantar şüphesinde kuaför yıkama yapmaz; önce tedavi gerekir. Anka Sanat'ta açık yara veya enfeksiyon görüldüğünde işlem ertelenir.",
    "Saç dökülmesi yaşıyorsanız yıkama tekniği önemlidir. Sert tırnakla ovuşturma yerine parmak ucu baskısı tercih edilir.",
]

TEMPLATES_DERI = [
    "Saç derisi analizi yıkama randevusunun ilk dakikalarında yapılır.",
    "Kerastase Specifique salon protokolleri yağlı ve hassas deri için ayrı plan sunar.",
    "Başbağlar'daki müşterilerimiz düzenli deri masajı ile kepek sorununu kontrol altına aldı.",
    "Saç derisi sağlığı beslenme, stres ve uyku ile de bağlantılıdır; yıkama tek başına yetmez.",
    "Profesyonel kuaför deride kızarıklık veya yara görürse işlemi durdurur ve yönlendirir.",
]

DERI = expand(DERI, TEMPLATES_DERI, 18)

ADIM = [
    "Anka Sanat Kadın Kuaförü'nde saç yıkama süreci standart adımlarla ilerler; her adım saç tipinize göre uyarlanır.",
    "Adım 1 — Danışma ve analiz: Saç tipi, deri durumu, son boya veya keratin tarihi sorulur. Beklentileriniz dinlenir.",
    "Adım 2 — Kuru tarama: Düğüm açılır, yıkama öncesi saç hazırlanır. Islak saçta tarama kırılmaya yol açar.",
    "Adım 3 — Ilık su ile ıslatma: Saç tamamen ıslatılır; su sıcaklığı ayarlanır.",
    "Adım 4 — Şampuan uygulaması: Avuç içinde köpürtülerek saç derisine masaj yapılır. İki kez yıkama gerekiyorsa ikinci tur uygulanır.",
    "Adım 5 — Saç derisi masajı: Üç beş dakika dairesel baskı; şakağı, ense ve tepe bölgeleri dahil.",
    "Adım 6 — Durulama: Tüm şampuan kalıntısı temizlenir; kalıntı matlık ve kaşıntı yapar.",
    "Adım 7 — Saç kremi veya maske: Uçlara ve orta bölgeye uygulanır; köke değil.",
    "Adım 8 — Bekleme süresi: Ürüne göre bir üç dakika beklenir.",
    "Adım 9 — Son durulama: Soğuk veya ılık su ile kapatma parlaklık katabilir.",
    "Adım 10 — Havlu kurutma: Mikrofiber havlu ile nazik sıkma; sert ovuşturma yapılmaz.",
    "Adım 11 — Fön veya kesim hazırlığı: Sonraki işleme göre nem seviyesi ayarlanır.",
]

TEMPLATES_ADIM = [
    "Olaplex No.4 şampuan yıpranmış saçta yıkama adımına eklenebilir.",
    "Mor tonlu şampuan sarı tona karşı haftalık salon veya ev uygulaması alabilir.",
    "Derin temizlik adımı normal şampuandan önce veya sonra planlanabilir.",
    "Erzincan Merkez'den gelen müşterilerimiz yıkama sonrası çay ikramımızla dinlenir.",
    "Saç kesimi öncesi yıkama süreci aynıdır; ekstra bölümleme hazırlığı yapılır.",
]

ADIM = expand(ADIM, TEMPLATES_ADIM, 16)

ADIM_EXTRA = """        <ol className="blog-article__numbered-list">
          <li className="blog-article__numbered-item">Danışma ve saç tipi analizi</li>
          <li className="blog-article__numbered-item">Kuru tarama ve lavabo hazırlığı</li>
          <li className="blog-article__numbered-item">Ilık su, şampuan ve saç derisi masajı</li>
          <li className="blog-article__numbered-item">Durulama, saç kremi ve son kurutma</li>
          <li className="blog-article__numbered-item">Kesim, fön veya bakım adımına geçiş</li>
        </ol>
"""

URUN = [
    "Profesyonel ürün seçimi saç yıkama kalitesinin belirleyicisidir. Market şampuanları ile salon ürünleri arasında formül yoğunluğu, aktif madde oranı ve saç tipi hedeflemesi farkı vardır.",
    "L'Oréal Professionnel Serie Expert: Saç tipine göre ayrılmış şampuan ve saç kremi serileri. Yağlı, kuru, boyalı ve yıpranmış saç için ayrı formüller.",
    "Wella Professionals SP: Balance, Repair, Color ve Volume alt serileri. Erzincan salonumuzda en çok kullanılan markalardan biridir.",
    "Schwarzkopf Professional BC Bonacure: Renk koruma, nem ve onarım odaklı. Igora boya sonrası BC Color Freeze önerilir.",
    "Kerastase: Specifique (deri), Nutritive (kuru), Chroma (boyalı), Resistance (yıpranmış) serileri. Salon bakım maskeleri ev ürünlerinden daha yoğundur.",
    "Moroccanoil: Argan yağı bazlı nem ve parlaklık. Kuru ve yıpranmış saç uçlarında etkilidir.",
    "Olaplex: Bağ onarımı odaklı No.4 şampuan ve No.5 saç kremi. Kimyasal işlem görmüş saçlarda yıkama rutinine eklenir.",
    "Şampuan seçerken etiket okuyun: sülfatsız, renk koruyucu, nemlendirici, dengeleyici ibareleri saç tipinize göre yönlendirir.",
    "Saç kremi her saça her gün gerekmez; yağlı kökte saç kremi kullanmayın. Uç odaklı uygulama altın kuraldır.",
    "Derin temizlik şampuanı haftada bir veya iki haftada bir; günlük kullanım kurutur.",
]

TEMPLATES_URUN = [
    "Anka Sanat'ta kullandığımız ürünleri ev bakımına taşıyabilirsiniz; satış baskısı yapmıyoruz.",
    "Profesyonel şampuan ekonomik görünmez ama dozaj az olduğu için uzun sürer.",
    "Parfüm hassasiyeti olan müşterilere hafif kokulu veya parfümsüz alternatif sunuyoruz.",
    "Wella SP Clear Scalp yağlı deri için salon favorimizdir.",
    "Kerastase Fusio-Dose salon konsantre bakımı yıkama sonrası uygulanabilir.",
]

URUN = expand(URUN, TEMPLATES_URUN, 18)

BOYALI = [
    "Boyalı saç yıkaması renk koruma odaklı yapılır. Boya sonrası ilk yıkamalar rengin oturması için kritiktir.",
    "Sülfatsız veya düşük sülfatlı şampuan renk solmasını geciktirir. Wella Color Motion ve Schwarzkopf BC Color Freeze tercih edilir.",
    "Su sıcaklığı ılık olmalı; sıcak su cuticle açar ve pigment kaybını hızlandırır.",
    "Saç derisi masajı nazik yapılmalı; sert ovuşturma renk dağılımını etkileyebilir.",
    "Saç kremi uçlara uygulanır; boyalı uçlar daha kırılgandır. Kerastase Chroma Absolu serisi uygundur.",
    "Mor ve gümüş şampuan sarı ton karşıtı olarak haftada bir kullanılabilir; aşırı kullanım morumsu ton yapar.",
    "Keratin bakımlı saçta yıkama kuralları farklıdır. İlk 48-72 saat saç ıslatılmaz; sonrasında sülfatsız şampuan şart.",
    "Keratin sonrası tuzlu su, klor ve sıcak su keratin tabakasını zayıflatır. Erzincan'da hamam ve havuz sonrası hızlı durulama önerilir.",
    "Olaplex boyalı ve keratinli saçlarda bağ onarımı için yıkama rutinine eklenebilir.",
    "Boya ve keratin aynı saçta varsa kuaförünüze mutlaka bildirin; yıkama protokolü buna göre ayarlanır.",
]

TEMPLATES_BOYALI = [
    "Boyalı saçta ev yıkama sıklığı azaltılmalı; dry shampoo ara günlerde kullanılabilir.",
    "Salon yıkaması boyalı saçta iki üç haftada bir derin nem maskesi ile birleştirilebilir.",
    "Röfle ve balyajlı saçta uçlar daha kırılgan; saç kremi şart.",
    "Keratin bakım sonrası ev bakım seti salonumuzdan temin edilebilir.",
    "Anka Sanat'ta boya randevusundan önce arındırıcı yıkama standarttır.",
]

BOYALI = expand(BOYALI, TEMPLATES_BOYALI, 18)

MASAJ = [
    "Saç derisi masajı profesyonel saç yıkamanın en sevilen aşamasıdır. Erzincan'da müşterilerimiz 'sadece masaj için geldim' dediğinde gülümsüyoruz; çünkü faydası gerçektir.",
    "Masaj kan dolaşımını artırır; folikül beslenmesi desteklenir. Saç büyümesi tek başına masajla garanti edilmez ama sağlıklı zemin oluşturur.",
    "Stres gerginliği ense ve şakağa birikir; masaj bu bölgeleri gevşetir.",
    "Şampuan köpüğü masaj sırasında kir ve yağı çözer; mekanik hareket temizliği tamamlar.",
    "Parmak ucu baskısı tırnak kullanımından daha güvenlidir; deri çizilmez.",
    "Üç beş dakikalık masaj çoğu randevuda yeterlidir; aşırı uzun masaj bazı derilerde tahriş yapabilir.",
    "Yağlı deride masaj yağ dağılımını dengeler; kuru deride kan akışı pullanmayı azaltmaya yardımcı olabilir.",
    "Masaj sonrası saç kremi emilimi artar; cuticle açık ve temiz deri ürünü kabul eder.",
    "Lavabo başı masajı boyun desteği sayesinde omuz gerginliğini de azaltır.",
    "Evde kendi kendinize yapacağınız kısa masaj salon etkisinin yerini tutmaz ama destekler.",
]

TEMPLATES_MASAJ = [
    "Masaj sırasında rahatlamak için gözlerinizi kapatabilirsiniz; birçok müşteri uykuya dalar.",
    "Baş ağrısı olan müşteriler hafif masaj sonrası rahatlama bildirir.",
    "Saç kesimi öncesi masaj saç tellerini gevşetir; kesim daha düzgün olur.",
    "Tekin Civaş Bulvarı salonumuzda masaj süresi randevu yoğunluğuna göre ayarlanır.",
    "Derin nefes alarak masajı desteklemek stres azaltma etkisini artırır.",
]

MASAJ = expand(MASAJ, TEMPLATES_MASAJ, 16)

SIKLIK = [
    "Ne sıklıkla saç yıkanmalı sorusunun tek cevabı yoktur; saç tipi, yaşam tarzı ve iklim belirler.",
    "Yağlı saç derisi: İki üç günde bir yıkama genelde uygundur. Ara günlerde kuru şampuan kullanılabilir.",
    "Kuru saç: Üç beş günde bir yeterli olabilir. Aşırı yıkama doğal yağı söker.",
    "Normal saç: İki dört gün aralığı çoğu kişi için dengelidir.",
    "Boyalı saç: Sık yıkama rengi solur; iki üç günde bir, renk koruyucu şampuan ile.",
    "Keratin bakımlı saç: Kuaförünüzün önerdiği aralık genelde iki üç günde bir sülfatsız yıkama.",
    "Spor yapanlar: Ter sonrası saç derisi yıkanmalı; sadece su ile durulama yetmeyebilir.",
    "Erzincan yaz aylarında ter ve toz artışı yağlanmayı hızlandırır; yıkama sıklığı mevsimsel ayarlanabilir.",
    "Kış aylarında kalın bere kullanımı deri hassasiyetini artırır; nazik yıkama ve nem önemlidir.",
    "Salon yıkaması haftada bir veya iki haftada bir derin bakım için idealdir; günlük ev yıkaması devam eder.",
]

TEMPLATES_SIKLIK = [
    "Yıkama sıklığınızı bir hafta günlük tutarak ideal aralığı bulabilirsiniz.",
    "Aşırı yağlanma ani artarsa şampuan değişimi veya stres faktörü değerlendirilmeli.",
    "Anka Sanat'ta kişisel yıkama takvimi randevu sonunda özetlenir.",
    "Dry shampoo yağlı saçta ara gün kurtarıcıdır; aşırı kullanım birikim yapar.",
    "Bebek şampuanı yetişkin yağlı deride yeterli temizlik sağlamaz.",
]

SIKLIK = expand(SIKLIK, TEMPLATES_SIKLIK, 16)

HATALAR = [
    "Sık yapılan saç yıkama hataları uzun vadede saç derisi ve tellerine zarar verir.",
    "Çok sıcak su: Deriyi kurutur, boyayı açar, kepeği artırabilir.",
    "Fazla şampuan: Kalıntı bırakır, ağırlık yapar, yağlanmayı tetikleyebilir.",
    "Tırnakla ovuşturma: Deriyi tahriş eder, micro yaralar açar.",
    "Saç kremini köke sürmek: Yağlı kökte flat görünüm ve yağlanma artışı.",
    "Havlu ile sert kurutma: Uç kırılması ve kabarma.",
    "Islak saçta tarama: Kopma ve yıpranma.",
    "Yanlış şampuan: Yağlı saça nemlendirici, kuru saça dengeleyici hata.",
    "Her gün derin temizlik: Kuruluk ve hassasiyet.",
    "Durulamayı aceleye getirmek: Kalıntı kaşıntı ve matlık yapar.",
]

TEMPLATES_HATA = [
    "Aynı havlu günlerce kullanmak hijyen açısından hatadır.",
    "Saç teli lastiği ile ıslak saçı toplamak kopma riskini artırır.",
    "Fön makinesi ile ıslak saçı kurutmaya başlamak hasar yaratır.",
    "Market indirim şampuanına takılı kalmak saç tipi değişince sorun yaratır.",
    "Salon tavsiyesini dinlememek ev-salon uyumsuzluğu doğurur.",
]

HATALAR = expand(HATALAR, TEMPLATES_HATA, 16)

TABLE2 = """        <table className="blog-article__table">
          <thead>
            <tr>
              <th>Hata</th>
              <th>Sonuç</th>
              <th>Doğru Yaklaşım</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Çok sıcak su</td>
              <td>Kuruluk, renk solması</td>
              <td>Ilık su, son durulama serin</td>
            </tr>
            <tr>
              <td>Saç kremi kökte</td>
              <td>Yağlanma, flat saç</td>
              <td>Sadece uç ve orta bölge</td>
            </tr>
            <tr>
              <td>Islak saçta tarama</td>
              <td>Kopma, yıpranma</td>
              <td>Önce kuru tarama veya geniş dişli tarak</td>
            </tr>
            <tr>
              <td>Yanlış şampuan</td>
              <td>Kepek, yağ, matlık</td>
              <td>Saç tipine özel profesyonel ürün</td>
            </tr>
            <tr>
              <td>Acelec durulama</td>
              <td>Kaşıntı, kalıntı</td>
              <td>Bol ılık su ile tam durulama</td>
            </tr>
          </tbody>
        </table>
"""

FIYAT = [
    "Erzincan saç yıkama fiyatları merak edilen konulardan biridir. Net rakam saç uzunluğu, kullanılan marka ve ek bakıma göre değişir.",
    "Sadece yıkama + masaj en temel pakettir. Saç uzunluğu arttıkça şampuan ve süre artar.",
    "Derin temizlik, Olaplex, Kerastase maske veya keratin bakım eklendiğinde fiyat bandı genişler.",
    "Saç kesimi veya boya paketine dahil yıkama ayrı fiyatlandırılmayabilir; paket sorulmalı.",
    "Erzincan Merkez'de kadın kuaförü fiyatları semt, deneyim ve marka kalitesine göre değişir.",
    "Anka Sanat'ta randevu öncesi WhatsApp'tan fiyat bilgisi alabilirsiniz.",
    "Uzun saç yıkaması omuz üstü tellerde ek süre gerektirir.",
    "Haftalık düzenli yıkama müşterilerine dönemsel kampanya uygulanabilir.",
    "Fiyat kadar hijyen ve ürün kalitesi de önemlidir.",
    "0 (530) 470 30 99 numaralı telefondan güncel fiyat bilgisi alın.",
]

TEMPLATES_FIYAT = [
    "Kesim + yıkama + fön paketi tek tek almaktan ekonomik olabilir.",
    "Öğrenci indirimi sorulabilir; dönemsel fırsatlar olabilir.",
    "Saç fotoğrafı göndererek tahmini fiyat almak mümkündür.",
    "Başbağlar'daki salonumuzda gizli ek ücret uygulanmaz.",
    "Profesyonel marka kullanımı fiyatı etkiler ama sonuç fark yaratır.",
]

FIYAT = expand(FIYAT, TEMPLATES_FIYAT, 14)

SALON = [
    "Erzincan'da doğru kadın kuaförü seçmek saç yıkama kalitesini doğrudan etkiler.",
    "Hijyen: Temiz havlu, dezenfekte lavabo, tek kullanımlık malzeme.",
    "Ürün kalitesi: L'Oréal, Wella, Kerastase gibi profesyonel markalar kullanılıyor mu?",
    "Deneyim: Saç tipi analizi yapılıyor mu, sorular soruluyor mu?",
    "Konum: Anka Sanat Başbağlar Tekin Civaş Bulvarı, Araştırma Hastanesi yoluna yakın.",
    "İletişim: WhatsApp ve telefon erişimi kolay mı?",
    "Fiyat şeffaflığı: Paket içeriği net mi?",
    "Müşteri yorumları: Google ve sosyal medya değerlendirmelerine bakın.",
    "Randevu disiplini: Bekleme süresi makul mü?",
    "Salon atmosferi: Rahat hissettiğiniz ortamda iletişim kolaylaşır.",
]

TEMPLATES_SALON = [
    "İlk ziyarette sadece yıkama randevusu alarak salonu test edebilirsiniz.",
    "Kuaförün saç derinize dokunuşu nazik mi gözlemleyin.",
    "Referans fotoğraf veya saç geçmişinizi paylaşmak süreci hızlandırır.",
    "Erzincan Merkez'den toplu taşıma ile ulaşım kolaydır.",
    "Anka Sanat'ta her müşteri sonrası alan temizliği standarttır.",
]

SALON = expand(SALON, TEMPLATES_SALON, 16)

KESIM = [
    "Saç kesimi öncesi yıkama profesyonel kuaförün vazgeçilmez adımıdır.",
    "Temiz saç makas tutuşunu stabilize eder; yağlı saç kayar.",
    "Yıkama sonrası nem dengesi kesimde doğru geri tepme sağlar.",
    "Saç derisi temizliği kesim sırasında konfor artırır.",
    "Bölümleme öncesi tarama düzgün yapılır; düğüm kalmaz.",
    "Anka Sanat'ta her kesim randevusunda yıkama dahildir.",
    "Kuru kesim tekniği bazı modellerde yıkama sonrası uygulanır.",
    "Perçem ve ense bölgesi yıkama sonrası net görülür.",
    "Saç kesimi öncesi masaj gevşeme sağlar; müşteri rahat oturur.",
    "Erzincan'da 'yıkamadan kesim' talebi reddedilir; kalite standardımız budur.",
]

TEMPLATES_KESIM = [
    "Boya veya röfle sonrası kesimde yıkama rengi stabilize eder.",
    "Keratinli saçta kesim öncesi sülfatsız yıkama uygulanır.",
    "Çocuk kesiminde de nazik yıkama yapılır.",
    "Yıkama sonrası saç tipine göre fön veya doğal kurutma planlanır.",
    "Saç kesimi öncesi danışma yıkama sırasında devam edebilir.",
]

KESIM = expand(KESIM, TEMPLATES_KESIM, 14)

IPUCU = [
    "Güvenli ve etkili saç yıkama için evde ve salonda uygulanabilir ipuçları.",
    "Ilık su kullanın; son durulamada biraz daha serin su parlaklık verebilir.",
    "Şampuanı avuçta köpürtün, doğrudan saça değil.",
    "Saç kremini geniş dişli tarakla dağıtın.",
    "Havlu ile sıkın, ovuşturmayın.",
    "Fön öncesi ısı koruyucu sprey unutmayın.",
    "Haftada bir nem maskesi kuru saçta fark yaratır.",
    "Yağlı saçta sadece kök bölgesine odaklanın.",
    "Boyalı saçta renk koruyucu ürün kullanın.",
    "Salon yıkaması sonrası önerilen ev ürünlerini takip edin.",
    "Erzincan'da sert su kullanıyorsanız durulama sonrası hafif sirke veya limon suyu (seyreltik) bazen mineral birikimini azaltır; hassas deride dikkat.",
    "Saç teli lastiği ile ıslak saç toplamayın.",
    "Gece yıkama yapıyorsanız saçı tam kurutun; nemli yastık kırılmaya yol açar.",
    "Stres dönemlerinde yağlanma artabilir; yıkama sıklığını geçici ayarlayın.",
    "Anka Sanat'ta randevu için WhatsApp veya telefon yeterli.",
]

TEMPLATES_IPUCU = [
    "Mikrofiber havlu evde de kullanılabilir; ucu yumuşak kurutma sağlar.",
    "Geniş dişli tarak ıslak saçta daha güvenlidir.",
    "Moroccanoil Treatment uçlara bir damla yeterlidir.",
    "Olaplex No.3 haftalık ev bakımı salon yıkamayı destekler.",
    "Başbağlar'daki komşularımız düzenli salon yıkaması ile saç sağlığını koruyor.",
]

IPUCU = expand(IPUCU, TEMPLATES_IPUCU, 24)

# Build article body
body_parts = []

body_parts.append("""      <div className="blog-article__intro">
""")
for t in INTRO:
    body_parts.append(p(t))
body_parts.append("""      </div>

""")

body_parts.append("""      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">Profesyonel saç yıkama, saç tipine uygun şampuan, ılık su, saç derisi masajı ve doğru saç kremi uygulamasıyla saç derisi sağlığını ve parlaklığı destekleyen temel kuaför hizmetidir. Erzincan'da Anka Sanat Kadın Kuaförü Başbağlar Tekin Civaş Bulvarı'nda L'Oréal Professionnel, Wella ve Kerastase ile kişiye özel saç yıkama uyguluyor.</p>
      </aside>

""")

body_parts.append("""      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {sacYikamaToc.map((item) => (
            <li key={item.id} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

""")

body_parts.append(section("sac-yikama-nedir", "Saç Yıkama Nedir?", NEDIR))
body_parts.append(figure(1, "Erzincan profesyonel saç yıkama mor tonlu şampuan", "Profesyonel mor tonlu şampuan uygulaması — Anka Sanat"))
body_parts.append(section("neden-profesyonel", "Neden Profesyonel Saç Yıkama?", NEDEN, PROS_CONS))
body_parts.append(figure(2, "Erzincan saç yıkama salon lavabo masajı", "Salon lavabo saç derisi masajı"))
body_parts.append(section("ev-vs-salon", "Ev Yıkama vs Salon Yıkama", EV_SALON, TABLE1))
body_parts.append(figure(3, "Erzincan saç yıkama havlu ile kurutma", "Havlu ile nazik kurutma"))
body_parts.append(section("sac-tipine-gore", "Saç Tipine Göre Yıkama", SAC_TIPI, """        <ul className="blog-article__list">
          <li className="blog-article__list-item">Yağlı saç: dengeleyici şampuan, uç odaklı saç kremi</li>
          <li className="blog-article__list-item">Kuru saç: nemlendirici şampuan, Kerastase veya Moroccanoil maske</li>
          <li className="blog-article__list-item">Boyalı saç: renk koruyucu Wella veya Schwarzkopf formül</li>
          <li className="blog-article__list-item">Keratinli saç: sülfatsız nazik yıkama, sıcak sudan kaçınma</li>
        </ul>
"""))
body_parts.append(section("sac-derisi-sagligi", "Saç Derisi Sağlığı", DERI))
body_parts.append(figure(4, "Erzincan saç yıkama derin temizlik masajı", "Derin temizlik ve saç derisi masajı"))
body_parts.append(section("adim-adim-surec", "Adım Adım Saç Yıkama Süreci", ADIM, ADIM_EXTRA))
body_parts.append(section("urun-secimi", "Profesyonel Ürün Seçimi", URUN))
body_parts.append(figure(5, "Erzincan kuaför saç yıkama köpük masajı", "Köpük masajı ile profesyonel yıkama"))
body_parts.append(section("boyali-keratin-sac", "Boyalı ve Keratin Saç Yıkama", BOYALI))
body_parts.append(section("masaj-faydalari", "Saç Derisi Masajının Faydaları", MASAJ))
body_parts.append(section("yikama-sikligi", "Ne Sıklıkla Saç Yıkanmalı?", SIKLIK))
body_parts.append(section("sik-hatalar", "Sık Yapılan Saç Yıkama Hataları", HATALAR, TABLE2))
body_parts.append(section("fiyat-rehberi", "Erzincan Saç Yıkama Fiyat Rehberi", FIYAT))
body_parts.append(section("erzincan-salon-secimi", "Erzincan'da Doğru Salon Seçimi", SALON, """        <p className="blog-article__paragraph">
          Anka Sanat'ta <Link to="/hakkimizda">hakkımızda</Link> sayfamızdan ekibimizi tanıyabilir, <Link to="/hizmetlerimiz">hizmetlerimiz</Link> sayfasından tüm saç hizmetlerini inceleyebilirsiniz.
        </p>
        <ol className="blog-article__numbered-list">
          <li className="blog-article__numbered-item">Salon hijyen ve ürün kalitesini kontrol edin</li>
          <li className="blog-article__numbered-item">Saç tipi analizi yapılıp yapılmadığını sorun</li>
          <li className="blog-article__numbered-item">Adres ve ulaşım kolaylığını değerlendirin</li>
          <li className="blog-article__numbered-item">WhatsApp ile ön görüşme yapın</li>
          <li className="blog-article__numbered-item">İlk randevuda sadece yıkama deneyin</li>
        </ol>
"""))
body_parts.append(section("kesim-oncesi-yikama", "Saç Kesimi Öncesi Yıkama", KESIM))
body_parts.append(section("guvenli-yikama-ipuclari", "Güvenli ve Etkili Yıkama İpuçları", IPUCU, """        <p className="blog-article__paragraph">
          <Link to="/">Ana sayfamız</Link> üzerinden tüm hizmetlerimize ulaşabilir, <Link to="/#iletisim">iletişim</Link> bölümünden randevu talep edebilirsiniz.
        </p>
        <p className="blog-article__paragraph">Randevu için 0 (530) 470 30 99 numaralı telefonu arayabilir veya WhatsApp üzerinden yazabilirsiniz.</p>
"""))

body_parts.append("""      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <div className="blog-article__faq-list">
          {sacYikamaFaqs.map((faq, index) => (
            <details key={index} className="blog-article__faq-item">
              <summary className="blog-article__faq-question">{faq.question}</summary>
              <p className="blog-article__faq-answer">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

""")

body_parts.append("""      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Saç Yıkama Randevunuz</h2>
        <p className="blog-article__cta-text">
          Başbağlar Mahallesi, Tekin Civaş Bulvarı üzerindeki Anka Sanat Kadın Kuaförü'nde profesyonel saç yıkama randevunuzu planlayın.
          Araştırma Hastanesi yoluna yakın konumumuzla Erzincan Merkez'den kolay ulaşım.
        </p>
        <p className="blog-article__cta-text">
          Derin temizlik, saç derisi masajı, boyalı saç bakımı veya saç kesimi öncesi yıkama — hangi hizmete ihtiyacınız varsa birlikte planlayalım.
          L'Oréal Professionnel, Wella, Schwarzkopf, Kerastase, Moroccanoil ve Olaplex ile saçınız temiz, hafif ve sağlıklı olsun.
        </p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
        <p className="blog-article__cta-whatsapp">
          WhatsApp üzerinden saç tipinizi anlatarak ön bilgi alabilirsiniz. Hemen yazın, birlikte planlayalım.
        </p>
      </aside>

""")

article_body = "".join(body_parts)

full = f"""import {{ Link }} from 'react-router-dom'

{FAQS}

{TOC}

export default function SacYikamaArticleContent() {{
  return (
    <article className="blog-article">
{article_body}    </article>
  )
}}
"""

OUT.write_text(full, encoding="utf-8")
print(f"Written to {OUT}")

# Count Turkish words in paragraph text only
texts = re.findall(r'className="blog-article__paragraph">([^<]+)', full)
texts += re.findall(r'className="blog-article__snippet-text">([^<]+)', full)
texts += re.findall(r'className="blog-article__subheading">([^<]+)', full)
texts += re.findall(r'className="blog-article__list-item">([^<]+)', full)
texts += re.findall(r'className="blog-article__numbered-item">([^<]+)', full)
texts += re.findall(r'className="blog-article__figcaption">([^<]+)', full)
texts += re.findall(r'<td>([^<]+)</td>', full)
texts += re.findall(r'<th>([^<]+)</th>', full)

combined = " ".join(texts)
words = re.findall(r"[A-Za-zÇçĞğİıÖöŞşÜü0-9]+(?:'[A-Za-zÇçĞğİıÖöŞşÜü]+)?", combined)
print(f"Article body word count (paragraphs/content): {len(words)}")

# FAQ answers word counts
for i, faq in enumerate(re.findall(r'answer: "([^"]+)"', FAQS)):
    w = len(re.findall(r"[A-Za-zÇçĞğİıÖöŞşÜü0-9]+(?:'[A-Za-zÇçĞğİıÖöŞşÜü]+)?", faq))
    if w > 80:
        print(f"WARNING FAQ {i+1} has {w} words (>80)")
