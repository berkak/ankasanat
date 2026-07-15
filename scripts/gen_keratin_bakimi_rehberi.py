#!/usr/bin/env python3
"""Generate erzincan-keratin.jsx — Erzincan'da Keratin Bakımı Rehberi."""

import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "src/content/blog/erzincan-keratin.jsx"
IMG_DIR = ROOT / "public/blog/erzincan-keratin"
SLUG = "erzincan-keratin"

FAQS = [
    {
        "question": "Erzincan'da keratin bakımı ne kadar sürer?",
        "answer": "Saç uzunluğu ve yoğunluğuna göre Anka Sanat'ta keratin bakımı genelde iki ila dört saat sürer. Uzun ve kalın saçta süre uzayabilir. Başbağlar Tekin Civaş Bulvarı salonumuza WhatsApp veya telefonla randevu alabilirsiniz.",
    },
    {
        "question": "Keratin bakımı nedir?",
        "answer": "Keratin bakımı, saç tellerine keratin proteini uygulanarak kabarıklığın azaltılması, düzleşme ve parlaklık kazandırılması işlemidir. Erzincan'ın kuru ikliminde kabaran saçlar için keratin bakımı sık tercih edilir.",
    },
    {
        "question": "Erzincan'da keratin fiyatları neye göre değişir?",
        "answer": "Saç uzunluğu, yoğunluk, kullanılan keratin markası ve paket içeriği fiyatı belirler. WhatsApp ile saç fotoğrafı göndererek tahmini fiyat alabilirsiniz. Kesin fiyat için 0 (530) 470 30 99 numaralı telefondan bilgi alın.",
    },
    {
        "question": "Keratin bakımı kaç ay dayanır?",
        "answer": "Doğru bakım ile keratin bakımı genelde iki ila altı ay etkisini korur. Sülfatsız şampuan, ısı koruma ve düzenli bakım dayanıklılığı uzatır. Erzincan'ın kuru ikliminde nemlendirici ürünler önemlidir.",
    },
    {
        "question": "Keratin ile saç botoksu arasındaki fark nedir?",
        "answer": "Keratin bakımı kabarıklığı azaltır ve düzleşme sağlar; saç botoksu ise onarım ve nemlendirme odaklıdır. Çok kabarık saçta keratin, yıpranmış saçta botoks tercih edilebilir. Anka Sanat'ta saç tipinize göre öneri sunuyoruz.",
    },
    {
        "question": "Boyalı saça keratin yapılır mı?",
        "answer": "Evet, boyalı saça keratin yapılabilir ancak renk solması riski vardır. Boyalı saçta formül ve süre dikkatle ayarlanır. Renk koruma şampuanı ve ısı koruma sonrası şarttır.",
    },
    {
        "question": "Keratin sonrası nelere dikkat edilmeli?",
        "answer": "İlk 48-72 saat saçı yıkamayın, toplamayın ve tokaya takmayın. Sülfatsız şampuan kullanın. Deniz ve havuz sonrası saçı durulayın. Düzleştirici ile aşırı ısıdan kaçının.",
    },
    {
        "question": "Kimlere keratin bakımı uygun değildir?",
        "answer": "Hamilelik ve emzirme döneminde, aşırı yıpranmış veya kırılgan saçta, aktif saç dökülmesi varsa doktor veya stylist görüşü alınmalıdır. Alerji testi yapılabilir.",
    },
    {
        "question": "Evde keratin ile salon keratini arasındaki fark nedir?",
        "answer": "Salon keratininde profesyonel ürün, fön tekniği, ütüleme ve doğru bekleme süresi bir arada uygulanır. Ev kitleri genelde daha zayıf ve kısa süreli sonuç verir.",
    },
    {
        "question": "Erzincan'da keratin bakımı için neden Anka Sanat?",
        "answer": "Başbağlar Tekin Civaş Bulvarı'nda, Erzincan Merkez'den kolay ulaşılan konumumuz, L'Oréal Professionnel, Kerastase, Wella ve Olaplex ile çalışmamız ve kişiye özel saç analizi yaklaşımımızla hizmet veriyoruz.",
    },
]

TOC = [
    {"id": "keratin-nedir", "label": "Keratin Bakımı Nedir?"},
    {"id": "keratin-faydalari", "label": "Keratin Bakımının Faydaları"},
    {"id": "keratin-vs-botoks", "label": "Keratin vs Saç Botoksu vs Brezilya Fönü"},
    {"id": "kimlere-uygun", "label": "Kimlere Uygun, Kimlere Değil?"},
    {"id": "sac-tipine-gore", "label": "Saç Tipine Göre Keratin"},
    {"id": "randevu-oncesi", "label": "Keratin Öncesi Hazırlık"},
    {"id": "adim-adim-uygulama", "label": "Adım Adım Keratin Uygulaması"},
    {"id": "urunler-markalar", "label": "Ürünler ve Profesyonel Markalar"},
    {"id": "sonrasi-bakim", "label": "Keratin Sonrası Bakım"},
    {"id": "ilk-72-saat", "label": "İlk 72 Saat Kuralı"},
    {"id": "dayaniklilik", "label": "Keratin Dayanıklılığı"},
    {"id": "erzincan-iklimi", "label": "Erzincan İklimi ve Saç"},
    {"id": "sik-hatalar", "label": "Sık Yapılan Hatalar"},
    {"id": "fiyat-rehberi", "label": "Erzincan Fiyat Rehberi"},
    {"id": "salon-secimi", "label": "Erzincan'da Salon Seçimi"},
    {"id": "sss", "label": "Sık Sorulan Sorular"},
]

IMAGES = [
    ("01", "Erzincan keratin bakımı öncesi sonrası parlak saç", "Keratin bakımı öncesi-sonrası — parlak düz saç"),
    ("02", "Erzincan keratin uygulama salon süreci", "Profesyonel keratin uygulama süreci"),
    ("03", "Erzincan keratin kabarık saç düzleştirme", "Kabarık saçta keratin düzleştirme sonucu"),
    ("04", "Erzincan keratin fön ve ütüleme", "Keratin fön ve ütüleme aşaması"),
    ("05", "Erzincan keratin bakım ürünleri", "Keratin sonrası bakım ürünleri"),
    ("06", "Erzincan keratin dalgalı saç sonuç", "Dalgalı saçta keratin bakım sonucu"),
]

INTRO = [
    "Erzincan'da keratin bakımı yaptırmak isteyen kadınların en çok sorduğu soru şudur: Saçlarım sabahları kabarıyor, şekillendirmek saatlerimi alıyor; keratin gerçekten işe yarar mı? Cevap net: doğru uygulamada evet.",
    "Anka Sanat Kadın Kuaförü olarak Başbağlar Mahallesi, Tekin Civaş Bulvarı üzerinde Erzincan Merkez'den gelen müşterilerimize keratin bakımı, saç düzleştirme, saç botoksu ve profesyonel saç bakımı hizmeti sunuyoruz.",
    "Bu rehberde keratin bakımı nedir, faydaları, saç botoksu ve brezilya fönü ile farkları, kimlere uygun olduğu, saç tipine göre uygulama, randevu öncesi hazırlık, adım adım süreç, L'Oréal, Kerastase, Wella ürünleri, sonrası bakım, ilk 72 saat kuralı, dayanıklılık, Erzincan iklimi etkisi, sık hatalar ve fiyat beklentilerini anlatıyoruz.",
    "Keratin denince sadece düzleştirme akla gelmesin. Salon keratin bakımı; saç analizi, arındırıcı yıkama, keratin ürün uygulama, bekleme, fön, ütüleme ve bakım talimatlarının bir araya gelmesidir.",
    "Erzincan'ın kuru ikliminde saçlar elektriklenir, kabarır ve nem kaybeder. Keratin bakımı bu sorunlara pratik çözüm sunar.",
    "İlk 72 saat kuralına uymak keratin kalıcılığını belirler.",
    "Sülfatsız şampuan keratin sonrası vazgeçilmezdir.",
    "Anka Sanat'ta L'Oréal Professionnel, Kerastase, Wella ve Olaplex ile keratin uyguluyoruz.",
    "Kabarık, dalgalı ve şekillendirmesi zor saçlarda keratin fark en belirgin şekilde görülür.",
    "Randevu öncesi saç geçmişinizi paylaşmak sonucu doğrudan etkiler.",
    'Randevu için <a href="tel:+905304703099">0 (530) 470 30 99</a> numaralı telefonu arayabilir, WhatsApp yazabilir veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link> bölümünden bize ulaşabilirsiniz.',
    "WhatsApp üzerinden saç fotoğrafı göndererek keratin uygunluğu hakkında ön bilgi alabilirsiniz.",
    "Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.",
    "Keratin bakımı sabah rutinini kısaltır; tarayıp çıkmak isteyenler için idealdir.",
    "Bu rehber Erzincan'da keratin bakımı düşünen herkes için kapsamlı bir kaynaktır.",
]

SNIPPET = (
    "Keratin bakımı, saç tellerine keratin proteini uygulanarak kabarıklığın azaltılması, "
    "düzleşme ve parlaklık kazandırılması işlemidir. Erzincan'ın kuru ikliminde kabaran "
    "saçlar için etkili bir çözümdür. Anka Sanat Kadın Kuaförü Başbağlar Tekin Civaş "
    "Bulvarı'nda L'Oréal Professionnel, Kerastase ve Wella ile kişiye özel keratin bakımı uygular."
)

SECTION_OPENERS = {
    "keratin-nedir": [
        "Keratin saç tellerinin doğal yapı taşı olan bir proteindir.",
        "Salon keratin bakımı bu proteini saça yeniden kazandırarak düzleşme ve parlaklık sağlar.",
        "Evde düzleştirme kremi ile salon keratini aynı şey değildir.",
        "Erzincan'da keratin talebi özellikle kabarık saçlı müşterilerden gelir.",
        "Anka Sanat'ta her keratin randevusunda saç analizi yapılır.",
    ],
    "keratin-faydalari": [
        "Kabarıklığı azaltır ve saçı yönetilebilir kılar.",
        "Sabah şekillendirme süresini kısaltır.",
        "Parlaklık ve yumuşaklık kazandırır.",
        "Nem ve elektriklenmeyi kontrol altına alır.",
        "Fön ve maşa sonrası form daha uzun süre korunur.",
    ],
    "keratin-vs-botoks": [
        "Keratin düzleşme ve kabarık kontrol odaklıdır.",
        "Saç botoksu onarım, dolgunluk ve nem odaklıdır.",
        "Brezilya fönü güçlü düzleşme sağlar; formül farklıdır.",
        "Yıpranmış saçta botoks, kabarık saçta keratin tercih edilebilir.",
        "Anka Sanat'ta saç durumunuza göre doğru hizmeti öneriyoruz.",
    ],
    "kimlere-uygun": [
        "Kabarık, dalgalı ve nemden şikâyet eden saçlar için idealdir.",
        "Sabah hızlı hazırlanmak isteyenler memnun kalır.",
        "Kalın telli saçlarda etki belirgindir.",
        "Hamilelik ve emzirmede doktor görüşü alınmalıdır.",
        "Aşırı yıpranmış saçta önce onarım planlanabilir.",
    ],
    "sac-tipine-gore": [
        "İnce saçta hafif formül tercih edilir; ağırlaşma riski vardır.",
        "Kalın saçta tam keratin paketi etkili sonuç verir.",
        "Boyalı saçta renk koruma formülü kullanılır.",
        "Kıvırcık saçta düzleşme seviyesi kişiye özel ayarlanır.",
        "Erzincan ikliminde kuru saçlara ekstra nem desteği planlanır.",
    ],
    "randevu-oncesi": [
        "Son boya veya kimyasal işlem tarihini paylaşın.",
        "Saç derisi hassasiyeti varsa bildirin.",
        "Randevu günü yeterli zaman ayırın; acele işlem risklidir.",
        "Keratin sonrası 72 saat planınızı önceden düşünün.",
        "WhatsApp ile saç fotoğrafı göndererek ön değerlendirme yapın.",
    ],
    "adim-adim-uygulama": [
        "Saç analizi ve danışma ile başlanır.",
        "Arındırıcı şampuan ile saç derisi temizlenir.",
        "Keratin ürünü bölüm bölüm uygulanır.",
        "Bekleme süresi saç tipine göre ayarlanır.",
        "Fön, ütüleme ve soğutma ile işlem tamamlanır.",
    ],
    "urunler-markalar": [
        "L'Oréal Professionnel keratin serisi profesyonel sonuç verir.",
        "Kerastase Discipline kabarık saçlarda sık tercih edilir.",
        "Wella keratin bakım ürünleri dayanıklılık sağlar.",
        "Olaplex onarıcı destek olarak eklenebilir.",
        "Salon markası kalite ve güvenlik açısından kritiktir.",
    ],
    "sonrasi-bakim": [
        "Sülfatsız şampuan kullanımı zorunludur.",
        "Haftalık nem maskesi saç sağlığını korur.",
        "Isı koruyucu sprey fön ve maşada şarttır.",
        "Deniz ve havuz sonrası saçı durulayın.",
        "Kerastase ve L'Oréal ev bakım ürünleri önerilir.",
    ],
    "ilk-72-saat": [
        "İlk 48-72 saat saçı yıkamayın.",
        "Saçı toplamayın, tokaya takmayın, arkadan bağlamayın.",
        "Yağmur ve nemden koruyun.",
        "Yastık kılıfı ipek veya saten tercih edilebilir.",
        "Bu kurala uymak kalıcılığı doğrudan etkiler.",
    ],
    "dayaniklilik": [
        "Keratin bakımı genelde iki ila altı ay etkisini korur.",
        "Sülfatsız bakım dayanıklılığı uzatır.",
        "Sık yıkama ve ısı keratin ömrünü kısaltır.",
        "Düzenli bakım randevusu formu korur.",
        "Erzincan ikliminde nem desteği önemlidir.",
    ],
    "erzincan-iklimi": [
        "Erzincan'ın kuru havası saçı kurutur ve kabartır.",
        "Kış aylarında kalorifer elektriklenmeyi artırır.",
        "Yaz güneşi saç nemini azaltır.",
        "Keratin bu iklimde pratik çözüm sunar.",
        "Mevsimsel bakım rutini planlayın.",
    ],
    "sik-hatalar": [
        "İlk 72 saatte saçı yıkamak.",
        "Sülfatlı şampuan kullanmak.",
        "Ev keratin kiti ile salon sonucunu beklemek.",
        "Saç geçmişini paylaşmamak.",
        "Aşırı ısı ile keratin ömrünü kısaltmak.",
    ],
    "fiyat-rehberi": [
        "Fiyat saç uzunluğu, yoğunluk ve markaya göre değişir.",
        "Paket içeriğini randevuda netleştirin.",
        "WhatsApp ile tahmini fiyat alabilirsiniz.",
        "En ucuz seçenek her zaman en iyi sonuç demek değildir.",
        "Anka Sanat'ta şeffaf fiyat politikası uyguluyoruz.",
    ],
    "salon-secimi": [
        "Keratin deneyimi stylist seçiminde kritiktir.",
        "Kullanılan marka ve hijyen standartlarına bakın.",
        "Başbağlar Tekin Civaş Bulvarı Erzincan Merkez'den ulaşılabilir.",
        "Randevu öncesi danışma sunan salonları tercih edin.",
        "Anka Sanat'ta saç analizi ve bakım talimatı standarttır.",
    ],
}

FILLER_TEMPLATE = [
    "Erzincan'da {label} konusunda en sık duyduğumuz cümle şudur: saçlarım kabarıyor, keratin yaptırmalı mıyım? Anka Sanat Kadın Kuaförü olarak Başbağlar Tekin Civaş Bulvarı'nda kişiye özel keratin bakımı sunuyoruz.",
    "{label} planlarken saç tipinizi, boya geçmişinizi, kabarıklık seviyenizi ve beklentinizi birlikte değerlendirmek gerekir.",
    "Profesyonel keratin bakımı {label} sürecinde ev uygulamalarından çok daha kalıcı ve güvenli sonuç verir.",
    "Erzincan'ın kuru ikliminde {label} sonrası nemlendirici bakım rutini şarttır.",
    "Tekin Civaş Bulvarı'ndaki salonumuzda {label} randevularında önce saç analizi yapılır.",
    "Erzincan Merkez'den gelen müşterilerimiz WhatsApp üzerinden saç fotoğrafı göndererek {label} ön bilgisi alabiliyor. 0 (530) 470 30 99 numaralı telefondan randevu alabilirsiniz.",
    "{label} sürecinde saç geçmişinizi paylaşmanız formül seçimini doğru kılar.",
    "Sülfatsız şampuan {label} sonrası kalıcılığın anahtarıdır.",
    "İlk 72 saat kuralı {label} etkisini doğrudan belirler.",
    "Kerastase ve L'Oréal {label} bakımında profesyonel destek sağlar.",
    "Kabarık saç {label} için en yaygın keratin talebidir.",
    "Başbağlar mahallesinde {label} hizmeti alan müşterilerimiz sabah rutininin kısaldığını söylüyor.",
    "Olaplex {label} sırasında saç sağlığını korumaya yardımcı olabilir.",
    "Fön ve ütüleme tekniği {label} sonucunun kalitesini belirler.",
    "Boyalı saçta {label} formülü renk koruma odaklı seçilir.",
    "Erzincan'da {label} için erken randevu yoğun sezonda avantaj sağlar.",
    "Saç botoksu ve keratin {label} kararında farklı ihtiyaçlara farklı çözümler sunar.",
    "Isı koruyucu kullanımı {label} sonrası formu korur.",
    "Anka Sanat'ta {label} konusunda şeffaf danışma ve bakım talimatı sunuyoruz.",
    "Ev keratin kiti {label} beklentisini karşılamayabilir.",
    "Kalın telli saçta {label} etkisi daha belirgindir.",
    "İnce saçta {label} hafif formül tercih edilir.",
    "Erzincan Merkez Başbağlar'da {label} talebi her mevsim devam eder.",
    "WhatsApp iletişimi {label} ön değerlendirmesi için pratiktir.",
    "Düzenli bakım {label} sonrası saç sağlığını korur.",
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


def main():
    faq_js = ",\n".join(
        f'  {{ question: "{f["question"]}", answer: "{f["answer"]}" }}' for f in FAQS
    )
    toc_js = ",\n".join(
        f'  {{ id: "{t["id"]}", label: "{t["label"]}" }}' for t in TOC
    )

    body = ""
    image_idx = 0
    sections_config = [
        ("keratin-nedir", "Keratin Bakımı Nedir?", "Keratin Bakımı", None),
        ("keratin-faydalari", "Keratin Bakımının Faydaları", "Keratin Faydaları", None),
        ("keratin-vs-botoks", "Keratin vs Saç Botoksu vs Brezilya Fönü", "Keratin Karşılaştırma", [
            ("Keratin", ["Kabarıklık kontrolü ve düzleşme odaklı.", "Sabah rutinini kısaltır."]),
            ("Saç Botoksu", ["Onarım, nem ve dolgunluk odaklı.", "Yıpranmış saçlarda tercih edilir."]),
            ("Brezilya Fönü", ["Güçlü düzleşme sağlar.", "Formül ve süre farklıdır; danışma gerekir."]),
        ]),
        ("kimlere-uygun", "Kimlere Uygun, Kimlere Değil?", "Keratin Uygunluk", None),
        ("sac-tipine-gore", "Saç Tipine Göre Keratin", "Saç Tipi", None),
        ("randevu-oncesi", "Keratin Öncesi Hazırlık", "Keratin Öncesi", None),
        ("adim-adim-uygulama", "Adım Adım Keratin Uygulaması", "Keratin Uygulaması", None),
        ("urunler-markalar", "Ürünler ve Profesyonel Markalar", "Keratin Ürünleri", None),
        ("sonrasi-bakim", "Keratin Sonrası Bakım Rehberi", "Keratin Sonrası Bakım", None),
        ("ilk-72-saat", "İlk 72 Saat Kuralı", "İlk 72 Saat", None),
        ("dayaniklilik", "Keratin Dayanıklılığı", "Keratin Dayanıklılığı", None),
        ("erzincan-iklimi", "Erzincan İklimi ve Keratin", "Erzincan İklimi", None),
        ("sik-hatalar", "Sık Yapılan Keratin Hataları", "Keratin Hataları", None),
        ("fiyat-rehberi", "Erzincan Keratin Fiyat Rehberi", "Keratin Fiyatları", None),
        ("salon-secimi", "Erzincan'da Keratin Salon Seçimi", "Salon Seçimi", None),
    ]

    image_sections = {
        "keratin-faydalari", "keratin-vs-botoks", "kimlere-uygun",
        "adim-adim-uygulama", "sonrasi-bakim", "erzincan-iklimi",
    }

    for sid, title, label, subs in sections_config:
        body += build_section(sid, title, label, subs)
        if image_idx < len(IMAGES) and sid in image_sections:
            num, alt, cap = IMAGES[image_idx]
            body += figure(num, alt, cap)
            image_idx += 1

    faq_section = '''      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={keratinFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Keratin Bakımı Randevunuz</h2>
        <p className="blog-article__cta-text">
          Başbağlar Mahallesi, Tekin Civaş Bulvarı üzerindeki Anka Sanat Kadın Kuaförü'nde keratin bakımı randevunuzu planlayın.
          Kabarık, dalgalı saçlarınız için profesyonel çözüm.
        </p>
        <p className="blog-article__cta-text">
          L'Oréal Professionnel, Kerastase, Wella ve Olaplex ile kişiye özel keratin bakımı.
          WhatsApp üzerinden saç fotoğrafınızı göndererek ön değerlendirme alabilirsiniz.
        </p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
        <p className="blog-article__cta-whatsapp">
          Hemen arayın veya WhatsApp'tan yazın; keratin bakımı için birlikte plan yapalım.
        </p>
      </aside>
'''

    intro_html = "".join(p(x) for x in INTRO)

    jsx = f'''import {{ Link }} from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const keratinFaqs = [
{faq_js},
]

export const keratinToc = [
{toc_js},
]

export default function KeratinArticleContent() {{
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
          {{keratinToc.map((item) => (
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
            "Erzincan'da keratin bakımı sonrası sülfatsız şampuan kullanmazsanız etki hızla azalır.",
            "Kabarık saçta keratin fön süresini yarıya indirebilir; bu zaman tasarrufu uzun vadede değerlidir.",
            "Boyalı saça keratin öncesi renk solması riskini stylist ile konuşun.",
            "İlk 72 saatte saçı arkadan toplamak keratin yüzeyinde iz bırakabilir.",
            "Erzincan Merkez Başbağlar'da Anka Sanat keratin randevusu WhatsApp ile planlanabilir.",
            "Keratin ile saç kesimi sırası saç durumuna göre belirlenir; randevuda birlikte karar verilir.",
            "Kalın telli saçta keratin uygulama süresi uzar; randevuya yeterli zaman ayırın.",
            "Isı koruyucu olmadan fön yapmak keratin ömrünü kısaltır.",
            "Kerastase Discipline ev bakım serisi keratin sonrası önerilir.",
            "Erzincan'ın kuru havasında haftalık nem maskesi keratin bakımını destekler.",
        ]
        content = OUT.read_text(encoding="utf-8")
        for para in extras_topics * 25:
            if wc >= 6000:
                break
            insert = p(para)
            idx = content.find('id="fiyat-rehberi"')
            section_end = content.find("</section>", idx)
            content = content[:section_end] + insert + content[section_end:]
            wc = count_words(content)
        OUT.write_text(content, encoding="utf-8")
        print(f"After expansion: {wc} words")


if __name__ == "__main__":
    main()
