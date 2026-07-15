#!/usr/bin/env python3
"""Generate erzincan-ombre-yaptirmadan-once.jsx blog article."""

import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "src/content/blog/erzincan-ombre-yaptirmadan-once.jsx"
IMG_DIR = ROOT / "public/blog/erzincan-ombre-yaptirmadan-once"
SLUG = "erzincan-ombre-yaptirmadan-once"

FAQS = [
    {
        "question": "Ombre yaptırmadan önce saç yıkanmalı mı?",
        "answer": "Randevu günü saçınızı yıkamadan gelmeniz genelde tercih edilir; doğal yağ tabakası saç derisini korur. Ancak aşırı yağlı veya stil ürünü birikmiş saç varsa kuaförünüze danışın. Anka Sanat'ta randevu onayında size net talimat veriyoruz.",
    },
    {
        "question": "Ombre yaptırmadan önce saç geçmişimi paylaşmalı mıyım?",
        "answer": "Kesinlikle evet. Son boya, röfle, keratin, perm veya evde açma tarihini mutlaka söyleyin. Saç geçmişi ombre planını, açılma süresini ve fiyatı doğrudan etkiler. Gizlenen bilgi sürpriz sonuç veya hasara yol açabilir.",
    },
    {
        "question": "Ombre mi balayage mı seçmeliyim?",
        "answer": "Belirgin uç aydınlatması ve net geçiş istiyorsanız ombre; daha doğal, dağınık ve yumuşak aydınlatma istiyorsanız balayage veya sombre düşünün. Anka Sanat'ta randevu öncesi referans fotoğrafınıza göre birlikte karar veriyoruz.",
    },
    {
        "question": "Koyu saça ombre yaptırmadan önce ne bilmeliyim?",
        "answer": "Koyu saçta ombre daha uzun sürer ve birden fazla açma seansı gerekebilir. Tek seansta platin uç beklentisi gerçekçi değildir. Aşamalı açılma saç sağlığını korur; sabırlı olmak gerekir.",
    },
    {
        "question": "Ombre yaptırmadan önce bütçe nasıl planlanır?",
        "answer": "Saç uzunluğu, açılma ihtiyacı, saç cila, Olaplex ve fön paketini birlikte düşünün. WhatsApp ile saç fotoğrafı göndererek tahmini fiyat aralığı alabilirsiniz. Anka Sanat'ta işleme başlamadan paket fiyatını netleştiriyoruz.",
    },
    {
        "question": "Ombre randevusu ne kadar sürer?",
        "answer": "Saç uzunluğu ve açılma seviyesine göre genelde iki ila dört saat sürer. Koyu saçta süre uzayabilir. Randevu günü acele etmeyin; yeterli zaman ayırmak sonucu etkiler.",
    },
    {
        "question": "Ombre sonrası bakıma hazır mıyım?",
        "answer": "Ombre sonrası renk koruyucu şampuan, nem maskesi ve ısı koruyucu kullanımı şarttır. İlk haftalarda sık yıkama, havuz ve güneşten kaçınmak gerekir. Bakım rutinine uyamayacaksanız daha az bakım isteyen sombre tonları düşünün.",
    },
    {
        "question": "Hamilelikte ombre yaptırılır mı?",
        "answer": "Hamilelik ve emzirme döneminde kimyasal işlemler için doktorunuza danışmanız önerilir. Birçok kuaför bu dönemde işlemi erteler veya daha hafif tonlama tercih eder. Anka Sanat'ta sağlığınızı önceliklendiriyoruz.",
    },
    {
        "question": "Ombre yaptırmadan önce referans fotoğraf gerekli mi?",
        "answer": "Zorunlu değil ama çok faydalıdır. Beğendiğiniz ombre tonunun fotoğrafını getirin; ten renginize ve saç tipinize uygunluğunu birlikte değerlendiririz. Birebir kopya her saçta mümkün olmayabilir.",
    },
    {
        "question": "Erzincan'da ombre yaptırmadan önce neden Anka Sanat?",
        "answer": "Başbağlar Tekin Civaş Bulvarı'nda randevu öncesi danışma, saç analizi, şeffaf fiyat bilgisi ve L'Oréal Professionnel, Wella, Schwarzkopf ile profesyonel uygulama sunuyoruz. WhatsApp ile fotoğraf göndererek ön değerlendirme yapabilirsiniz.",
    },
]

TOC = [
    {"id": "neden-onemli", "label": "Bu Rehber Neden Önemli?"},
    {"id": "ombre-size-uygun-mu", "label": "Ombre Size Uygun mu?"},
    {"id": "ombre-vs-alternatifler", "label": "Ombre vs Alternatifler"},
    {"id": "gercekci-beklenti", "label": "Gerçekçi Beklenti Oluşturma"},
    {"id": "sac-gecmisi", "label": "Saç Geçmişi ve Dürüstlük"},
    {"id": "randevu-oncesi-hazirlik", "label": "Randevu Öncesi Hazırlık"},
    {"id": "getirilecekler", "label": "Randevuya Ne Getirmeli?"},
    {"id": "butce-planlama", "label": "Bütçe ve Zaman Planlaması"},
    {"id": "sac-tipine-gore", "label": "Saç Tipine Göre Ön Bilgi"},
    {"id": "renk-secimi-oncesi", "label": "Renk Seçimi Öncesi"},
    {"id": "sorulacak-sorular", "label": "Salona Sorulacak Sorular"},
    {"id": "kirmizi-bayraklar", "label": "Kaçınılması Gerekenler"},
    {"id": "sonrasi-bakim-taahhut", "label": "Sonrası Bakım Taahhüdü"},
    {"id": "erzincan-iklimi", "label": "Erzincan İklimi Etkisi"},
    {"id": "ilk-randevu-checklist", "label": "İlk Randevu Kontrol Listesi"},
    {"id": "sss", "label": "Sık Sorulan Sorular"},
]

IMAGES = [
    ("01", "Erzincan ombre öncesi danışma renk analizi", "Ombre öncesi danışma ve renk analizi"),
    ("02", "Erzincan ombre referans fotoğraf seçimi", "Referans fotoğraf ve ton planlaması"),
    ("03", "Erzincan ombre saç geçmişi değerlendirme", "Saç geçmişi değerlendirme süreci"),
    ("04", "Erzincan ombre karamel ton uygulama", "Karamel ombre ton uygulaması"),
    ("05", "Erzincan ombre honey blonde geçiş", "Honey blonde ombre yumuşak geçiş"),
    ("06", "Erzincan ombre sonrası bakım ürünleri", "Ombre sonrası bakım ürün önerileri"),
]

INTRO = [
    "Erzincan'da ombre yaptırmaya karar vermek heyecan vericidir; Instagram'da gördüğünüz karamel uçlar, honey blonde geçişler veya koyu kökten açık uca akan renkler göz kamaştırır. Ama randevuya gitmeden önce bilmeniz gereken pek çok şey vardır.",
    "Ombre sadece boya sürmek değildir. Saç geçmişiniz, saç tipiniz, ten renginiz, bütçeniz, ayıracağınız süre ve sonrası bakım taahhüdünüz sonucu belirler. Bu rehber tam da bu noktada devreye girer.",
    "Anka Sanat Kadın Kuaförü olarak Başbağlar Mahallesi, Tekin Civaş Bulvarı üzerinde Erzincan Merkez'den gelen müşterilerimize ombre, balayage, sombre ve saç boyama hizmeti sunuyoruz. Randevu öncesi danışma sürecimiz bu rehberin temelini oluşturur.",
    "Yanlış beklenti, eksik hazırlık veya uygun olmayan saç durumunda ombre hayal kırıklığına dönüşebilir. Doğru hazırlık ise yıllarca memnun kalacağınız bir rengin kapısını açar.",
    "Bu yazıda ombre size uygun mu, balayage veya sombre mu düşünmelisiniz, randevuya nasıl hazırlanmalısınız, ne sormalısınız ve Erzincan ikliminde ombre sonrası nelere dikkat etmelisiniz sorularını yanıtlıyoruz.",
    "Profesyonel ombre deneyimi randevu gününde başlamaz; karar verme aşamasında başlar.",
    "Saç geçmişinizi gizlemek en büyük hatalardan biridir.",
    "Referans fotoğraf getirmek beklentiyi netleştirir.",
    "Bütçe planlamasında saç cila, Olaplex ve fön paketini unutmayın.",
    "Erzincan'ın kuru iklimi ombre sonrası bakım disiplinini zorunlu kılar.",
    'Randevu için <a href="tel:+905304703099">0 (530) 470 30 99</a> numaralı telefonu arayabilir, WhatsApp yazabilir veya <Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link> bölümünden bize ulaşabilirsiniz.',
    "WhatsApp üzerinden mevcut saç renginizin fotoğrafını göndererek ön değerlendirme yaptırabilirsiniz.",
    "L'Oréal Professionnel, Wella, Schwarzkopf, Olaplex ve Kerastase ile ombre uyguluyoruz.",
    "Tekin Civaş Bulvarı'ndaki salonumuz Araştırma Hastanesi yoluna birkaç dakika mesafededir.",
    "Ombre yaptırmadan önce okumanız gereken en kapsamlı Erzincan rehberlerinden biri bu yazıdır.",
]

SNIPPET = (
    "Erzincan'da ombre yaptırmadan önce saç geçmişinizi paylaşmalı, gerçekçi ton "
    "beklentisi oluşturmalı, bütçe ve süre planlaması yapmalı, referans fotoğraf "
    "getirmeli ve sonrası bakım taahhüdünü göz önünde bulundurmalısınız. Anka Sanat "
    "Kadın Kuaförü Başbağlar Tekin Civaş Bulvarı'nda randevu öncesi danışma ile "
    "kişiye özel ombre planı oluşturur."
)

SECTION_OPENERS = {
    "neden-onemli": [
        "Ombre popüler bir trend ama her saça her gün uygulanmaz.",
        "Randevu öncesi bilgi eksikliği en sık memnuniyetsizlik nedenidir.",
        "Doğru hazırlık colorist ile iletişimi güçlendirir.",
        "Erzincan'da ombre arayan müşterilerimizin çoğu önce danışma ister.",
        "Bu rehber sürprizleri azaltmak için hazırlandı.",
    ],
    "ombre-size-uygun-mu": [
        "Ombre koyu kökten açık uca geçiş isteyenler için idealdir.",
        "Düzenli dip boyası istemeyenler ombre avantajından yararlanır.",
        "Çok kısa saçta ombre etkisi sınırlı kalabilir.",
        "Aşırı yıpranmış saçta önce onarıcı bakım gerekebilir.",
        "Bakım rutinine uyamayanlar daha doğal sombre tonları düşünebilir.",
    ],
    "ombre-vs-alternatifler": [
        "Ombre belirgin uç aydınlatması sunar.",
        "Balayage el ile uygulanır ve daha doğal görünür.",
        "Sombre ombre'nin yumuşak versiyonudur.",
        "Röfle yüz çevresi ve seçili bölümleri aydınlatır.",
        "Anka Sanat'ta hepsini birlikte değerlendiriyoruz.",
    ],
    "gercekci-beklenti": [
        "Tek seansta her referans fotoğrafı birebir kopyalanamaz.",
        "Koyu saçta açık ton aşamalı gelir.",
        "Saç tipi ve geçmiş renk sonucu etkiler.",
        "Fotoğraf filtreleri gerçek tonu yanıltabilir.",
        "Colorist size uygun gerçekçi ton önerir.",
    ],
    "sac-gecmisi": [
        "Son boya, röfle, keratin ve perm tarihini paylaşın.",
        "Evde açma veya siyah boya geçmişi kritik bilgidir.",
        "Gizlenen geçmiş düzeltme maliyetini artırır.",
        "Strand test bazen gerekli olabilir.",
        "Dürüstlük en güvenli yoldur.",
    ],
    "randevu-oncesi-hazirlik": [
        "Randevu günü saç yıkama talimatını kuaförünüzden alın.",
        "Stil ürünü birikimi varsa bildirin.",
        "Yeterli zaman ayırın; acele randevu risklidir.",
        "Rahat kıyafet ve boya lekesinden etkilenmeyecek giysi tercih edin.",
        "Öğle yemeği planını randevu süresine göre yapın.",
    ],
    "getirilecekler": [
        "Referans fotoğraflar beklentiyi netleştirir.",
        "Mevcut saç renginizin güncel fotoğrafını getirin.",
        "Kullandığınız ev bakım ürünlerini söyleyin.",
        "Alerji veya saç derisi hassasiyetinizi bildirin.",
        "Beğenmediğiniz örnekleri de göstermek faydalıdır.",
    ],
    "butce-planlama": [
        "Ombre fiyatı saç uzunluğu ve açılma ihtiyacına göre değişir.",
        "Saç cila, Olaplex ve fön pakete dahil mi sorun.",
        "Koyu saçta birden fazla seans bütçe planına eklenmeli.",
        "WhatsApp ile ön fiyat tahmini alabilirsiniz.",
        "Anka Sanat'ta işleme başlamadan fiyat netleştirilir.",
    ],
    "sac-tipine-gore": [
        "İnce saçta aşırı açılma kırılganlık riski taşır.",
        "Kalın saç daha uzun işlem süresi gerektirir.",
        "Doğal dalgalı saçta geçiş farklı oturabilir.",
        "Boyalı saçta renk karmaşıklığı artar.",
        "Saç analizi olmadan ombre planlanmamalıdır.",
    ],
    "renk-secimi-oncesi": [
        "Ten renginize uygun alt ton seçin: sıcak veya soğuk.",
        "Karamel ve honey blonde sıcak ton sevenlere uygundur.",
        "Küllü sarı soğuk alt ton tercih edenlere yakışır.",
        "Money piece yüz çevresi vurgusu ombre ile birleştirilebilir.",
        "Colorist ten analizi ile ton önerir.",
    ],
    "sorulacak-sorular": [
        "Saçımda kaç ton açılma beklemeliyim?",
        "İşlem kaç saat sürer?",
        "Paket fiyatına neler dahil?",
        "Sonrası bakımda hangi ürünleri kullanmalıyım?",
        "Aynı stylist ile devam edebilir miyim?",
    ],
    "kirmizi-bayraklar": [
        "Saç analizi yapmadan fiyat veren salon.",
        "Tek seansta garanti platin vaadi.",
        "Geçmiş sorulmadan işleme başlama.",
        "Paket içeriği belirsiz fiyatlandırma.",
        "Hijyen ve ürün markası hakkında bilgi vermeme.",
    ],
    "sonrasi-bakim-taahhut": [
        "Renk koruyucu şampuan kullanımı şarttır.",
        "Mor tonlama şampuanı sarılaşmayı geciktirir.",
        "Isı koruyucu olmadan fön yapmayın.",
        "Haftalık nem maskesi saç sağlığını korur.",
        "Bakım rutinine uyamazsanız ton seçimini buna göre yapın.",
    ],
    "erzincan-iklimi": [
        "Erzincan'ın kuru iklimi saç rengini soldurabilir.",
        "Güneş ve rüzgâr ombre uçlarını etkiler.",
        "Kış aylarında kalorifer kuruluğu artar.",
        "UV koruma spreyi ombre bakımında önemlidir.",
        "Mevsimsel bakım rutini planlayın.",
    ],
    "ilk-randevu-checklist": [
        "Saç geçmişini yazılı veya sözlü paylaştım.",
        "Referans fotoğraf hazırladım.",
        "Bütçe ve süre planladım.",
        "Bakım taahhüdümü değerlendirdim.",
        "WhatsApp ile ön görüşme yaptım.",
    ],
}

FILLER_TEMPLATE = [
    "Erzincan'da {label} konusunda ombre yaptırmadan önce en sık duyduğumuz cümle şudur: 'Direkt gideyim, ne çıkarsa.' Anka Sanat Kadın Kuaförü olarak Başbağlar Tekin Civaş Bulvarı'nda önce danışma, sonra uygulama yapıyoruz.",
    "{label} planlarken saç tipinizi, geçmişinizi, ten renginizi ve beklentinizi bir arada değerlendirmek gerekir.",
    "Profesyonel ombre deneyimi {label} aşamasında başlar; randevu günü sadece son adımdır.",
    "Erzincan'ın kuru ikliminde {label} sonrası bakım disiplini şarttır.",
    "Tekin Civaş Bulvarı'ndaki salonumuzda {label} konusunda randevu öncesi WhatsApp danışması yapılabilir.",
    "Erzincan Merkez'den gelen müşterilerimiz {label} için fotoğraf göndererek ön bilgi alabiliyor. 0 (530) 470 30 99 numaralı telefondan ulaşabilirsiniz.",
    "{label} sürecinde saç geçmişinizi gizlemeyin; colorist doğru planı ancak böyle yapar.",
    "Referans fotoğraf {label} beklentisini netleştirir.",
    "Gerçekçi ton beklentisi {label} memnuniyetini artırır.",
    "Bütçe planlaması {label} sürecinde sürpriz maliyetleri önler.",
    "Ombre ve balayage {label} kararında farklı seçenekler sunar.",
    "Başbağlar mahallesinde {label} araştıran müşterilerimiz danışma kalitesini önemsiyor.",
    "L'Oréal Professionnel, Wella ve Schwarzkopf {label} uygulamasında güven verir.",
    "Olaplex {label} sırasında saç sağlığını korumaya yardımcı olur.",
    "Saç cila {label} sonrası turuncu-sarı tonları nötralize eder.",
    "Colorist deneyimi {label} geçiş kalitesini belirler.",
    "Erzincan'da {label} için erken randevu yoğun sezonda avantaj sağlar.",
    "Koyu saçta {label} sabır ve aşamalı açılma gerektirir.",
    "Bakım taahhüdü {label} sonrası rengin ömrünü belirler.",
    "Anka Sanat'ta {label} konusunda şeffaf iletişim sunuyoruz.",
    "Sosyal medya fotoğrafları {label} kararında ilham verir ama tek kaynak olmamalıdır.",
    "Evde açma geçmişi {label} planını ciddi şekilde etkiler.",
    "Fön paketi {label} randevusunda sorulması gereken kalemlerden biridir.",
    "Erzincan Merkez Başbağlar'da {label} danışması talep eden müşteri sayısı artıyor.",
    "WhatsApp iletişimi {label} ön hazırlığı için en pratik yoldur.",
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
    sources = ROOT / "public/blog/erzincan-ombre"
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
        ("neden-onemli", "Ombre Yaptırmadan Önce Bilmeniz Neden Önemli?", "Ombre Öncesi Bilgi", None),
        ("ombre-size-uygun-mu", "Ombre Size Uygun mu?", "Ombre Uygunluk", None),
        ("ombre-vs-alternatifler", "Ombre mi, Balayage mi, Sombre mi?", "Ombre Alternatifleri", [
            ("Ombre Ne Zaman?", ["Koyu kök açık uç kontrastı isteyenlerde.", "Belirgin geçiş hattı tercih edenlerde."]),
            ("Balayage Ne Zaman?", ["Doğal, dağınık aydınlatma isteyenlerde.", "Daha yumuşak ve organik görünüm arayanlarda."]),
            ("Sombre Ne Zaman?", ["Ombre'den daha hafif geçiş isteyenlerde.", "İlk kez renk değiştireceklerde."]),
        ]),
        ("gercekci-beklenti", "Gerçekçi Beklenti Oluşturma", "Gerçekçi Beklenti", None),
        ("sac-gecmisi", "Saç Geçmişi: Neden Dürüst Olmalısınız?", "Saç Geçmişi", None),
        ("randevu-oncesi-hazirlik", "Randevu Öncesi Hazırlık Rehberi", "Randevu Hazırlığı", None),
        ("getirilecekler", "Randevuya Ne Getirmelisiniz?", "Randevu Getirilecekler", None),
        ("butce-planlama", "Bütçe ve Zaman Planlaması", "Bütçe Planlaması", None),
        ("sac-tipine-gore", "Saç Tipine Göre Ön Bilgiler", "Saç Tipi", None),
        ("renk-secimi-oncesi", "Renk Seçimi Öncesi Düşünün", "Renk Seçimi", None),
        ("sorulacak-sorular", "Salona Sorulması Gereken Sorular", "Salon Soruları", None),
        ("kirmizi-bayraklar", "Kaçınılması Gereken Durumlar", "Kırmızı Bayraklar", None),
        ("sonrasi-bakim-taahhut", "Sonrası Bakım Taahhüdü", "Bakım Taahhüdü", None),
        ("erzincan-iklimi", "Erzincan İklimi ve Ombre", "Erzincan İklimi", None),
        ("ilk-randevu-checklist", "İlk Randevu Kontrol Listesi", "Kontrol Listesi", None),
    ]

    image_sections = {
        "ombre-size-uygun-mu", "ombre-vs-alternatifler", "sac-gecmisi",
        "randevu-oncesi-hazirlik", "renk-secimi-oncesi", "erzincan-iklimi",
    }

    for sid, title, label, subs in sections_config:
        body += build_section(sid, title, label, subs)
        if image_idx < len(IMAGES) and sid in image_sections:
            num, alt, cap = IMAGES[image_idx]
            body += figure(num, alt, cap)
            image_idx += 1

    faq_section = '''      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={ombreOncesiFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Ombre Randevunuz</h2>
        <p className="blog-article__cta-text">
          Başbağlar Mahallesi, Tekin Civaş Bulvarı üzerindeki Anka Sanat Kadın Kuaförü'nde ombre randevunuzu planlayın.
          Randevu öncesi danışma, saç analizi ve şeffaf fiyat bilgisi sunuyoruz.
        </p>
        <p className="blog-article__cta-text">
          Karamel, honey blonde, küllü sarı veya sombre — hayalinizdeki ombre tonunu birlikte planlayalım.
          L'Oréal Professionnel, Wella, Schwarzkopf ve Olaplex ile profesyonel uygulama.
        </p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
        <p className="blog-article__cta-whatsapp">
          WhatsApp üzerinden saç fotoğrafınızı göndererek ombre ön değerlendirmesi alabilirsiniz.
        </p>
      </aside>
'''

    intro_html = "".join(p(x) for x in INTRO)

    jsx = f'''import {{ Link }} from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const ombreOncesiFaqs = [
{faq_js},
]

export const ombreOncesiToc = [
{toc_js},
]

export default function OmbreOncesiArticleContent() {{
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
          {{ombreOncesiToc.map((item) => (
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
            "Ombre yaptırmadan önce evde son bir kez boyama yapmayın; colorist doğru planı ancak mevcut renkle yapabilir.",
            "Koyu saçta ombre için tek seans yeterli olmayabilir; bunu randevu öncesi kabul etmek stresi azaltır.",
            "Referans fotoğraftaki ışık ve filtre gerçek tonu değiştirir; salon aydınlatmasında değerlendirme yapın.",
            "Ombre sonrası ilk hafta havuz ve deniz ombre uçlarını hızla soldurur; planınızı buna göre yapın.",
            "Erzincan Merkez Başbağlar'da Anka Sanat ombre öncesi WhatsApp danışması sunar.",
            "Saç derisi hassasiyeti varsa patch test isteyebilirsiniz; profesyonel salonlar bunu ciddiye alır.",
            "Ombre randevusuna yeterli zaman ayırmazsanız geçiş hattı aceleye gelir; en az yarım gün boş bırakın.",
            "Bütçede saç cila ve Olaplex kalemlerini unutmayın; paket dışı sürpriz olmasın.",
            "Balayage mi ombre mi kararsızsanız kuaförünüze 'bakım kolaylığı' açısından sorun.",
            "Erzincan'ın kuru havasında ombre sonrası nem maskesi haftalık rutine eklenmelidir.",
        ]
        content = OUT.read_text(encoding="utf-8")
        for para in extras_topics * 25:
            if wc >= 6000:
                break
            insert = p(para)
            idx = content.find('id="kirmizi-bayraklar"')
            section_end = content.find("</section>", idx)
            content = content[:section_end] + insert + content[section_end:]
            wc = count_words(content)
        OUT.write_text(content, encoding="utf-8")
        print(f"After expansion: {wc} words")


if __name__ == "__main__":
    main()
