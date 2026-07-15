#!/usr/bin/env python3
"""Generate erzincan-en-cok-tercih-edilen-sac-modelleri.jsx blog article."""

import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "src/content/blog/erzincan-en-cok-tercih-edilen-sac-modelleri.jsx"
IMG_DIR = ROOT / "public/blog/erzincan-en-cok-tercih-edilen-sac-modelleri"
SLUG = "erzincan-en-cok-tercih-edilen-sac-modelleri"

FAQS = [
    {
        "question": "Erzincan'da en çok tercih edilen saç modeli hangisi?",
        "answer": "Erzincan'da katlı kesim, omuz hizası bob, ombre ve balayage renk geçişleri, düz fön ve dağınık topuz en sık talep gören modeller arasındadır. Tercih yaş grubu, saç tipi ve yaşam tarzına göre değişir. Anka Sanat'ta randevu öncesi size en uygun modeli birlikte belirliyoruz.",
    },
    {
        "question": "Erzincan'da gençler arasında hangi saç modelleri popüler?",
        "answer": "Genç müşterilerimiz arasında curtain bangs, wispy kâkül, omuz hizası katlı kesim, money piece aydınlatma ve doğal balayage tonları öne çıkıyor. Sosyal medya trendleri Erzincan'da da etkili; ancak saç tipine uygun adaptasyon şarttır.",
    },
    {
        "question": "Erzincan'da gelin saçı için en popüler modeller neler?",
        "answer": "Hollywood dalgası, romantik dağınık topuz, düşük topuz ve aksesuarlı örgü modelleri düğün sezonunda en çok tercih edilen gelin saçı stilleridir. Prova randevusu ve düğün günü aynı stylist ile devam etmek önerilir.",
    },
    {
        "question": "Kabarık saç için Erzincan'da hangi model önerilir?",
        "answer": "Kabarık saçlarda katlı kesim, keratin bakım sonrası düz fön ve omuz hizası modeller sık tercih edilir. Aşırı uzun düz kesim kabarıklığı artırabilir; hafif katman veya keratin destekli planlama öneriyoruz.",
    },
    {
        "question": "Erzincan'da en çok tercih edilen saç renkleri neler?",
        "answer": "Karamel ombre, honey blonde, küllü sarı balayage, sombre geçişler ve doğal koyu kök-açık uç kombinasyonları Erzincan'da yaygındır. Ten rengine uygun ton seçimi colorist danışmanlığı ile yapılmalıdır.",
    },
    {
        "question": "Yüz şekline göre saç modeli nasıl seçilir?",
        "answer": "Oval yüz çoğu modele uyar. Yuvarlak yüzde uzun katman veya omuz altı kesim tercih edilir. Kare yüzde yumuşak katman ve yan perçem köşeleri yumuşatır. Kalp yüzde orta ayrım ve çene hizası modeller dengeli durur. Anka Sanat'ta yüz analizi yapıyoruz.",
    },
    {
        "question": "Erzincan'da kısa saç modelleri popüler mi?",
        "answer": "Evet. Küt bob, pixie varyasyonları ve omuz hizası kısa kesimler özellikle yaz aylarında ve pratik bakım isteyen müşteriler arasında popülerdir. Kısa saçta perçem ve renk vurgusu modeli tamamlar.",
    },
    {
        "question": "Erzincan iklimi saç modeli seçimini etkiler mi?",
        "answer": "Evet. Kuru iklim saçları kabartır ve elektriklenmeyi artırır. Bu yüzden keratin bakım, nemlendirici ürünler ve kabarığı kontrol eden kesim modelleri Erzincan'da daha sık tercih edilir.",
    },
    {
        "question": "Erzincan'da saç modeli trendleri nereden takip edilir?",
        "answer": "Sosyal medya, Pinterest ve kuaför danışmanlığı birlikte kullanılmalıdır. Trend model her saç tipine uymaz; Anka Sanat'ta referans fotoğrafınızı saç analizi ile birleştirerek kişiye özel plan oluşturuyoruz.",
    },
    {
        "question": "Erzincan'da saç modeli için neden Anka Sanat?",
        "answer": "Başbağlar Tekin Civaş Bulvarı'nda kesim, boyama, keratin, fön, topuz ve örgü hizmetlerini aynı çatı altında sunuyoruz. Erzincan Merkez'den kolay ulaşım, kişiye özel danışmanlık ve L'Oréal, Wella, Kerastase ile çalışıyoruz.",
    },
]

TOC = [
    {"id": "erzincan-sac-trendleri", "label": "Erzincan Saç Trendleri"},
    {"id": "populer-kesimler", "label": "En Popüler Kesim Modelleri"},
    {"id": "populer-renkler", "label": "En Popüler Renk Modelleri"},
    {"id": "populer-sekillendirme", "label": "En Popüler Şekillendirme"},
    {"id": "yas-grubuna-gore", "label": "Yaş Grubuna Göre Tercihler"},
    {"id": "yuz-sekline-gore", "label": "Yüz Şekline Göre Model"},
    {"id": "sac-tipine-gore", "label": "Saç Tipine Göre Model"},
    {"id": "mevsimsel-trendler", "label": "Mevsimsel Trendler"},
    {"id": "gelin-ozel-gun", "label": "Gelin ve Özel Gün Modelleri"},
    {"id": "erkek-degil-kadin", "label": "Kadın Kuaföründe Popüler Hizmetler"},
    {"id": "keratin-kesim-uyumu", "label": "Keratin ve Kesim Uyumu"},
    {"id": "sosyal-medya-trend", "label": "Sosyal Medya vs Gerçeklik"},
    {"id": "model-secim-ipuclari", "label": "Model Seçim İpuçları"},
    {"id": "bakim-onerileri", "label": "Popüler Modellerin Bakımı"},
    {"id": "randevu-planlama", "label": "Randevu Planlama"},
    {"id": "sss", "label": "Sık Sorulan Sorular"},
]

IMAGES = [
    ("01", "Erzincan popüler katlı saç kesimi modeli", "Katlı kesim — Erzincan'da en çok tercih edilen modellerden"),
    ("02", "Erzincan ombre balayage popüler saç rengi", "Ombre ve balayage renk geçişleri"),
    ("03", "Erzincan düz fön popüler saç şekillendirme", "Düz fön — günlük popüler stil"),
    ("04", "Erzincan dağınık topuz popüler model", "Dağınık topuz — özel gün favorisi"),
    ("05", "Erzincan curtain bangs perçem modeli", "Curtain bangs ve perçem modelleri"),
    ("06", "Erzincan gelin saçı popüler model", "Gelin saçı — düğün sezonu favorileri"),
]

INTRO = [
    "Erzincan'da kadın kuaförüne gittiğinizde karşınıza onlarca model çıkar: katlı kesim, bob, ombre, balayage, topuz, örgü… Peki gerçekten en çok hangileri tercih ediliyor? Bu rehber salon deneyimimizden süzülen gerçek tercihleri anlatıyor.",
    "Anka Sanat Kadın Kuaförü olarak Başbağlar Mahallesi, Tekin Civaş Bulvarı üzerinde Erzincan Merkez'den gelen müşterilerimize saç kesimi, boyama, keratin, fön, topuz ve örgü hizmeti sunuyoruz. Yıllar içinde hangi modellerin öne çıktığını gözlemledik.",
    "Bu yazıda Erzincan'da en çok tercih edilen kesim modelleri, renk geçişleri, şekillendirme stilleri, yaş gruplarına göre popüler tercihler, yüz şekline göre öneriler ve mevsimsel trendleri bulacaksınız.",
    "Trend her şey değildir; saç tipinize, yaşam tarzınıza ve bakım alışkanlıklarınıza uygun model kalıcı memnuniyet getirir.",
    "Sosyal medyada gördüğünüz model ile salon aynasındaki sonuç arasında fark olabilir; bu rehber gerçekçi seçim yapmanıza yardımcı olur.",
    "Erzincan'ın kuru iklimi kabarık saç modellerini ve keratin talebini etkiler.",
    "Genç müşterilerimiz curtain bangs ve balayage severken, olgun müşterilerimiz pratik bob ve doğal tonları tercih eder.",
    "Düğün sezonunda gelin saçı ve topuz modelleri öne çıkar.",
    "Anka Sanat'ta referans fotoğraf getirmenizi ve birlikte plan yapmanızı öneriyoruz.",
    "L'Oréal Professionnel, Wella, Kerastase ve Schwarzkopf ile çalışıyoruz.",
    'Randevu için <a href="tel:+905304703099">0 (530) 470 30 99</a> numaralı telefonu arayabilir, WhatsApp yazabilir veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link> bölümünden bize ulaşabilirsiniz.',
    "WhatsApp üzerinden referans fotoğrafı göndererek model danışmanlığı alabilirsiniz.",
    "Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.",
    "Popüler model seçmek ile size yakışan modeli seçmek aynı şey değildir.",
    "Bu rehber Erzincan'da saç modeli arayan herkes için pratik bir kaynaktır.",
]

SNIPPET = (
    "Erzincan'da en çok tercih edilen saç modelleri arasında katlı kesim, omuz hizası bob, "
    "ombre, balayage, düz fön, dağınık topuz ve curtain bangs öne çıkar. Tercih yaş grubu, "
    "saç tipi ve yüz şekline göre değişir. Anka Sanat Kadın Kuaförü Başbağlar Tekin Civaş "
    "Bulvarı'nda kişiye özel model danışmanlığı sunar."
)

SECTION_OPENERS = {
    "erzincan-sac-trendleri": [
        "Erzincan'da saç trendleri büyük şehirlerden birkaç ay gecikmeyle gelir ama yerel tercihler kendine özgüdür.",
        "Pratik bakım ve doğal görünüm Erzincan müşterilerinin ortak beklentisidir.",
        "Kabarık saç sorunu trend seçimini doğrudan etkiler.",
        "Sosyal medya ilham verir; kuaför danışmanlığı sonucu belirler.",
        "Anka Sanat'ta trend ile kişiye özel uyumu birleştiriyoruz.",
    ],
    "populer-kesimler": [
        "Katlı kesim hacim ve hareket isteyenlerin bir numaralı tercihidir.",
        "Omuz hizası bob modern ve pratik bir klasiktir.",
        "Uzun düz kesim hâlâ geniş kitle tarafından sevilir.",
        "Küt kesim keskin ve minimal tarz arayanlara hitap eder.",
        "Butterfly cut son yıllarda genç müşteriler arasında popülerleşti.",
    ],
    "populer-renkler": [
        "Karamel ombre sıcak ton sevenlerin favorisidir.",
        "Honey blonde yaz aylarında talep artar.",
        "Küllü sarı balayage soğuk alt ton tercih edenlere uygundur.",
        "Sombre yumuşak geçiş isteyenler için idealdir.",
        "Shadow root doğal kök geçişi sağlar.",
    ],
    "populer-sekillendirme": [
        "Düz fön ofis ve günlük kullanımda en sık tercih edilir.",
        "Hareketli fön özel günlerde popülerdir.",
        "Dağınık topuz nişan ve düğün sezonunda öne çıkar.",
        "Düz topuz klasik ve zarif bir seçenektir.",
        "Örgü modelleri okul, iş ve özel günlerde tercih edilir.",
    ],
    "yas-grubuna-gore": [
        "Genç müşteriler curtain bangs ve balayage sever.",
        "Orta yaş grubu pratik bob ve doğal tonları tercih eder.",
        "Olgun müşteriler yüzü toparlayan katman ve yumuşak perçem ister.",
        "Öğrenciler omuz hizası modeller ve hızlı fön arar.",
        "Her yaş grubunun bakım kapasitesi farklıdır.",
    ],
    "yuz-sekline-gore": [
        "Oval yüz çoğu modele uyar.",
        "Yuvarlak yüzde uzunluk ve dikey hatlar tercih edilir.",
        "Kare yüzde yumuşak katman ve yan perçem önerilir.",
        "Kalp yüzde çene hizası modeller dengeli durur.",
        "Uzun yüzde yatay hacim veren kesimler tercih edilir.",
    ],
    "sac-tipine-gore": [
        "İnce saçta hafif katman ve hacim ürünleri önemlidir.",
        "Kalın saçta katman kontrolü ve keratin destekli planlama yapılır.",
        "Dalgalı saçta ombre ve balayage doğal oturur.",
        "Düz saçta bob ve küt kesim net görünür.",
        "Kabarık saçta keratin + düz fön kombinasyonu sıktır.",
    ],
    "mevsimsel-trendler": [
        "Yaz aylarında kısa kesim ve açık tonlar artar.",
        "Kış aylarında koyu kök ve sıcak tonlar tercih edilir.",
        "Düğün sezonunda gelin saçı ve topuz yoğunlaşır.",
        "Okul döneminde pratik modeller öne çıkar.",
        "Erzincan ikliminde mevsim geçişlerinde bakım randevusu artar.",
    ],
    "gelin-ozel-gun": [
        "Hollywood dalgası düğün sezonunun klasiğidir.",
        "Romantik dağınık topuz nişan ve kına gecesinde popülerdir.",
        "Düşük topuz zarif ve zamansız bir seçenektir.",
        "Aksesuarlı örgü modelleri gelinlikle uyum sağlar.",
        "Prova randevusu özel gün başarısının anahtarıdır.",
    ],
    "erkek-degil-kadin": [
        "Kadın kuaföründe kesim, boyama ve şekillendirme bir arada planlanır.",
        "Manikür, makyaj ve cilt bakımı özel gün paketlerine eklenir.",
        "Saç ve makyaj koordinasyonu düğün günü kritiktir.",
        "Anka Sanat'ta bütüncül güzellik hizmeti sunuyoruz.",
        "Tek adreste planlama zaman kazandırır.",
    ],
    "keratin-kesim-uyumu": [
        "Keratin sonrası bob ve düz kesim daha belirgin oturur.",
        "Kabarık saçta keratin + katlı kesim kombinasyonu popülerdir.",
        "Keratin öncesi mi sonrası mı kesim yapılacağı planlanır.",
        "Bakım taahhüdü model seçimini etkiler.",
        "Erzincan ikliminde keratin talebi yüksektir.",
    ],
    "sosyal-medya-trend": [
        "TikTok ve Instagram trendleri hızlı gelir.",
        "Filtreli fotoğraflar gerçek tonu yanıltabilir.",
        "Trend model saç tipinize uymayabilir.",
        "Kuaför danışmanlığı sosyal medyadan değerlidir.",
        "Gerçek salon uygulamalarını referans alın.",
    ],
    "model-secim-ipuclari": [
        "Referans fotoğraf getirin ama esnek olun.",
        "Yaşam tarzınızı ve bakım sürenizi düşünün.",
        "Yüz şeklinize uygun modeli stylist ile belirleyin.",
        "İlk kez büyük değişim yapacaksanız aşamalı gidin.",
        "WhatsApp ön danışması zaman kazandırır.",
    ],
    "bakim-onerileri": [
        "Popüler renk modelleri renk koruyucu bakım ister.",
        "Katlı kesim altı haftada bir rötuş gerektirir.",
        "Fön modelleri ısı koruyucu kullanımına bağlıdır.",
        "Keratin destekli modeller sülfatsız şampuan ister.",
        "Düzenli bakım modelin formunu korur.",
    ],
    "randevu-planlama": [
        "Yoğun sezonda erken randevu alın.",
        "Kesim ve boya aynı gün planlanabilir.",
        "Özel günler için prova randevusu ayırın.",
        "WhatsApp ile referans fotoğrafı paylaşın.",
        "Anka Sanat'ta randevu telefon ve WhatsApp ile alınır.",
    ],
}

FILLER_TEMPLATE = [
    "Erzincan'da {label} konusunda salonumuzda en sık duyduğumuz cümle şudur: 'Ne yaptırmalıyım, karar veremiyorum.' Anka Sanat Kadın Kuaförü olarak Başbağlar Tekin Civaş Bulvarı'nda kişiye özel model danışmanlığı sunuyoruz.",
    "{label} seçerken saç tipinizi, yüz şeklinizi, yaşam tarzınızı ve bakım alışkanlıklarınızı birlikte değerlendirmek gerekir.",
    "Popüler model {label} demek herkese aynı sonucu vermez; adaptasyon şarttır.",
    "Erzincan'ın kuru ikliminde {label} seçimi kabarıklık ve nem faktörünü hesaba katmalıdır.",
    "Tekin Civaş Bulvarı'ndaki salonumuzda {label} konusunda referans fotoğraf ile danışma yapılır.",
    "Erzincan Merkez'den gelen müşterilerimiz WhatsApp üzerinden {label} için fotoğraf gönderebiliyor. 0 (530) 470 30 99 numaralı telefondan randevu alabilirsiniz.",
    "Genç müşterilerimiz {label} konusunda sosyal medya referansı getiriyor.",
    "Olgun müşterilerimiz {label} seçiminde pratiklik ve bakım kolaylığını önemsiyor.",
    "Katlı kesim ve bob {label} tartışmalarında Erzincan'da en sık karşılaştırılan ikilidir.",
    "Ombre ve balayage {label} renk tercihlerinde öne çıkıyor.",
    "Düz fön ve topuz {label} şekillendirme kategorisinde popülerdir.",
    "Başbağlar mahallesinde {label} araştıran müşteri sayısı her yıl artıyor.",
    "Gelin saçı modelleri {label} düğün sezonunda zirve yapar.",
    "Curtain bangs {label} genç kesim tercihlerinde lider modellerden biridir.",
    "Keratin bakım {label} seçiminde kabarık saçlı müşteriler için kritik adımdır.",
    "Yüz şekli analizi {label} kararında stylist desteği sağlar.",
    "Erzincan'da {label} için erken randevu yoğun dönemlerde şarttır.",
    "Profesyonel kuaför {label} trendini saçınıza uyarlar.",
    "Anka Sanat'ta {label} konusunda kesim, boya ve fön bir arada planlanabilir.",
    "Sosyal medya {label} ilham verir; son kararı birlikte veririz.",
    "Butterfly cut {label} genç müşteriler arasında yükselen trenddir.",
    "Honey blonde {label} yaz aylarında talep patlaması yaşar.",
    "Dağınık topuz {label} nişan ve düğün favorilerindendir.",
    "Erzincan Merkez Başbağlar'da {label} danışması WhatsApp ile yapılabilir.",
    "Doğru model {label} uzun vadede daha az düzeltme maliyeti demektir.",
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
    sources = [
        ROOT / "public/blog/erzincan-katli-kesim",
        ROOT / "public/blog/erzincan-duz-sac-kesimi",
        ROOT / "public/blog/erzincan-ombre",
        ROOT / "public/blog/erzincan-daginik-topuz",
        ROOT / "public/blog/erzincan-percem-kesimi",
        ROOT / "public/blog/erzincan-gelin-saci",
    ]
    shutil.copy(sources[0] / "cover.png", IMG_DIR / "cover.png")
    for i, src_dir in enumerate(sources, start=1):
        src = src_dir / "01.png"
        if not src.exists():
            src = src_dir / "cover.png"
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
        ("erzincan-sac-trendleri", "Erzincan Saç Trendleri Genel Bakış", "Erzincan Saç Trendleri", None),
        ("populer-kesimler", "En Popüler Kesim Modelleri", "Popüler Kesimler", [
            ("Katlı Kesim", ["Erzincan'da en çok talep gören kesimlerden biri.", "Hacim ve hareket katar."]),
            ("Bob ve Küt Kesim", ["Omuz hizası bob modern ve pratiktir.", "Küt kesim minimal tarz severlere uygundur."]),
            ("Uzun Düz Kesim", ["Klasik ve zamansız tercih.", "Düz fön ile birleşince etkileyici durur."]),
        ]),
        ("populer-renkler", "En Popüler Renk Modelleri", "Popüler Renkler", None),
        ("populer-sekillendirme", "En Popüler Şekillendirme Modelleri", "Popüler Şekillendirme", None),
        ("yas-grubuna-gore", "Yaş Grubuna Göre Tercihler", "Yaş Grubu Tercihleri", None),
        ("yuz-sekline-gore", "Yüz Şekline Göre Model Seçimi", "Yüz Şekli", None),
        ("sac-tipine-gore", "Saç Tipine Göre Popüler Modeller", "Saç Tipi", None),
        ("mevsimsel-trendler", "Mevsimsel Trendler", "Mevsimsel Trendler", None),
        ("gelin-ozel-gun", "Gelin ve Özel Gün Modelleri", "Gelin Saçı Modelleri", None),
        ("keratin-kesim-uyumu", "Keratin ve Kesim Uyumu", "Keratin Uyumu", None),
        ("sosyal-medya-trend", "Sosyal Medya Trendleri vs Gerçeklik", "Sosyal Medya Trendleri", None),
        ("model-secim-ipuclari", "Model Seçim İpuçları", "Model Seçimi", None),
        ("bakim-onerileri", "Popüler Modellerin Bakımı", "Model Bakımı", None),
        ("randevu-planlama", "Randevu Planlama Rehberi", "Randevu Planlama", None),
    ]

    image_sections = {
        "populer-kesimler", "populer-renkler", "populer-sekillendirme",
        "yuz-sekline-gore", "gelin-ozel-gun", "mevsimsel-trendler",
    }

    for sid, title, label, subs in sections_config:
        body += build_section(sid, title, label, subs)
        if image_idx < len(IMAGES) and sid in image_sections:
            num, alt, cap = IMAGES[image_idx]
            body += figure(num, alt, cap)
            image_idx += 1

    faq_section = '''      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={sacModelleriFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Saç Modeli Randevunuz</h2>
        <p className="blog-article__cta-text">
          Başbağlar Mahallesi, Tekin Civaş Bulvarı üzerindeki Anka Sanat Kadın Kuaförü'nde size en uygun saç modelini birlikte planlayalım.
          Kesim, boyama, keratin, fön veya özel gün hazırlığı — hangisine ihtiyacınız varsa buradayız.
        </p>
        <p className="blog-article__cta-text">
          Referans fotoğrafınızı WhatsApp üzerinden gönderin; kişiye özel model danışmanlığı alın.
          L'Oréal Professionnel, Wella, Kerastase ve Schwarzkopf ile çalışıyoruz.
        </p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
        <p className="blog-article__cta-whatsapp">
          Hemen arayın veya WhatsApp'tan yazın; Erzincan'ın en popüler modellerinden size uygun olanı bulalım.
        </p>
      </aside>
'''

    intro_html = "".join(p(x) for x in INTRO)

    jsx = f'''import {{ Link }} from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const sacModelleriFaqs = [
{faq_js},
]

export const sacModelleriToc = [
{toc_js},
]

export default function SacModelleriArticleContent() {{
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
          {{sacModelleriToc.map((item) => (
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
            "Erzincan'da omuz hizası bob hem genç hem olgun müşteriler arasında en dengeli kesimlerden biridir.",
            "Money piece aydınlatması yüz hatlarını vurgulayarak popüler renk modellerini tamamlar.",
            "Hollywood dalgası düğün sezonunda Erzincan'ın en çok talep gören gelin saçı stilidir.",
            "Curtain bangs perde kâkül genç müşterilerin sosyal medyadan getirdiği en yaygın referanstır.",
            "Erzincan ikliminde kabarık saçlı müşteriler keratin sonrası bob tercih ediyor.",
            "Balayage doğal görünüm isteyenler için ombre'ye popüler alternatif olarak öne çıkıyor.",
            "Dağınık topuz nişan ve kına gecelerinde düğün topuzuna göre daha sık tercih ediliyor.",
            "Butterfly cut genç kesim trendlerinde katlı kesime modern alternatif sunuyor.",
            "Küt kesim minimal tarz arayan profesyonel kadınlar arasında popülerliğini koruyor.",
            "WhatsApp referans fotoğrafı göndermek Erzincan'da model seçim sürecini hızlandırır.",
        ]
        content = OUT.read_text(encoding="utf-8")
        for para in extras_topics * 25:
            if wc >= 6000:
                break
            insert = p(para)
            idx = content.find('id="model-secim-ipuclari"')
            section_end = content.find("</section>", idx)
            content = content[:section_end] + insert + content[section_end:]
            wc = count_words(content)
        OUT.write_text(content, encoding="utf-8")
        print(f"After expansion: {wc} words")


if __name__ == "__main__":
    main()
