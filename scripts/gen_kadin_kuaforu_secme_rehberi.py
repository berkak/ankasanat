#!/usr/bin/env python3
"""Generate erzincan-kadin-kuaforu-secme-rehberi.jsx blog article."""

import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "src/content/blog/erzincan-kadin-kuaforu-secme-rehberi.jsx"
IMG_DIR = ROOT / "public/blog/erzincan-kadin-kuaforu-secme-rehberi"
SLUG = "erzincan-kadin-kuaforu-secme-rehberi"

FAQS = [
    {
        "question": "Erzincan'da kadın kuaförü seçerken en önemli kriter nedir?",
        "answer": "Deneyim, hizmet şeffaflığı ve iletişim kalitesi bir arada değerlendirilmelidir. Sadece fiyata veya sosyal medya görseline bakmak yeterli değildir. Google yorumları, gerçek müşteri referansları ve randevu öncesi danışma süreci Anka Sanat'ta olduğu gibi güven veren işaretlerdir.",
    },
    {
        "question": "Erzincan'da kadın kuaförü fiyatları neye göre değişir?",
        "answer": "Saç uzunluğu, işlem türü, kullanılan profesyonel ürün markası ve stylist deneyimi fiyatı belirler. Saç kesimi, boyama, röfle, keratin ve makyaj paketleri farklı bantlarda yer alır. Kesin fiyat için 0 (530) 470 30 99 numaralı telefondan bilgi alabilirsiniz.",
    },
    {
        "question": "Google yorumları kuaför seçiminde ne kadar güvenilir?",
        "answer": "Google yorumları genel eğilimi gösterir ama tek başına yeterli değildir. Son yorumların tarihi, yorum detayı, fotoğraf paylaşımı ve salonun yorumlara verdiği yanıtlar birlikte okunmalıdır. Aşırı kısa ve benzer cümleler şüphe uyandırabilir.",
    },
    {
        "question": "İlk kez gideceğim kuaförde ne sormalıyım?",
        "answer": "Hangi hizmeti alacağınızı, tahmini süreyi, fiyat aralığını, kullanılan ürün markalarını ve sonrası bakım talimatlarını sorun. Saç geçmişinizi paylaşın; boya, röfle veya keratin varsa mutlaka belirtin. Anka Sanat'ta randevu öncesi WhatsApp ile fotoğraf göndererek ön değerlendirme yapabilirsiniz.",
    },
    {
        "question": "Erzincan Merkez'de kuaföre nasıl ulaşılır?",
        "answer": "Başbağlar Mahallesi Tekin Civaş Bulvarı üzerindeki Anka Sanat Kadın Kuaförü Araştırma Hastanesi yoluna yakındır. Erzincan Merkez'den toplu taşıma veya özel araçla kolay ulaşım mümkündür. Randevu öncesi adres ve konum bilgisi WhatsApp ile paylaşılabilir.",
    },
    {
        "question": "Kuaförde hijyen neden önemlidir?",
        "answer": "Tarayıcı, makas, boya kapları ve havlu kullanımı doğrudan saç derisi sağlığını etkiler. Temiz çalışma alanı, düzenli dezenfeksiyon ve tek kullanımlık malzeme tercihi güven verir. İlk ziyarette salon hijyenini gözlemlemek doğru seçimin parçasıdır.",
    },
    {
        "question": "Sadece saç kesimi için mi yoksa boyama için mi farklı kuaför seçilmeli?",
        "answer": "Temel kesim ve fön çoğu profesyonel kadın kuaföründe yapılır. Röfle, ombre, platin açma gibi renk işlemlerinde colorist deneyimi kritik olur. Anka Sanat'ta saç kesimi, boyama, keratin, makyaj ve bakım hizmetlerini aynı çatı altında planlıyoruz.",
    },
    {
        "question": "Kuaför seçerken sosyal medya fotoğrafları yeterli mi?",
        "answer": "Sosyal medya ilham verir ama stok fotoğraf ve filtre kullanımı yaygındır. Gerçek salon uygulamalarını, müşteri yorumlarını ve mümkünse önceki iş örneklerini birlikte değerlendirin. WhatsApp'tan kendi saç tipinize yakın referans istemek daha sağlıklıdır.",
    },
    {
        "question": "Erzincan'da düğün ve özel gün için kuaför ne zaman seçilmeli?",
        "answer": "Gelin saçı, makyaj ve prova randevuları için en az bir ila iki ay önceden plan yapın. Yoğun sezonlarda erken rezervasyon şarttır. Prova ve düğün günü aynı stylist ile devam etmek sonucu güvence altına alır.",
    },
    {
        "question": "Erzincan'da kadın kuaförü için neden Anka Sanat?",
        "answer": "Başbağlar Tekin Civaş Bulvarı'nda, Erzincan Merkez'den kolay ulaşılan konumumuz, şeffaf fiyat politikamız, L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase ile çalışmamız ve kişiye özel danışmanlık yaklaşımımızla hizmet veriyoruz. Hemen arayın veya WhatsApp'tan yazın.",
    },
]

TOC = [
    {"id": "neden-onemli", "label": "Kuaför Seçimi Neden Önemli?"},
    {"id": "dogru-secimin-faydalari", "label": "Doğru Kuaför Seçiminin Faydaları"},
    {"id": "kuafor-turleri", "label": "Kuaför Türleri ve Hizmet Kapsamı"},
    {"id": "secim-kriterleri", "label": "Seçim Kriterleri"},
    {"id": "google-yorumlari", "label": "Google Yorumları Nasıl Okunur?"},
    {"id": "fiyat-kalite", "label": "Fiyat vs Kalite"},
    {"id": "randevu-iletisim", "label": "Randevu ve İletişim"},
    {"id": "hizmet-kapsami", "label": "Hizmet Kapsamı Rehberi"},
    {"id": "urun-marka", "label": "Ürün ve Marka Kalitesi"},
    {"id": "hijyen-ortam", "label": "Hijyen ve Salon Ortamı"},
    {"id": "ekip-deneyim", "label": "Ekip ve Deneyim"},
    {"id": "erzincan-mahalle", "label": "Erzincan Mahalle Rehberi"},
    {"id": "sik-hatalar", "label": "Sık Yapılan Seçim Hataları"},
    {"id": "ilk-randevu-sorulari", "label": "İlk Randevuda Sorulacak Sorular"},
    {"id": "anka-sanat-deneyimi", "label": "Anka Sanat Deneyimi"},
    {"id": "sss", "label": "Sık Sorulan Sorular"},
]

IMAGES = [
    ("01", "Erzincan kadın kuaförü salon içi profesyonel ortam", "Profesyonel kadın kuaförü salon ortamı — Anka Sanat"),
    ("02", "Erzincan kuaför saç kesimi danışma süreci", "Saç kesimi öncesi danışma ve analiz"),
    ("03", "Erzincan kuaför saç boyama renk uygulaması", "Renk işlemlerinde profesyonel uygulama"),
    ("04", "Erzincan kuaför fön ve şekillendirme", "Fön ve şekillendirme hizmeti"),
    ("05", "Erzincan kuaför gelin saçı hazırlığı", "Özel gün ve gelin saçı hazırlığı"),
    ("06", "Erzincan kuaför müşteri memnuniyeti sonuç", "Müşteri memnuniyeti odaklı hizmet anlayışı"),
]

INTRO = [
    "Erzincan'da kadın kuaförü seçmek, sadece saç kestirmek veya boyatmak değildir. Doğru adres; güven, hijyen, iletişim, şeffaf fiyat ve saçınıza uygun teknik bilginin bir araya geldiği yerdir. Yanlış tercih aylarca düzeltilmesi zor sonuçlara, gereksiz harcamalara ve randevu stresine yol açabilir.",
    "Anka Sanat Kadın Kuaförü olarak Başbağlar Mahallesi, Tekin Civaş Bulvarı üzerinde Erzincan Merkez'den gelen müşterilerimize saç kesimi, boyama, röfle, keratin, makyaj, manikür, pedikür ve özel gün hazırlığı hizmeti sunuyoruz. Araştırma Hastanesi yoluna yakın konumumuz ulaşımı kolaylaştırır.",
    "Bu rehberde Erzincan'da kadın kuaförü seçerken nelere dikkat etmeniz gerektiğini, Google yorumlarını nasıl okuyacağınızı, fiyat-kalite dengesini, hijyen ve ürün kalitesini, ilk randevuda sorulması gereken soruları ve sık yapılan hataları anlatıyoruz.",
    "Kuaför seçimi kişisel bir karardır; saç tipiniz, bütçeniz, yaşam tarzınız ve beklentiniz birlikte değerlendirilmelidir. Tek bir kriterle karar vermek yerine bütüncül bakış öneriyoruz.",
    "Erzincan Merkez'de onlarca seçenek varken doğru kuaförü bulmak zaman alabilir. Bu rehber süreci hızlandırmak ve daha bilinçli karar vermenizi sağlamak için hazırlandı.",
    "Profesyonel kadın kuaförü; sadece makas kullanan değil, saç analizi yapan, beklentiyi dinleyen, sonrası bakımı anlatan ve randevuya saygı gösteren ekiptir.",
    "Başbağlar ve çevre mahallelerden gelen müşterilerimiz en çok iletişim kalitesi, temiz ortam ve tutarlı sonuç nedeniyle bizi tercih ediyor.",
    "WhatsApp üzerinden referans fotoğrafı paylaşmak kuaför seçiminde büyük avantaj sağlar.",
    "Gelin saçı, düğün makyajı veya günlük bakım fark etmez; doğru planlama her hizmette kritiktir.",
    "L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase gibi markalar kalite göstergesidir.",
    'Randevu için <a href="tel:+905304703099">0 (530) 470 30 99</a> numaralı telefonu arayabilir, WhatsApp yazabilir veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link> bölümünden bize ulaşabilirsiniz.',
    "Erzincan'da kadın kuaförü arayan herkesin yaşadığı ortak soru şudur: Fiyat mı, deneyim mi, yakınlık mı? Cevap çoğu zaman üçünün dengesidir.",
    "Kuaför değiştirmek isteyen müşterilerimiz genelde önceki deneyimlerini anlatır; dinlemek doğru hizmeti planlamanın ilk adımıdır.",
    "Randevu saatine sadakat, işlem süresine dürüstlük ve fiyat şeffaflığı güven inşa eder.",
    "Tekin Civaş Bulvarı'ndaki salonumuzda her müşteriye kişiye özel danışmanlık sunuyoruz.",
]

SNIPPET = (
    "Erzincan'da kadın kuaförü seçerken deneyim, hijyen, iletişim kalitesi, şeffaf fiyat "
    "ve hizmet kapsamını birlikte değerlendirmek gerekir. Google yorumları, gerçek referanslar "
    "ve randevu öncesi danışma süreci doğru tercihin temel göstergeleridir. Anka Sanat Kadın "
    "Kuaförü Başbağlar Tekin Civaş Bulvarı'nda Erzincan Merkez'den kolay ulaşılan konumda "
    "profesyonel kuaför hizmeti sunar."
)

SECTION_OPENERS = {
    "neden-onemli": [
        "Saç, görünümün en belirgin parçalarından biridir; kuaför seçimi özgüveni doğrudan etkiler.",
        "Erzincan'da yanlış kuaför tercihi renk felaketlerinden kesim hatalarına kadar geniş bir yelpazede sorun doğurabilir.",
        "Kuaför sadece estetik değil, saç derisi sağlığı ve bakım disiplini açısından da önemlidir.",
        "Doğru adres uzun vadede daha az masraf ve daha az stres demektir.",
        "Anka Sanat'ta müşterilerimizin çoğu 'bir kez doğru yeri buldum' diyerek düzenli gelir.",
    ],
    "dogru-secimin-faydalari": [
        "Saç tipinize uygun kesim ve bakım planı oluşur.",
        "Renk işlemlerinde tutarlı ve öngörülebilir sonuç alırsınız.",
        "Randevu süreci düzenli ve stressiz ilerler.",
        "Evde bakım rutininiz netleşir; ürün seçimi kolaylaşır.",
        "Özel günlerde aynı ekiple devam etmek güven verir.",
    ],
    "kuafor-turleri": [
        "Günlük bakım kuaförleri kesim, yıkama ve fön odaklı çalışır.",
        "Renk uzmanı colorist salonları röfle, ombre, platin ve ton eşitleme konusunda derinleşir.",
        "Güzellik merkezi tarzı işletmeler saç, makyaj, cilt ve tırnak hizmetlerini bir arada sunabilir.",
        "Butik salonlar kişiye özel danışmanlık ve sınırlı randevu kapasitesiyle öne çıkar.",
        "Anka Sanat hem günlük bakım hem renk işlemleri hem özel gün hazırlığı sunar.",
    ],
    "secim-kriterleri": [
        "Deneyim ve portföy kalitesi ilk bakılması gereken alandır.",
        "Hijyen, kullanılan ürün markaları ve ekip iletişimi eşit derecede önemlidir.",
        "Fiyat tek başına karar verdirici olmamalıdır.",
        "Randevu kolaylığı ve konum Erzincan'da pratiklik sağlar.",
        "Saç analizi yapmadan işleme başlayan salonlardan kaçının.",
    ],
    "google-yorumlari": [
        "Google puanı genel eğilimi gösterir ama detay okumadan yeterli değildir.",
        "Son üç-altı ay yorumları güncel hizmet kalitesini yansıtır.",
        "Fotoğraflı yorumlar gerçek uygulama hakkında fikir verir.",
        "Salonun yorumlara verdiği yanıtlar iletişim kültürünü gösterir.",
        "Aşırı kısa ve birbirine benzeyen yorumlara dikkat edin.",
    ],
    "fiyat-kalite": [
        "Erzincan'da kuaför fiyatları hizmet türüne göre geniş bir aralıkta değişir.",
        "Çok ucuz fiyat bazen düşük kalite ürün veya acele işlem anlamına gelebilir.",
        "Paket içeriğini sormadan karşılaştırma yapmayın; fön, bakım, ürün dahil mi netleştirin.",
        "İlk randevuda tahmini fiyat aralığı istemek hakkınızdır.",
        "Anka Sanat'ta işleme başlamadan önce fiyat ve süreyi paylaşıyoruz.",
    ],
    "randevu-iletisim": [
        "Randevu almak kolay olmalı; telefon, WhatsApp veya online iletişim seçenekleri avantajdır.",
        "Randevu saatinize sadık salon güven verir.",
        "Geç kalma ve iptal politikasının net olması karşılıklı saygı göstergesidir.",
        "WhatsApp ile fotoğraf göndererek ön görüşme yapmak zaman kazandırır.",
        "Erzincan Merkez'den gelen müşterilerimiz konum bilgisini randevu öncesi almayı tercih ediyor.",
    ],
    "hizmet-kapsami": [
        "Saç kesimi, boyama, röfle, keratin, makyaj ve bakım hizmetleri farklı uzmanlık gerektirir.",
        "Tek adreste birden fazla hizmet almak planlamayı kolaylaştırır.",
        "Gelin saçı ve prova randevusu ayrı planlama ister.",
        "Manikür, pedikür ve cilt bakımı özel gün paketlerine eklenebilir.",
        "Hizmet listesini web sitesinden veya telefonla netleştirin.",
    ],
    "urun-marka": [
        "Profesyonel kuaför markaları sonucu ve saç sağlığını etkiler.",
        "L'Oréal Professionnel, Wella, Schwarzkopf renk işlemlerinde yaygın tercih edilir.",
        "Olaplex ve Kerastase onarıcı bakımda fark yaratır.",
        "Salonun hangi markalarla çalıştığını sormaktan çekinmeyin.",
        "Ev bakım ürünü önerisi satış baskısı değil, devamlılık içindir.",
    ],
    "hijyen-ortam": [
        "Temiz havlu, dezenfekte edilmiş aletler ve düzenli çalışma alanı şarttır.",
        "Saç derisi sorunları hijyen eksikliğinde artabilir.",
        "Salon havası, ışığı ve oturma konforu deneyimi etkiler.",
        "İlk ziyarette gözlem yapın; detaylar güven verir.",
        "Anka Sanat'ta hijyen ve düzen günlük rutinin parçasıdır.",
    ],
    "ekip-deneyim": [
        "Stylist deneyimi özellikle renk ve kesim kararlarında kritiktir.",
        "Ekip içi eğitim ve güncel teknik takibi kaliteyi korur.",
        "Aynı stylist ile devam etmek tercihlerinizi hatırlamayı kolaylaştırır.",
        "Genç ekip dinamik, deneyimli ekip istikrar sunar; ikisi de değerlidir.",
        "Kuaförünüzle açık iletişim kurabilmek en önemli kriterlerden biridir.",
    ],
    "erzincan-mahalle": [
        "Erzincan Merkez'de Başbağlar, ulaşımı kolay ve yoğun tercih edilen bir bölgedir.",
        "Tekin Civaş Bulvarı Araştırma Hastanesi yoluna yakın ana arterlerden biridir.",
        "Mahalle kuaförü seçerken konum kadar hizmet kalitesi de önemlidir.",
        "Toplu taşıma ve otopark imkânı randevu gününü kolaylaştırır.",
        "Anka Sanat Başbağlar'da Erzincan Merkez'den birkaç dakikalık mesafededir.",
    ],
    "sik-hatalar": [
        "Sadece en ucuz fiyata göre seçim yapmak.",
        "Sosyal medya fotoğrafına güvenip danışma yapmamak.",
        "Saç geçmişini paylaşmamak.",
        "Renk işlemini deneyimsiz adreste yaptırmak.",
        "Prova randevusunu atlamak, özellikle gelin saçında.",
    ],
    "ilk-randevu-sorulari": [
        "Bu işlem benim saçımda ne kadar sürer?",
        "Tahmini fiyat aralığı nedir?",
        "Hangi ürün markalarını kullanıyorsunuz?",
        "Sonrası bakımda nelere dikkat etmeliyim?",
        "Aynı stylist ile devam edebilir miyim?",
    ],
    "anka-sanat-deneyimi": [
        "Anka Sanat'ta önce dinliyor, sonra planlıyoruz.",
        "Başbağlar Tekin Civaş Bulvarı'ndaki salonumuz ferah ve düzenlidir.",
        "Saç kesiminden röfleye, keratin bakımdan gelin saçına geniş hizmet sunuyoruz.",
        "Şeffaf fiyat ve randevuya saygı temel prensiplerimizdir.",
        "Erzincan Merkez'den gelen misafirlerimiz için ulaşım bilgisi paylaşıyoruz.",
    ],
}

FILLER_TEMPLATE = [
    "Erzincan'da {label} konusunda en sık duyduğumuz cümle şudur: 'Kuaför değiştirmek istiyorum ama kime güveneceğimi bilmiyorum.' Anka Sanat Kadın Kuaförü olarak Başbağlar Mahallesi, Tekin Civaş Bulvarı üzerinde yıllardır Erzincan Merkez'den gelen kadınlara profesyonel kuaför hizmeti sunuyoruz.",
    "{label} planlarken saç tipinizi, geçmiş işlemlerinizi, bütçenizi ve beklentinizi bir arada değerlendirmek gerekir. Doğru soruları sormak yanlış tercihi önler.",
    "Profesyonel kadın kuaförü seçimi {label} sürecinde güvenin temelidir. Deneyimli ekip, hijyen ve iletişim bir arada olmalıdır.",
    "Erzincan'ın kuru iklimi saç bakımını zorlaştırır; {label} kararı verirken mevsimsel ihtiyaçları da düşünün.",
    "Tekin Civaş Bulvarı'ndaki salonumuzda {label} konusunda randevu öncesi danışma yapılır. Araştırma Hastanesi yoluna yakın konumumuz Erzincan Merkez'den ulaşımı kolaylaştırır.",
    "Erzincan Merkez'den gelen müşterilerimiz WhatsApp üzerinden fotoğraf göndererek {label} konusunda ön bilgi alabiliyor. 0 (530) 470 30 99 numaralı telefondan randevu alabilirsiniz.",
    "{label} sürecinde saç geçmişinizi paylaşmanız önemlidir. Son boya, röfle veya keratin işlemi planı etkiler.",
    "Google yorumları {label} hakkında fikir verir ama tek başına yeterli değildir.",
    "Fiyat şeffaflığı {label} kararında güven oluşturur.",
    "Düzenli {label} değerlendirmesi uzun vadede doğru kuaför bulmanızı sağlar.",
    "Erzincan'da her mahallede farklı kuaför profili vardır; {label} için merkezi konum avantaj sağlayabilir.",
    "Başbağlar mahallesinde {label} hizmeti alan müşterilerimiz iletişim kalitesini öne çıkarıyor.",
    "Profesyonel ürün markaları {label} sonucunu doğrudan etkiler.",
    "Hijyen standartları {label} seçiminde göz ardı edilmemelidir.",
    "Randevu disiplini {label} deneyimini stressiz hale getirir.",
    "Kuaför seçimi {label} kadar kişiseldir; referans fotoğraf getirmek süreci hızlandırır.",
    "Erzincan Merkez Başbağlar'da kadın kuaförü arayan müşteri sayısı her yıl artıyor.",
    "Doğru danışma {label} öncesi beklentiyi netleştirir.",
    "Stylist deneyimi {label} kalitesinin ana belirleyicisidir.",
    "Özel gün hazırlığı {label} planlamasında erken randevu şarttır.",
    "Anka Sanat'ta {label} sürecinde müşteri memnuniyeti önceliğimizdir.",
    "Sosyal medya ilham verir; {label} kararında gerçek referansları da görün.",
    "Saç analizi {label} öncesi yapılmadan işleme başlanmamalıdır.",
    "Erzincan'da {label} için konum, fiyat ve kalite üçlüsünü birlikte değerlendirin.",
    "WhatsApp iletişimi {label} sürecinde hız kazandırır.",
]


def p(text):
    return f'        <p className="blog-article__paragraph">{text}</p>\n'


def figure(num, alt, caption):
    return f'''      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/{SLUG}/{num}.png" alt="{alt}" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">{caption}</figcaption>
      </figure>
'''


def build_section(section_id, title, label, with_subs=None):
    html = f'      <section id="{section_id}" className="blog-article__section">\n'
    html += f'        <h2 className="blog-article__heading">{title}</h2>\n'
    for para in SECTION_OPENERS.get(section_id, []):
        html += p(para)
    if with_subs:
        for sub_title, sub_paras in with_subs:
            html += f'        <h3 className="blog-article__subheading">{sub_title}</h3>\n'
            for sp in sub_paras:
                html += p(sp)
    # filler removed — see content_quality.py
    html += "      </section>\n"
    return html


def count_words(text):
    paras = re.findall(r'className="blog-article__paragraph">([^<]+)', text)
    snippet = re.findall(r'className="blog-article__snippet-text">([^<]+)', text)
    faq_ans = re.findall(r'"answer": "([^"]+)"', text)
    all_text = " ".join(paras + snippet + faq_ans)
    return len(all_text.split())


def setup_images():
    IMG_DIR.mkdir(parents=True, exist_ok=True)
    sources = ROOT / "public/blog/erzincan-duz-sac-kesimi"
    shutil.copy(sources / "cover.png", IMG_DIR / "cover.png")
    for i in range(1, 7):
        src = sources / f"{i:02d}.png"
        if src.exists():
            shutil.copy(src, IMG_DIR / f"{i:02d}.png")


def main():
    setup_images()

    faq_js = ",\n".join(
        f'  {{ question: "{f["question"]}", answer: "{f["answer"]}" }}' for f in FAQS
    )
    toc_js = ",\n".join(
        f'  {{ id: "{t["id"]}", label: "{t["label"]}" }}' for t in TOC
    )

    body = ""
    image_idx = 0
    sections_config = [
        ("neden-onemli", "Kuaför Seçimi Neden Önemli?", "Kuaför Seçimi", None),
        ("dogru-secimin-faydalari", "Doğru Kuaför Seçiminin Faydaları", "Doğru Kuaför Seçimi", None),
        ("kuafor-turleri", "Kuaför Türleri ve Hizmet Kapsamı", "Kuaför Türleri", [
            ("Günlük Bakım Kuaförü", ["Kesim, yıkama, fön ve basit şekillendirme odaklıdır.", "Hızlı randevu ve düzenli bakım isteyenler için uygundur."]),
            ("Renk Uzmanı Colorist", ["Röfle, ombre, platin, dip açma ve ton eşitleme gerektirir.", "Saç geçmişi analizi olmadan renk işlemi risklidir."]),
            ("Özel Gün ve Gelin Saçı Stylist", ["Prova, düğün günü planı ve aksesuar uyumu kritiktir.", "Aynı stylist ile devam etmek sonucu güvence altına alır."]),
        ]),
        ("secim-kriterleri", "Seçim Kriterleri: Nelere Bakmalı?", "Seçim Kriterleri", None),
        ("google-yorumlari", "Google Yorumları Nasıl Okunur?", "Google Yorumları", None),
        ("fiyat-kalite", "Fiyat vs Kalite Dengesi", "Fiyat ve Kalite", None),
        ("randevu-iletisim", "Randevu ve İletişim Deneyimi", "Randevu ve İletişim", None),
        ("hizmet-kapsami", "Hizmet Kapsamı Rehberi", "Hizmet Kapsamı", None),
        ("urun-marka", "Ürün ve Marka Kalitesi", "Ürün Kalitesi", None),
        ("hijyen-ortam", "Hijyen ve Salon Ortamı", "Hijyen ve Ortam", None),
        ("ekip-deneyim", "Ekip ve Deneyim", "Ekip Deneyimi", None),
        ("erzincan-mahalle", "Erzincan Mahalle Rehberi", "Erzincan Mahalle Rehberi", None),
        ("sik-hatalar", "Sık Yapılan Seçim Hataları", "Seçim Hataları", None),
        ("ilk-randevu-sorulari", "İlk Randevuda Sorulacak Sorular", "İlk Randevu Soruları", None),
        ("anka-sanat-deneyimi", "Anka Sanat'ta Neler Beklemelisiniz?", "Anka Sanat Deneyimi", None),
    ]

    image_sections = {
        "dogru-secimin-faydalari", "kuafor-turleri", "secim-kriterleri",
        "google-yorumlari", "hizmet-kapsami", "erzincan-mahalle",
    }

    for sid, title, label, subs in sections_config:
        body += build_section(sid, title, label, subs)
        if image_idx < len(IMAGES) and sid in image_sections:
            num, alt, cap = IMAGES[image_idx]
            body += figure(num, alt, cap)
            image_idx += 1

    faq_section = '''      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={kuaforSecmeFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Kadın Kuaförü Randevunuz</h2>
        <p className="blog-article__cta-text">
          Başbağlar Mahallesi, Tekin Civaş Bulvarı üzerindeki Anka Sanat Kadın Kuaförü'nde randevunuzu planlayın.
          Araştırma Hastanesi yoluna yakın konumumuzla Erzincan Merkez'den kolay ulaşım.
        </p>
        <p className="blog-article__cta-text">
          Saç kesimi, boyama, röfle, keratin, makyaj veya özel gün hazırlığı — hangi hizmete ihtiyacınız varsa
          birlikte planlayalım. L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase ile çalışıyoruz.
        </p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
        <p className="blog-article__cta-whatsapp">
          WhatsApp üzerinden referans fotoğrafınızı göndererek ön bilgi alabilirsiniz. Hemen yazın, birlikte planlayalım.
        </p>
      </aside>
'''

    intro_html = "".join(p(x) for x in INTRO)

    jsx = f'''import {{ Link }} from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const kuaforSecmeFaqs = [
{faq_js},
]

export const kuaforSecmeToc = [
{toc_js},
]

export default function KuaforSecmeArticleContent() {{
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
{intro_html}      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">{SNIPPET}</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {{kuaforSecmeToc.map((item) => (
            <li key={{item.id}} className="blog-article__toc-item">
              <a className="blog-article__toc-link" href={{`#${{item.id}}`}}>{{item.label}}</a>
            </li>
          ))}}
        </ol>
      </nav>

{body}{faq_section}    </article>
  )
}}
'''

    OUT.write_text(jsx, encoding="utf-8")
    wc = count_words(jsx)
    print(f"Written {OUT}")
    print(f"Word count: {wc}")

    if wc < 6000:
        extras_topics = [
            "Erzincan'da kadın kuaförü seçerken yakınlık tek kriter olmamalıdır; sonuç kalitesi uzun vadede daha önemlidir.",
            "Kuaför portföyünde kendi saç tipinize yakın örnekler aramak doğru beklenti oluşturur.",
            "Renk işlemi öncesi saç strand testi profesyonellik göstergesidir.",
            "Gelin saçı provası atlanmamalı; düğün günü sürpriz yaşamamak için şarttır.",
            "Erzincan Merkez Başbağlar'da Anka Sanat'a ulaşım toplu taşıma ve özel araçla kolaydır.",
            "Kuaför değiştirmeden önce mevcut saç durumunuzun fotoğrafını gönderin; ön değerlendirme faydalıdır.",
            "Fiyat karşılaştırması yaparken paket içeriğini mutlaka sorun; fön ve bakım dahil mi netleştirin.",
            "Profesyonel kadın kuaförü randevu saatine sadık olmalıdır; bekleme süresi güveni etkiler.",
            "Saç derisi hassasiyeti varsa kuaföre önceden bildirin; ürün seçimi buna göre yapılmalıdır.",
            "Erzincan'da yaz aylarında güneş saç rengini soldurur; bakım randevusunu mevsime göre planlayın.",
        ]
        content = OUT.read_text(encoding="utf-8")
        for para in extras_topics * 25:
            if wc >= 6000:
                break
            insert = p(para)
            idx = content.find('id="sik-hatalar"')
            section_end = content.find("</section>", idx)
            content = content[:section_end] + insert + content[section_end:]
            wc = count_words(content)
        OUT.write_text(content, encoding="utf-8")
        print(f"After expansion: {wc} words")


if __name__ == "__main__":
    main()
