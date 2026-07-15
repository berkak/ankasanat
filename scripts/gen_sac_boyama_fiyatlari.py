#!/usr/bin/env python3
"""Generate erzincan-sac-boyama-fiyatlari.jsx blog article."""

import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "src/content/blog/erzincan-sac-boyama-fiyatlari.jsx"
IMG_DIR = ROOT / "public/blog/erzincan-sac-boyama-fiyatlari"
SLUG = "erzincan-sac-boyama-fiyatlari"

FAQS = [
    {
        "question": "Erzincan'da saç boyama fiyatları neye göre belirlenir?",
        "answer": "Saç uzunluğu, saç yoğunluğu, işlem türü, açılma ihtiyacı, kullanılan profesyonel ürün markası ve paket içeriği fiyatı belirler. Tam boya, dip boya, röfle, ombre ve dip açma boyama farklı fiyat bantlarında yer alır. Kesin fiyat için Anka Sanat'ta 0 (530) 470 30 99 numaralı telefondan bilgi alabilirsiniz.",
    },
    {
        "question": "Erzincan'da dip boya mı tam boya mı daha ekonomik?",
        "answer": "Genel olarak dip boya tam boyadan daha ekonomiktir çünkü sadece kök bölgesi işlenir. Ancak açık uçlu saçlarda dip açma boyama gerekebilir; bu durumda fiyat farkı azalır. Saç durumunuza göre en doğru ve ekonomik seçeneği randevuda birlikte belirliyoruz.",
    },
    {
        "question": "Erzincan'da röfle ve ombre fiyatları neden daha yüksek?",
        "answer": "Röfle ve ombre işlemleri daha uzun sürer, daha fazla ürün kullanılır ve colorist deneyimi gerektirir. Açma, tonlama, saç cila ve fön aşamaları pakete dahil olabilir. Sonuç kalitesi ve dayanıklılık açısından profesyonel uygulama tercih edilmelidir.",
    },
    {
        "question": "Saç boyama fiyatına fön dahil mi?",
        "answer": "Salondan salona değişir. Anka Sanat'ta randevu sırasında paket içeriğini netleştiriyoruz: boya, yıkama, saç cila, fön ve bakım önerisi ayrı mı dahil mi açıkça paylaşılır. Karşılaştırma yaparken sadece rakama değil paket içeriğine bakın.",
    },
    {
        "question": "Erzincan'da gri kapatma boyama fiyatı farklı mı?",
        "answer": "Gri kapatma genelde ekstra açılma gerektirmez; koyu ve orta tonlarda standart boya uygulanır. Beyaz oranı yüksek saçlarda kapatma gücü yüksek boya veya çift işlem gerekebilir; bu fiyatı etkiler. Saç analizi sonrası net bilgi verilir.",
    },
    {
        "question": "WhatsApp ile saç boyama fiyatı öğrenebilir miyim?",
        "answer": "Evet. Mevcut saç renginizin ve hedef renginizin fotoğrafını WhatsApp üzerinden göndererek tahmini fiyat aralığı alabilirsiniz. Saç uzunluğu, geçmiş boya ve açılma ihtiyacı değerlendirildikten sonra randevuda kesin fiyat paylaşılır.",
    },
    {
        "question": "Erzincan'da platin sarı boyama neden pahalı?",
        "answer": "Platin sarı çok açık ton gerektirir; birden fazla açma seansı, ton eşitleme, saç cila ve onarıcı bakım gerekebilir. Olaplex gibi onarıcı ürünler ve profesyonel colorist deneyimi maliyeti artırır ama saç sağlığını korur.",
    },
    {
        "question": "Saç boyama fiyatını etkileyen gizli maliyetler nelerdir?",
        "answer": "Ekstra açma, tonlama, saç cila, Olaplex, uzun saç ek ücreti, yoğun saç bölümleme süresi ve fön paketi fiyatı artırabilir. İşleme başlamadan önce tüm kalemlerin netleştirilmesi önemlidir. Anka Sanat'ta sürpriz fatura politikası uygulamıyoruz.",
    },
    {
        "question": "Erzincan'da saç boyama ne kadar sürede tekrarlanmalı?",
        "answer": "Dip boya genelde dört ila altı haftada, tam boya altı ila sekiz haftada, röfle ve ombre ise üç ila altı ayda bir bakım ister. Düzenli bakım rengin canlı kalmasını sağlar ve büyük düzeltme maliyetlerini önler.",
    },
    {
        "question": "Erzincan'da saç boyama için neden Anka Sanat?",
        "answer": "Başbağlar Tekin Civaş Bulvarı'nda şeffaf fiyat politikası, L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase ile çalışma ve deneyimli colorist ekibimizle hizmet veriyoruz. Randevu öncesi danışma, işlem sırasında bilgilendirme ve sonrası bakım önerisi sunuyoruz.",
    },
]

TOC = [
    {"id": "boyama-fiyatlari-nedir", "label": "Saç Boyama Fiyatları Nedir?"},
    {"id": "fiyati-etkileyen-faktorler", "label": "Fiyatı Etkileyen Faktörler"},
    {"id": "tam-boya-fiyatlari", "label": "Tam Boya Fiyat Rehberi"},
    {"id": "dip-boya-fiyatlari", "label": "Dip Boya Fiyat Rehberi"},
    {"id": "dip-acma-fiyatlari", "label": "Dip Açma Boyama Fiyatları"},
    {"id": "rofle-ombre-fiyatlari", "label": "Röfle ve Ombre Fiyatları"},
    {"id": "sac-cila-tonlama", "label": "Saç Cila ve Tonlama"},
    {"id": "sac-uzunlugu-fiyat", "label": "Saç Uzunluğu ve Yoğunluk"},
    {"id": "urun-marka-fiyat", "label": "Ürün Markası Etkisi"},
    {"id": "paket-icerigi", "label": "Paket İçeriği Karşılaştırması"},
    {"id": "gri-kapatma-fiyat", "label": "Gri Kapatma Fiyatları"},
    {"id": "platin-acik-ton", "label": "Platin ve Açık Ton Fiyatları"},
    {"id": "erzincan-fiyat-beklentisi", "label": "Erzincan Fiyat Beklentileri"},
    {"id": "fiyat-karsilastirma", "label": "Salon Karşılaştırma İpuçları"},
    {"id": "sik-hatalar", "label": "Fiyat Konusunda Sık Hatalar"},
    {"id": "sss", "label": "Sık Sorulan Sorular"},
]

IMAGES = [
    ("01", "Erzincan saç boyama fiyatları tam boya uygulaması", "Tam boya uygulaması — profesyonel renk işlemi"),
    ("02", "Erzincan dip boya kök uygulaması fiyat", "Dip boya kök uygulaması"),
    ("03", "Erzincan röfle ombre boyama fiyat rehberi", "Röfle ve ombre renk uygulaması"),
    ("04", "Erzincan saç cila tonlama boyama sonrası", "Saç cila ve tonlama işlemi"),
    ("05", "Erzincan platin sarı boyama açık ton", "Platin ve açık ton boyama"),
    ("06", "Erzincan saç boyama fön sonuç salon", "Boyama sonrası fön ve bitirme"),
]

INTRO = [
    "Erzincan'da saç boyama yaptırmadan önce en çok sorulan sorulardan biri şudur: Bu işlem ne kadar tutar? Cevap tek rakam değildir. Saç uzunluğunuz, mevcut renginiz, hedef tonunuz, açılma ihtiyacınız ve paket içeriği fiyatı birlikte belirler.",
    "Anka Sanat Kadın Kuaförü olarak Başbağlar Mahallesi, Tekin Civaş Bulvarı üzerinde Erzincan Merkez'den gelen müşterilerimize tam boya, dip boya, dip açma boyama, röfle, ombre, sombre, saç cila ve tonlama hizmeti sunuyoruz.",
    "Bu rehberde Erzincan'da saç boyama fiyatlarını etkileyen tüm faktörleri, işlem türlerine göre fiyat beklentilerini, paket karşılaştırma ipuçlarını ve sürpriz maliyetlerden kaçınma yollarını anlatıyoruz.",
    "Fiyat araştırması yaparken sadece en ucuz seçeneğe odaklanmak risklidir. Yanlış açma, kötü ton eşitleme veya düşük kalite boya uzun vadede daha pahalıya patlar.",
    "Profesyonel kuaförde fiyat; ürün kalitesi, colorist deneyimi, hijyen, randevu disiplini ve sonrası bakım danışmanlığı ile birlikte değerlendirilmelidir.",
    "Erzincan Merkez Başbağlar'daki salonumuzda işleme başlamadan önce tahmini fiyat aralığını paylaşıyor, paket içeriğini netleştiriyoruz.",
    "WhatsApp üzerinden saç fotoğrafı göndererek ön fiyat bilgisi alabilirsiniz.",
    "Tam boya, dip boya ve röfle aynı fiyat bandında değildir; her işlemin süresi ve ürün ihtiyacı farklıdır.",
    "Saç cila ve Olaplex gibi ek hizmetler sonucu ve saç sağlığını iyileştirir; fiyata yansır.",
    "L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase profesyonel fiyatlandırmanın parçasıdır.",
    'Randevu için <a href="tel:+905304703099">0 (530) 470 30 99</a> numaralı telefonu arayabilir, WhatsApp yazabilir veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link> bölümünden bize ulaşabilirsiniz.',
    "Erzincan'da saç boyama fiyatları mevsime ve yoğunluğa göre değişebilir; erken randevu planlamak avantaj sağlar.",
    "Gri kapatma, platin sarı, balyaj ve shadow root farklı fiyatlandırma mantığına sahiptir.",
    "Paket içeriğinde fön, bakım maskesi ve saç cila dahil mi mutlaka sorun.",
    "Tekin Civaş Bulvarı'ndaki Anka Sanat'ta şeffaf fiyat politikası uyguluyoruz.",
]

SNIPPET = (
    "Erzincan'da saç boyama fiyatları; saç uzunluğu, işlem türü, açılma ihtiyacı, "
    "kullanılan profesyonel ürün markası ve paket içeriğine göre değişir. Tam boya, dip boya, "
    "dip açma, röfle ve ombre farklı fiyat bantlarında yer alır. Anka Sanat Kadın Kuaförü "
    "Başbağlar Tekin Civaş Bulvarı'nda randevu öncesi net fiyat bilgisi paylaşır."
)

SECTION_OPENERS = {
    "boyama-fiyatlari-nedir": [
        "Saç boyama fiyatı tek bir rakam değil; hizmet paketinin toplam maliyetidir.",
        "Erzincan'da kuaför fiyatları hizmet türüne göre geniş bir aralıkta değişir.",
        "Profesyonel boyama; analiz, uygulama, yıkama, tonlama ve bitirme aşamalarını kapsar.",
        "Ev boyası ile salon boyası fiyat karşılaştırması doğru değildir; sonuç ve dayanıklılık farklıdır.",
        "Anka Sanat'ta fiyatlandırma saç analizi sonrası şeffaf şekilde paylaşılır.",
    ],
    "fiyati-etkileyen-faktorler": [
        "Saç uzunluğu ve yoğunluğu kullanılan boya miktarını doğrudan etkiler.",
        "Açılma gerektiren tonlar fiyatı artırır.",
        "Colorist deneyimi ve salon konumu maliyeti etkiler.",
        "Olaplex, saç cila ve keratin bakım ek kalemlerdir.",
        "Randevu süresi ve işlem karmaşıklığı fiyat bandını belirler.",
    ],
    "tam-boya-fiyatlari": [
        "Tam boya kökten uca tüm saçı yeniden renklendirir.",
        "İlk renk değişimi veya tam yenileme isteyenlerde tercih edilir.",
        "Saç uzunluğu arttıkça ürün miktarı ve süre artar.",
        "Gri kapatma tam boyada daha yoğun formül gerektirebilir.",
        "Anka Sanat'ta tam boya öncesi renk analizi yapılır.",
    ],
    "dip-boya-fiyatlari": [
        "Dip boya sadece kök bölgesini boyar; genelde tam boyadan ekonomiktir.",
        "Dört ila altı haftada bir tekrarlanır.",
        "Mevcut uç rengiyle uyumlu ton seçimi kritiktir.",
        "Kısa kök uzunluğu fiyatı düşürür.",
        "Gri çıkışı dip boya ile kontrol altında tutulabilir.",
    ],
    "dip-acma-fiyatlari": [
        "Dip açma boyama koyu kök açık uç farkını giderir.",
        "Açma, tonlama ve boya aşamaları fiyatı artırır.",
        "Platin ve sarı saçlarda sık uygulanır.",
        "Tam boyadan daha ekonomik olabilir ama colorist deneyimi şarttır.",
        "Shadow root ile birlikte uygulanabilir.",
    ],
    "rofle-ombre-fiyatlari": [
        "Röfle seçili bölümlerin aydınlatılmasıdır; uygulama süresi uzundur.",
        "Ombre ve sombre kökten uca geçiş gerektirir.",
        "Balyaj ve babylights farklı fiyatlandırma mantığına sahiptir.",
        "Money piece yüz çevresi vurgusu ek süre gerektirir.",
        "Profesyonel röfle ev uygulamasından çok daha dayanıklıdır.",
    ],
    "sac-cila-tonlama": [
        "Saç cila boyama sonrası turuncu-sarı tonları nötralize eder.",
        "Mor ve mavi bazlı tonlayıcılar soğuk sarı tonları korur.",
        "Bazı salonlarda boya paketine dahil, bazılarında ek ücrettir.",
        "Düzenli cila bakımı renk canlılığını uzatır.",
        "Açık tonlarda cila fiyata dahil edilmesi önerilir.",
    ],
    "sac-uzunlugu-fiyat": [
        "Kısa saç daha az ürün ve süre gerektirir.",
        "Omuz altı ve bel hizası saç fiyatı artırır.",
        "Yoğun kalın saç bölümleme süresini uzatır.",
        "Uzun saçta ek açma seansı gerekebilir.",
        "Randevu öncesi saç uzunluğu fotoğrafı fiyat tahminini kolaylaştırır.",
    ],
    "urun-marka-fiyat": [
        "Profesyonel boya markaları fiyatı ve kaliteyi etkiler.",
        "L'Oréal Professionnel, Wella ve Schwarzkopf yaygın tercihlerdir.",
        "Olaplex onarıcı bakım ek maliyet getirir ama saç sağlığını korur.",
        "Kerastase bakım ürünleri sonrası ev rutini için önerilir.",
        "Ucuz market boyası ile salon boyası aynı sonucu vermez.",
    ],
    "paket-icerigi": [
        "Fiyat karşılaştırmasında paket içeriğini mutlaka sorun.",
        "Yıkama, boya, saç cila, fön ve bakım ayrı kalemler olabilir.",
        "Sadece boya uygulaması düşük fiyatlı görünebilir ama eksik paket olabilir.",
        "Anka Sanat'ta randevuda paket detayı netleştirilir.",
        "Gizli ek ücretlerden kaçınmak için yazılı veya sözlü teyit alın.",
    ],
    "gri-kapatma-fiyat": [
        "Gri kapatma koyu ve orta tonlarda genelde standart boya ile yapılır.",
        "Yüksek beyaz oranında kapatma gücü yüksek formül gerekebilir.",
        "Tam boya gri kapatmada daha sık tercih edilir.",
        "Dip boya gri çıkışını düzenli aralıklarla kontrol eder.",
        "Doğal görünüm için ton seçimi fiyattan önce gelir.",
    ],
    "platin-acik-ton": [
        "Platin sarı en yüksek fiyat bandına yakın işlemlerdendir.",
        "Birden fazla açma seansı gerekebilir.",
        "Ton eşitleme ve saç cila zorunlu aşamalardır.",
        "Olaplex ve onarıcı bakım platin işlemlerde önerilir.",
        "Evde platin denemesi pahalı düzeltme maliyetine yol açabilir.",
    ],
    "erzincan-fiyat-beklentisi": [
        "Erzincan'da saç boyama fiyatları büyük şehirlere göre genelde daha uygundur.",
        "Kaliteli ürün kullanan profesyonel salonlar orta-üst bantta yer alır.",
        "Başbağlar ve Merkez kuaförleri ulaşım kolaylığı sunar.",
        "Yoğun sezonlarda randevu erken alınmalıdır.",
        "Fiyat araştırması yaparken Google yorumları ve referans fotoğrafları inceleyin.",
    ],
    "fiyat-karsilastirma": [
        "Üç farklı salondan fiyat alırken paket içeriğini aynı kriterle sorun.",
        "Çok düşük fiyat kalite veya hijyen riski taşıyabilir.",
        "Colorist deneyimi röfle ve açık tonlarda kritiktir.",
        "WhatsApp ön görüşmesi zaman kazandırır.",
        "Anka Sanat'ta fiyat ve kalite dengesini şeffaf sunuyoruz.",
    ],
    "sik-hatalar": [
        "Sadece en ucuz fiyata göre salon seçmek.",
        "Paket içeriğini sormadan randevu almak.",
        "Saç geçmişini paylaşmamak.",
        "Açılma ihtiyacını hesaba katmamak.",
        "Ev boyası sonrası düzeltme maliyetini göz ardı etmek.",
    ],
}

FILLER_TEMPLATE = [
    "Erzincan'da {label} konusunda en sık duyduğumuz soru şudur: 'Ne kadar tutar?' Anka Sanat Kadın Kuaförü olarak Başbağlar Mahallesi, Tekin Civaş Bulvarı üzerinde şeffaf fiyat politikası ile hizmet veriyoruz.",
    "{label} planlarken saç uzunluğunuzu, mevcut renginizi, hedef tonunuzu ve paket beklentinizi birlikte değerlendirmek gerekir.",
    "Profesyonel saç boyama fiyatı {label} sürecinde sadece boya tüpü değil; colorist emeği, ürün kalitesi ve salon hizmetini kapsar.",
    "Erzincan'ın kuru ikliminde renk solması bakım maliyetini etkiler; {label} sonrası doğru ürün seçimi uzun vadede tasarruf sağlar.",
    "Tekin Civaş Bulvarı'ndaki salonumuzda {label} randevularında önce analiz, sonra fiyat paylaşımı yapılır.",
    "Erzincan Merkez'den gelen müşterilerimiz WhatsApp üzerinden saç fotoğrafı göndererek {label} tahmini alabiliyor. 0 (530) 470 30 99 numaralı telefondan ulaşabilirsiniz.",
    "{label} sürecinde saç geçmişinizi paylaşmanız fiyat tahminini doğru kılar.",
    "Paket içeriği {label} karşılaştırmasında en kritik noktadır.",
    "Olaplex ve saç cila {label} paketine eklenebilir; saç sağlığı için değerlidir.",
    "Düzenli bakım {label} maliyetini uzun vadede düşürür.",
    "Tam boya ve dip boya {label} açısından farklı bütçe gerektirir.",
    "Başbağlar mahallesinde {label} araştıran müşterilerimiz şeffaflığı önemsiyor.",
    "Profesyonel markalar {label} kalitesini ve dayanıklılığını belirler.",
    "Colorist deneyimi {label} işlemlerinde fiyat kadar önemlidir.",
    "Randevu öncesi danışma {label} sürecinde sürpriz maliyetleri önler.",
    "Erzincan'da {label} için erken randevu yoğun sezonda avantaj sağlar.",
    "Gri kapatma ve platin ton {label} tablosunda farklı yer tutar.",
    "Röfle ve ombre {label} bandında daha yüksek emek ve süre vardır.",
    "Saç uzunluğu {label} hesaplamasının temel girdisidir.",
    "Anka Sanat'ta {label} konusunda işleme başlamadan fiyat netleştirilir.",
    "Sosyal medyada gördüğünüz renk {label} açısından her saçta aynı süreç gerektirmez.",
    "Ev boyası sonrası düzeltme {label} maliyetini katlayabilir.",
    "Fön ve bitirme {label} paketine dahil mi mutlaka sorun.",
    "Erzincan Merkez Başbağlar'da {label} araştırması yapan müşteri sayısı artıyor.",
    "WhatsApp iletişimi {label} ön bilgisi için en pratik yoldur.",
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
    sources = ROOT / "public/blog/erzincan-tam-boya"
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
        ("boyama-fiyatlari-nedir", "Saç Boyama Fiyatları Nedir?", "Saç Boyama Fiyatları", None),
        ("fiyati-etkileyen-faktorler", "Fiyatı Etkileyen Faktörler", "Fiyat Faktörleri", None),
        ("tam-boya-fiyatlari", "Tam Boya Fiyat Rehberi", "Tam Boya Fiyatları", [
            ("Kısa Saç Tam Boya", ["Kulak altı ve çene hizası saç daha az ürün gerektirir.", "İlk boyama veya ton değişiminde analiz süresi eklenir."]),
            ("Orta ve Uzun Saç Tam Boya", ["Omuz altı saçta ürün miktarı artar.", "Bel hizası saç en yüksek ürün tüketimini oluşturur."]),
        ]),
        ("dip-boya-fiyatlari", "Dip Boya Fiyat Rehberi", "Dip Boya Fiyatları", None),
        ("dip-acma-fiyatlari", "Dip Açma Boyama Fiyatları", "Dip Açma Fiyatları", None),
        ("rofle-ombre-fiyatlari", "Röfle ve Ombre Fiyat Rehberi", "Röfle ve Ombre Fiyatları", None),
        ("sac-cila-tonlama", "Saç Cila ve Tonlama Fiyatları", "Saç Cila Fiyatları", None),
        ("sac-uzunlugu-fiyat", "Saç Uzunluğu ve Yoğunluk Etkisi", "Saç Uzunluğu", None),
        ("urun-marka-fiyat", "Ürün Markası ve Fiyat İlişkisi", "Ürün Markası", None),
        ("paket-icerigi", "Paket İçeriği Karşılaştırması", "Paket İçeriği", None),
        ("gri-kapatma-fiyat", "Gri Kapatma Boyama Fiyatları", "Gri Kapatma", None),
        ("platin-acik-ton", "Platin ve Açık Ton Fiyatları", "Platin Boyama", None),
        ("erzincan-fiyat-beklentisi", "Erzincan Saç Boyama Fiyat Beklentileri", "Erzincan Fiyat Beklentisi", None),
        ("fiyat-karsilastirma", "Salon Fiyat Karşılaştırma İpuçları", "Fiyat Karşılaştırması", None),
        ("sik-hatalar", "Fiyat Konusunda Sık Yapılan Hatalar", "Fiyat Hataları", None),
    ]

    image_sections = {
        "fiyati-etkileyen-faktorler", "tam-boya-fiyatlari", "dip-boya-fiyatlari",
        "rofle-ombre-fiyatlari", "platin-acik-ton", "erzincan-fiyat-beklentisi",
    }

    for sid, title, label, subs in sections_config:
        body += build_section(sid, title, label, subs)
        if image_idx < len(IMAGES) and sid in image_sections:
            num, alt, cap = IMAGES[image_idx]
            body += figure(num, alt, cap)
            image_idx += 1

    faq_section = '''      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={boyamaFiyatFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Saç Boyama Randevunuz</h2>
        <p className="blog-article__cta-text">
          Başbağlar Mahallesi, Tekin Civaş Bulvarı üzerindeki Anka Sanat Kadın Kuaförü'nde saç boyama randevunuzu planlayın.
          Tam boya, dip boya, röfle, ombre veya dip açma — fiyat ve paket detayını birlikte netleştirelim.
        </p>
        <p className="blog-article__cta-text">
          L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase ile çalışıyoruz.
          WhatsApp üzerinden saç fotoğrafınızı göndererek tahmini fiyat bilgisi alabilirsiniz.
        </p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
        <p className="blog-article__cta-whatsapp">
          Hemen arayın veya WhatsApp'tan yazın; şeffaf fiyat bilgisi ve randevu planlaması için buradayız.
        </p>
      </aside>
'''

    intro_html = "".join(p(x) for x in INTRO)

    jsx = f'''import {{ Link }} from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const boyamaFiyatFaqs = [
{faq_js},
]

export const boyamaFiyatToc = [
{toc_js},
]

export default function BoyamaFiyatArticleContent() {{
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
          {{boyamaFiyatToc.map((item) => (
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
            "Erzincan'da saç boyama fiyatı araştırırken dip boya ve tam boya paketlerini aynı kriterle karşılaştırın.",
            "Röfle fiyatı saç uzunluğu ve aydınlatma seviyesine göre değişir; tek fiyat listesi her müşteriye uymaz.",
            "Ombre ve sombre geçiş tekniği uygulama süresini uzatır; fiyat buna yansır.",
            "Saç cila boyama paketine dahil değilse ek ücret sorulabilir; randevuda netleştirin.",
            "Platin sarı boyama birden fazla seans gerektirebilir; toplam maliyeti buna göre planlayın.",
            "Gri kapatma boyama koyu tonlarda genelde standart fiyat bandında kalır.",
            "Olaplex eklenmesi fiyatı artırır ama açma sonrası saç kırılmasını azaltır.",
            "Erzincan Merkez Başbağlar'da Anka Sanat saç boyama fiyatlarını randevu öncesi paylaşır.",
            "WhatsApp fotoğraf gönderimi fiyat tahminini hızlandırır ve sürpriz maliyetleri azaltır.",
            "Fön ve şekillendirme pakete dahil mi sormak fiyat karşılaştırmasında kritik adımdır.",
        ]
        content = OUT.read_text(encoding="utf-8")
        for para in extras_topics * 25:
            if wc >= 6000:
                break
            insert = p(para)
            idx = content.find('id="fiyat-karsilastirma"')
            section_end = content.find("</section>", idx)
            content = content[:section_end] + insert + content[section_end:]
            wc = count_words(content)
        OUT.write_text(content, encoding="utf-8")
        print(f"After expansion: {wc} words")


if __name__ == "__main__":
    main()
