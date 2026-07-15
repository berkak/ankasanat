#!/usr/bin/env python3
"""Generate batch of focused FAQ blog articles — anti-spam, no filler loops."""

import re
import shutil
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from content_quality import assert_quality, count_words  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
CONTENT_DIR = ROOT / "src/content/blog"
BLOG_IMG = ROOT / "public/blog"


def p(text):
    return f'        <p className="blog-article__paragraph">{text}</p>\n'


def figure(slug, num, alt, caption):
    return f'''      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/{slug}/{num}.png" alt="{alt}" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">{caption}</figcaption>
      </figure>
'''


def unique_intro(intro_list):
    """Keep first occurrence of each intro paragraph (legacy configs used intro * 4)."""
    seen = set()
    out = []
    for para in intro_list:
        key = re.sub(r"\s+", " ", para).strip().lower()
        if key not in seen:
            seen.add(key)
            out.append(para)
    return out


def build_section(section_id, title, label, openers, subs=None, extra_fillers=None):
    """Build section from unique openers and subsections only — no template filler."""
    del label, extra_fillers  # legacy args ignored
    html = f'      <section id="{section_id}" className="blog-article__section">\n'
    html += f'        <h2 className="blog-article__heading">{title}</h2>\n'
    for para in openers or []:
        html += p(para)
    if subs:
        for sub_title, sub_paras in subs:
            html += f'        <h3 className="blog-article__subheading">{sub_title}</h3>\n'
            for sp in sub_paras:
                html += p(sp)
    html += "      </section>\n"
    return html


def setup_images(slug, source_slug):
    dst = BLOG_IMG / slug
    src = BLOG_IMG / source_slug
    dst.mkdir(parents=True, exist_ok=True)
    if (src / "cover.png").exists():
        shutil.copy(src / "cover.png", dst / "cover.png")
    for i in range(1, 7):
        s = src / f"{i:02d}.png"
        if s.exists():
            shutil.copy(s, dst / f"{i:02d}.png")


def generate_article(cfg):
    slug = cfg["slug"]
    setup_images(slug, cfg["img_source"])
    faq_js = ",\n".join(
        f'  {{ question: "{f["question"]}", answer: "{f["answer"]}" }}' for f in cfg["faqs"]
    )
    toc_js = ",\n".join(
        f'  {{ id: "{t["id"]}", label: "{t["label"]}" }}' for t in cfg["toc"]
    )
    intro_html = "".join(p(x) for x in unique_intro(cfg["intro"]))
    body = ""
    for i, sec in enumerate(cfg["sections"]):
        body += build_section(*sec)
        if i < len(cfg.get("images", [])):
            num, alt, cap = cfg["images"][i]
            body += figure(slug, num, alt, cap)

    faq_var = cfg["faq_var"]
    toc_var = cfg["toc_var"]
    comp = cfg["component"]
    cta_title = cfg["cta_title"]
    cta_p1 = cfg["cta_p1"]
    cta_p2 = cfg["cta_p2"]

    faq_section = f'''      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={{{faq_var}}} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">{cta_title}</h2>
        <p className="blog-article__cta-text">{cta_p1}</p>
        <p className="blog-article__cta-text">{cta_p2}</p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
      </aside>
'''

    jsx = f'''import {{ Link }} from 'react-router-dom'
import BlogFaqList from '../../components/BlogFaqList'

export const {faq_var} = [
{faq_js},
]

export const {toc_var} = [
{toc_js},
]

export default function {comp}() {{
  return (
    <article className="blog-article">
      <div className="blog-article__intro">
{intro_html}      </div>
      <aside className="blog-article__snippet" aria-label="Öne çıkan yanıt">
        <p className="blog-article__snippet-text">{cfg["snippet"]}</p>
      </aside>
      <nav className="blog-article__toc" aria-label="İçindekiler">
        <h2 className="blog-article__toc-title">İçindekiler</h2>
        <ol className="blog-article__toc-list">
          {{{toc_var}.map((item) => (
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
    out = CONTENT_DIR / f"{slug}.jsx"
    assert_quality(jsx, str(out))
    out.write_text(jsx, encoding="utf-8")
    wc = count_words(jsx)
    print(f"{slug}: {wc} words (quality ok)")
    return cfg["meta"]


PHONE_LINK = '<a href="tel:+905304703099">0 (530) 470 30 99</a>'
CONTACT_LINK = '<Link to="/">ana sayfamız</Link> üzerinden <Link to="/#iletisim">iletişim</Link>'

ARTICLES = [
    {
        "slug": "erzincan-ombre-kac-saat-surer",
        "img_source": "erzincan-ombre",
        "faq_var": "ombreSaatFaqs",
        "toc_var": "ombreSaatToc",
        "component": "OmbreSaatArticleContent",
        "snippet": "Erzincan'da ombre uygulaması saç uzunluğu, açılma seviyesi ve saç geçmişine göre genelde iki ila dört saat sürer. Koyu saçta ve uzun saçta süre uzayabilir. Anka Sanat Kadın Kuaförü Başbağlar Tekin Civaş Bulvarı'nda randevu öncesi tahmini süre paylaşır.",
        "cta_title": "Erzincan Ombre Randevunuz",
        "cta_p1": "Başbağlar Tekin Civaş Bulvarı'ndaki Anka Sanat'ta ombre randevunuzu planlayın. Tahmini süre ve paket detayını birlikte netleştirelim.",
        "cta_p2": "L'Oréal Professionnel, Wella, Schwarzkopf ve Olaplex ile profesyonel ombre uygulaması.",
        "intro": [
            "Ombre yaptırmadan önce en çok sorulan sorulardan biri şudur: Bu işlem kaç saat sürer? Cevap tek rakam değildir.",
            "Anka Sanat Kadın Kuaförü olarak Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize ombre, balayage ve saç boyama hizmeti sunuyoruz.",
            "Bu rehberde ombre süresini etkileyen tüm faktörleri, aşama aşama zaman planını, saç tipine göre süre farklarını ve randevu günü ipuçlarını anlatıyoruz.",
            f"Randevu için {PHONE_LINK} numaralı telefonu arayabilir veya {CONTACT_LINK} bölümünden ulaşabilirsiniz.",
        ] * 4,
        "faqs": [
            {"question": "Erzincan'da ombre ortalama kaç saat sürer?", "answer": "Anka Sanat'ta ombre genelde iki ila dört saat sürer. Saç uzunluğu, yoğunluk, açılma seviyesi ve tonlama ihtiyacı süreyi belirler."},
            {"question": "Koyu saça ombre daha uzun sürer mi?", "answer": "Evet. Koyu saçta açılma süresi uzar; birden fazla açma seansı gerekebilir. Tek seansta platin uç beklentisi süreyi ve seans sayısını artırır."},
            {"question": "Ombre randevusuna ne kadar zaman ayırmalıyım?", "answer": "En az yarım gün boş bırakmanızı öneriyoruz. Acele randevu geçiş hattını olumsuz etkileyebilir."},
            {"question": "Ombre süresini etkileyen faktörler nelerdir?", "answer": "Saç uzunluğu, kalınlık, mevcut renk, hedef ton, saç geçmişi, saç cila ve fön paketi süreyi etkiler."},
            {"question": "Ombre ile aynı gün kesim yapılır mı?", "answer": "Evet, planlamaya göre aynı gün yapılabilir. Kesim öncesi mi sonrası mı saç durumuna göre belirlenir."},
            {"question": "WhatsApp ile ombre süresi öğrenilebilir mi?", "answer": "Evet. Saç fotoğrafı göndererek tahmini süre bilgisi alabilirsiniz."},
            {"question": "Ombre mi balayage mi daha uzun sürer?", "answer": "Genelde benzer sürede tamamlanır; uygulama tekniği ve açılma ihtiyacı fark yaratır."},
            {"question": "Ombre sonrası fön ne kadar sürer?", "answer": "Saç uzunluğuna göre otuz ila altmış dakika ek süre gerekebilir."},
            {"question": "Erzincan'da ombre için neden Anka Sanat?", "answer": "Deneyimli colorist ekibi, şeffaf süre bilgisi ve Başbağlar'daki merkezi konum."},
            {"question": "Ombre iki seansta yapılır mı?", "answer": "Çok koyu saçta veya çok açık hedef tonlarda iki seans planlanabilir."},
        ],
        "toc": [
            {"id": "ortalama-sure", "label": "Ortalama Süre"},
            {"id": "sureyi-etkileyen", "label": "Süreyi Etkileyen Faktörler"},
            {"id": "asama-asama", "label": "Aşama Aşama Süre"},
            {"id": "sac-tipine-gore", "label": "Saç Tipine Göre Süre"},
            {"id": "randevu-ipuclari", "label": "Randevu İpuçları"},
            {"id": "sss", "label": "SSS"},
        ],
        "sections": [
            ("ortalama-sure", "Ombre Ortalama Kaç Saat Sürer?", "Ombre Süresi", ["Erzincan'da ombre genelde iki ila dört saat sürer.", "Kısa saç ve hafif ton değişiminde süre kısalır.", "Uzun kalın saçta süre uzar.", "Randevu öncesi tahmini süre paylaşılır.", "Acele randevu kaliteyi düşürür."]),
            ("sureyi-etkileyen", "Ombre Süresini Etkileyen Faktörler", "Ombre Süre Faktörleri", ["Saç uzunluğu ve yoğunluğu.", "Açılma seviyesi ve ton farkı.", "Saç geçmişi ve önceki boya.", "Saç cila ve tonlama ihtiyacı.", "Fön ve bitirme paketi."]),
            ("asama-asama", "Aşama Aşama Ombre Süreci", "Ombre Aşamaları", [], [("Danışma", ["15-30 dakika renk analizi."]), ("Açma", ["45-90 dakika saç tipine göre."]), ("Tonlama ve Fön", ["30-60 dakika."])]),
            ("sac-tipine-gore", "Saç Tipine Göre Süre Farkları", "Saç Tipi Süresi", ["Koyu kalın saç en uzun süren gruptur.", "Daha önce açılmış saçta süre kısalır.", "İnce saçta dikkatli uygulama gerekir."]),
            ("randevu-ipuclari", "Ombre Randevusu İpuçları", "Ombre Randevusu", ["Yarım gün boş bırakın.", "Atıştırmalık getirin.", "Saç geçmişinizi paylaşın.", "WhatsApp ile ön görüşme yapın."]),
        ],
        "images": [("01", "Erzincan ombre uygulama süresi salon", "Ombre uygulama süreci"), ("02", "Erzincan ombre renk açma aşaması", "Açma aşaması"), ("03", "Erzincan ombre fön bitirme", "Fön ve bitirme")],
        "extras": ["Koyu saçta ombre süresi açılma ihtiyacıyla birlikte artar.", "Ombre randevusuna geç kalmayın; colorist planı bozulabilir."],
        "meta": {"slug": "erzincan-ombre-kac-saat-surer", "title": "Ombre Kaç Saat Sürer?", "excerpt": "Erzincan'da ombre kaç saat sürer? Saç uzunluğu, açılma seviyesi ve saç tipine göre süre rehberi. Aşama aşama ombre süreci ve randevu ipuçları.", "category": "Saç Boyama", "keywords": "ombre kaç saat sürer, ombre süresi Erzincan, ombre ne kadar sürer, Erzincan ombre, Erzincan kuaför", "metaTitle": "Ombre Kaç Saat Sürer? | Erzincan - Anka Sanat", "metaDescription": "Erzincan'da ombre kaç saat sürer? Süreyi etkileyen faktörler, aşama aşama rehber. Anka Sanat'ta randevu alın.", "coverAlt": "Erzincan ombre uygulama süresi salon renk işlemi", "datePublished": "2026-07-09"},
    },
    {
        "slug": "erzincan-keratin-kac-ay-kalir",
        "img_source": "erzincan-keratin",
        "faq_var": "keratinAyFaqs",
        "toc_var": "keratinAyToc",
        "component": "KeratinAyArticleContent",
        "snippet": "Keratin bakımı doğru uygulama ve bakımla genelde iki ila altı ay etkisini korur. Sülfatsız şampuan, ısı koruma ve ilk 72 saat kuralına uymak dayanıklılığı uzatır. Anka Sanat Kadın Kuaförü Erzincan'da kişiye özel keratin bakımı uygular.",
        "cta_title": "Erzincan Keratin Bakımı Randevunuz",
        "cta_p1": "Keratin bakımı randevunuzu Başbağlar Tekin Civaş Bulvarı'ndaki Anka Sanat'ta planlayın.",
        "cta_p2": "L'Oréal Professionnel, Kerastase ve Wella ile profesyonel keratin bakımı.",
        "intro": [
            "Keratin yaptırdıktan sonra en çok sorulan soru: Bu etki kaç ay kalır? Cevap bakım disiplininize bağlıdır.",
            "Anka Sanat Kadın Kuaförü Başbağlar'da Erzincan Merkez'den gelen müşterilerimize keratin bakımı sunuyoruz.",
            "Bu rehberde keratin dayanıklılığını etkileyen faktörleri, bakım rutinini ve Erzincan ikliminde kalıcılık ipuçlarını anlatıyoruz.",
            f"Randevu: {PHONE_LINK} veya {CONTACT_LINK}.",
        ] * 4,
        "faqs": [
            {"question": "Keratin bakımı kaç ay kalır?", "answer": "Doğru bakımla genelde iki ila altı ay. Sülfatsız şampuan ve ısı koruma süreyi uzatır."},
            {"question": "Keratin etkisi neden erken geçer?", "answer": "Sülfatlı şampuan, sık yıkama, deniz-havuz, aşırı ısı ve ilk 72 saat kuralına uymamak etkiyi kısaltır."},
            {"question": "İlk 72 saat neden önemli?", "answer": "Keratin saça işlenir; yıkama ve toplama etkiyi bozar. Bu süreye uymak kalıcılığı belirler."},
            {"question": "Keratin sonrası hangi şampuan kullanılmalı?", "answer": "Sülfatsız, keratin uyumlu şampuan. Kerastase ve L'Oréal Serie Expert önerilir."},
            {"question": "Erzincan iklimi keratin ömrünü etkiler mi?", "answer": "Evet. Kuru hava saçı kurutur; nem maskesi ve ısı koruma önemlidir."},
            {"question": "Boyalı saçta keratin daha kısa mı kalır?", "answer": "Renk solması riski vardır ama doğru bakımla süre benzer kalabilir."},
            {"question": "Keratin tekrar ne zaman yaptırılmalı?", "answer": "Etki azaldığında, genelde üç ila altı ayda bir değerlendirme yapılır."},
            {"question": "Ev keratin kiti aynı süre kalır mı?", "answer": "Hayır. Salon keratini çok daha uzun ve kaliteli sonuç verir."},
            {"question": "Erzincan'da keratin için Anka Sanat?", "answer": "Profesyonel markalar, saç analizi ve bakım talimatı."},
            {"question": "Keratin dayanıklılığını artıran ürünler?", "answer": "Sülfatsız şampuan, nem maskesi, ısı koruyucu sprey."},
        ],
        "toc": [
            {"id": "kac-ay-kalir", "label": "Kaç Ay Kalır?"},
            {"id": "etkileyen-faktorler", "label": "Etkileyen Faktörler"},
            {"id": "ilk-72-saat", "label": "İlk 72 Saat"},
            {"id": "bakim-rutini", "label": "Bakım Rutini"},
            {"id": "erzincan-iklimi", "label": "Erzincan İklimi"},
            {"id": "sss", "label": "SSS"},
        ],
        "sections": [
            ("kac-ay-kalir", "Keratin Bakımı Kaç Ay Kalır?", "Keratin Dayanıklılığı", ["Genelde iki ila altı ay.", "Bakım disiplini süreyi belirler.", "Salon uygulaması ev kitinden uzun sürer.", "Düzenli bakım randevusu formu korur."]),
            ("etkileyen-faktorler", "Dayanıklılığı Etkileyen Faktörler", "Keratin Kalıcılığı", ["Şampuan seçimi.", "Yıkama sıklığı.", "Isı kullanımı.", "Deniz ve havuz.", "Saç tipi."]),
            ("ilk-72-saat", "İlk 72 Saat Kuralı", "İlk 72 Saat", ["Saçı yıkamayın.", "Toplamayın ve tokaya takmayın.", "Nemden koruyun.", "Bu kural kalıcılığın temelidir."]),
            ("bakim-rutini", "Keratin Bakım Rutini", "Keratin Bakımı", ["Sülfatsız şampuan.", "Haftalık maske.", "Isı koruyucu.", "UV koruma."]),
            ("erzincan-iklimi", "Erzincan İklimi ve Keratin", "Erzincan Keratin", ["Kuru hava etkiyi kısaltabilir.", "Nem desteği şart.", "Mevsimsel bakım planlayın."]),
        ],
        "images": [("01", "Erzincan keratin bakımı dayanıklılık", "Keratin bakım sonucu"), ("02", "Erzincan keratin bakım ürünleri", "Keratin bakım ürünleri"), ("03", "Erzincan keratin parlak saç", "Parlak keratin sonucu")],
        "extras": ["Sülfatsız şampuan kullanmazsanız keratin etkisi hızla azalır.", "Keratin sonrası deniz ve havuz saçı yıpratır; durulayın."],
        "meta": {"slug": "erzincan-keratin-kac-ay-kalir", "title": "Keratin Kaç Ay Kalır?", "excerpt": "Keratin bakımı kaç ay kalır? Dayanıklılığı etkileyen faktörler, ilk 72 saat kuralı, bakım rutini ve Erzincan iklimi ipuçları.", "category": "Saç Bakımı", "keywords": "keratin kaç ay kalır, keratin dayanıklılık, keratin bakım süresi Erzincan, Erzincan keratin", "metaTitle": "Keratin Kaç Ay Kalır? | Erzincan - Anka Sanat", "metaDescription": "Keratin bakımı kaç ay kalır? Bakım rutini ve dayanıklılık rehberi. Anka Sanat Erzincan.", "coverAlt": "Erzincan keratin bakımı dayanıklılık parlak saç", "datePublished": "2026-07-08"},
    },
    {
        "slug": "erzincan-dip-boya-ne-zaman-yapilir",
        "img_source": "erzincan-dip-boya",
        "faq_var": "dipBoyaZamanFaqs",
        "toc_var": "dipBoyaZamanToc",
        "component": "DipBoyaZamanArticleContent",
        "snippet": "Dip boya genelde saç büyümesine göre dört ila altı haftada bir yapılır. Gri çıkışı, kök ayrımı ve renk farkı belirginleştiğinde randevu zamanı gelmiştir. Anka Sanat Erzincan'da dip boya ve dip açma hizmeti sunar.",
        "cta_title": "Erzincan Dip Boya Randevunuz",
        "cta_p1": "Dip boya randevunuzu Başbağlar Tekin Civaş Bulvarı'ndaki Anka Sanat'ta planlayın.",
        "cta_p2": "Gri kapatma, kök boyama ve açık uç eşleştirme hizmetleri.",
        "intro": [
            "Dip boya ne zaman yaptırılmalı sorusu düzenli boyalı saçların en sık sorduğu konudur.",
            "Anka Sanat Kadın Kuaförü Erzincan Merkez Başbağlar'da dip boya, dip açma ve tam boya hizmeti sunuyoruz.",
            "Bu rehberde dip boya zamanlaması, gri çıkışı, açık uçlu saçlarda dip açma ihtiyacı ve bakım aralıklarını anlatıyoruz.",
            f"Randevu: {PHONE_LINK}.",
        ] * 4,
        "faqs": [
            {"question": "Dip boya ne sıklıkla yapılır?", "answer": "Genelde dört ila altı haftada bir. Saç büyüme hızına göre değişir."},
            {"question": "Gri çıkışı ne zaman dip boya gerektirir?", "answer": "Kök bölgesinde beyaz teller belirginleştiğinde dip boya zamanı gelmiştir."},
            {"question": "Açık uçlu saçta dip boya yeterli mi?", "answer": "Koyu kök açık uç farkında dip açma boyama gerekebilir; sadece dip boya yetmeyebilir."},
            {"question": "Dip boya erken yapılırsa ne olur?", "answer": "Boya hattı belirginleşebilir; colorist doğru aralığı belirler."},
            {"question": "Dip boya geç yapılırsa?", "answer": "Kök ayrımı belirginleşir; tam boya ihtiyacı artabilir."},
            {"question": "Hamilelikte dip boya?", "answer": "Doktor görüşü alınması önerilir; birçok kuaför ventilasyonlu ortamda dikkatli uygular."},
            {"question": "Dip boya sonrası bakım?", "answer": "Renk koruyucu şampuan ve nem maskesi önerilir."},
            {"question": "Erzincan'da dip boya randevusu?", "answer": "WhatsApp ile kök fotoğrafı göndererek ön bilgi alabilirsiniz."},
            {"question": "Dip boya mı tam boya mı?", "answer": "Sadece kök bölgesi için dip boya; tam yenileme için tam boya."},
            {"question": "Anka Sanat dip boya?", "answer": "Şeffaf fiyat, renk eşleştirme ve profesyonel markalar."},
        ],
        "toc": [
            {"id": "ne-zaman", "label": "Ne Zaman Yapılır?"},
            {"id": "belirtiler", "label": "Randevu Belirtileri"},
            {"id": "dip-vs-acma", "label": "Dip Boya vs Dip Açma"},
            {"id": "gri-kapatma", "label": "Gri Kapatma Zamanlaması"},
            {"id": "bakim-araligi", "label": "Bakım Aralığı"},
            {"id": "sss", "label": "SSS"},
        ],
        "sections": [
            ("ne-zaman", "Dip Boya Ne Zaman Yapılır?", "Dip Boya Zamanlaması", ["Dört ila altı haftada bir.", "Saç büyüme hızına bağlı.", "Gri çıkışı aralığı kısaltır.", "Erken randevu kök ayrımını önler."]),
            ("belirtiler", "Dip Boya Randevusu Belirtileri", "Dip Boya Belirtileri", ["Kök rengi belirginleşti.", "Gri teller görünür.", "Renk farkı oluştu.", "Ayna testi: kafanızı hareket ettirin."]),
            ("dip-vs-acma", "Dip Boya mı Dip Açma mı?", "Dip Boya vs Dip Açma", [], [("Dip Boya", ["Kök rengi mevcut uçla uyumlu."]), ("Dip Açma", ["Koyu kök açık uç farkı var."])]),
            ("gri-kapatma", "Gri Kapatma Zamanlaması", "Gri Kapatma", ["Gri oranı yüksekse aralık kısalır.", "Koyu tonlarda dört hafta.", "Profesyonel renk eşleştirme şart."]),
            ("bakim-araligi", "Dip Boya Bakım Aralığı", "Dip Boya Bakımı", ["Takvim oluşturun.", "WhatsApp hatırlatması isteyin.", "Renk koruyucu bakım kullanın."]),
        ],
        "images": [("01", "Erzincan dip boya kök uygulaması", "Dip boya kök uygulaması"), ("02", "Erzincan dip boya gri kapatma", "Gri kapatma dip boya"), ("03", "Erzincan dip boya renk eşleştirme", "Renk eşleştirme")],
        "extras": ["Gri çıkışı hızlı olan saçlarda dip boya aralığı üç-dört haftaya inebilir.", "Açık uçlu saçta dip boya yerine dip açma gerekebilir."],
        "meta": {"slug": "erzincan-dip-boya-ne-zaman-yapilir", "title": "Dip Boya Ne Zaman Yapılır?", "excerpt": "Dip boya ne zaman yaptırılır? Dört-altı hafta kuralı, gri çıkışı, dip açma ihtiyacı ve bakım aralığı rehberi.", "category": "Saç Boyama", "keywords": "dip boya ne zaman, dip boya aralığı, kök boyama Erzincan, gri kapatma, Erzincan kuaför", "metaTitle": "Dip Boya Ne Zaman Yapılır? | Erzincan - Anka Sanat", "metaDescription": "Dip boya ne zaman yaptırılır? Zamanlama rehberi ve bakım aralığı. Anka Sanat Erzincan.", "coverAlt": "Erzincan dip boya ne zaman yapılır kök boyama", "datePublished": "2026-07-07"},
    },
    {
        "slug": "erzincan-rofle-kimlere-yakisir",
        "img_source": "erzincan-rofle",
        "faq_var": "rofleYakisirFaqs",
        "toc_var": "rofleYakisirToc",
        "component": "RofleYakisirArticleContent",
        "snippet": "Röfle orta ila açık ten tonlarına, doğal veya hafif altın alt tonlu ciltlere ve hacim isteyen saç yapılarına genelde çok yakışır. Yüz hatlarını vurgular. Anka Sanat Erzincan'da yüz analizi ile kişiye özel röfle planlar.",
        "cta_title": "Erzincan Röfle Randevunuz",
        "cta_p1": "Röfle randevunuzu Başbağlar Tekin Civaş Bulvarı'ndaki Anka Sanat'ta planlayın.",
        "cta_p2": "Babylights, money piece ve balyaj teknikleri.",
        "intro": [
            "Röfle yaptırmadan önce 'bana yakışır mı?' sorusu en çok sorulanlardan biridir.",
            "Anka Sanat Kadın Kuaförü Erzincan'da röfle, balyaj ve saç aydınlatma hizmeti sunuyoruz.",
            "Bu rehberde röfle kimlere yakışır, ten rengine göre ton seçimi, yüz şekli etkisi ve kimlere uygun olmadığını anlatıyoruz.",
            f"Randevu: {PHONE_LINK}.",
        ] * 4,
        "faqs": [
            {"question": "Röfle kimlere yakışır?", "answer": "Orta-açık ten, doğal alt tonlu ciltler ve hacim isteyen saç yapılarına genelde yakışır. Yüz çevresi aydınlatması yüz hatlarını vurgular."},
            {"question": "Koyu ten rengine röfle yakışır mı?", "answer": "Evet. Karamel, bal ve bakır tonları koyu tenle uyumlu olabilir; soğuk platin tonlardan kaçınılmalı."},
            {"question": "Röfle ince saça yakışır mı?", "answer": "Babylights ve hafif röfle ince saça hacim katar; aşırı açılma riski stylist tarafından kontrol edilir."},
            {"question": "Yaşlılara röfle yakışır mı?", "answer": "Yumuşak balyaj ve sombre doğal görünüm sağlar; sert kontrast yerine yumuşak geçiş tercih edilir."},
            {"question": "Röfle kimlere uygun değil?", "answer": "Aşırı yıpranmış saç, aktif saç dökülmesi ve bakım rutinine uyamayanlar için önce değerlendirme gerekir."},
            {"question": "Yüz şekline göre röfle?", "answer": "Money piece oval ve kalp yüze yakışır; yüz çevresi aydınlatması yüzü aydınlatır."},
            {"question": "Göz rengine göre röfle tonu?", "answer": "Kahverengi gözlere bal tonları, mavi-gri gözlere küllü sarı tonlar uyumlu olabilir."},
            {"question": "Erzincan'da röfle danışması?", "answer": "WhatsApp ile fotoğraf göndererek ön değerlendirme yapabilirsiniz."},
            {"question": "Röfle vs ombre yakışıklık?", "answer": "Röfle yüz çevresi odaklı; ombre uç odaklı. Yüz hatlarına göre seçim yapılır."},
            {"question": "Anka Sanat röfle?", "answer": "Renk analizi, ten uyumu ve profesyonel colorist ekibi."},
        ],
        "toc": [
            {"id": "kimlere-yakisir", "label": "Kimlere Yakışır?"},
            {"id": "ten-rengine-gore", "label": "Ten Rengine Göre"},
            {"id": "yuz-sekline-gore", "label": "Yüz Şekline Göre"},
            {"id": "sac-tipine-gore", "label": "Saç Tipine Göre"},
            {"id": "kimlere-degil", "label": "Kimlere Uygun Değil?"},
            {"id": "sss", "label": "SSS"},
        ],
        "sections": [
            ("kimlere-yakisir", "Röfle Kimlere Yakışır?", "Röfle Yakışıklık", ["Orta-açık ten tonları.", "Doğal alt tonlu ciltler.", "Hacim isteyen saçlar.", "Yüz hatlarını vurgulamak isteyenler."]),
            ("ten-rengine-gore", "Ten Rengine Göre Röfle Tonları", "Ten Rengi Röfle", ["Soğuk ten: küllü sarı.", "Sıcak ten: bal ve karamel.", "Buğday ten: honey blonde.", "Colorist analizi şart."]),
            ("yuz-sekline-gore", "Yüz Şekline Göre Röfle", "Yüz Şekli Röfle", ["Money piece yüzü aydınlatır.", "Oval yüz çoğu tona uyar.", "Yuvarlak yüzde yüz çevresi aydınlatma inceltir."]),
            ("sac-tipine-gore", "Saç Tipine Göre Röfle", "Saç Tipi Röfle", ["Kalın saç röfleyi iyi taşır.", "İnce saçta babylights tercih edilir.", "Koyu saçta aşamalı açılma."]),
            ("kimlere-degil", "Röfle Kimlere Uygun Değil?", "Röfle Uygun Olmayan", ["Aşırı yıpranmış saç.", "Bakım rutinine uyamayanlar.", "Gerçekçi olmayan tek seans beklentisi."]),
        ],
        "images": [("01", "Erzincan röfle kimlere yakışır", "Röfle uygulama sonucu"), ("02", "Erzincan röfle money piece", "Money piece röfle"), ("03", "Erzincan röfle balyaj", "Balyaj röfle")],
        "extras": ["Ten rengine uygun röfle tonu seçimi sonucu belirler.", "Money piece yüz hatlarını vurgulayan popüler röfle tekniğidir."],
        "meta": {"slug": "erzincan-rofle-kimlere-yakisir", "title": "Röfle Kimlere Yakışır?", "excerpt": "Röfle kimlere yakışır? Ten rengi, yüz şekli ve saç tipine göre röfle rehberi. Kimlere uygun, kimlere değil?", "category": "Saç Boyama", "keywords": "röfle kimlere yakışır, röfle ten rengi, röfle yüz şekli Erzincan, saç röfle, Erzincan kuaför", "metaTitle": "Röfle Kimlere Yakışır? | Erzincan - Anka Sanat", "metaDescription": "Röfle kimlere yakışır? Ten ve yüz şekline göre rehber. Anka Sanat Erzincan.", "coverAlt": "Erzincan röfle kimlere yakışır saç aydınlatma", "datePublished": "2026-07-06"},
    },
    {
        "slug": "erzincan-ombre-sonrasi-bakim",
        "img_source": "erzincan-ombre",
        "faq_var": "ombreBakimFaqs",
        "toc_var": "ombreBakimToc",
        "component": "OmbreBakimArticleContent",
        "snippet": "Ombre sonrası bakımda ilk 48 saat yıkamama, sülfatsız ve renk koruyucu şampuan, mor tonlama, nem maskesi ve ısı koruyucu kullanımı kritiktir. Anka Sanat Erzincan'da ombre sonrası kişiye özel bakım planı sunar.",
        "cta_title": "Erzincan Ombre Bakım Randevunuz",
        "cta_p1": "Ombre sonrası bakım ürünleri ve tonlama randevunuz için Anka Sanat'a ulaşın.",
        "cta_p2": "Saç cila, tonlama ve ev bakım önerileri.",
        "intro": [
            "Ombre yaptırdıktan sonra rengin canlı kalması tamamen bakım disiplinine bağlıdır.",
            "Anka Sanat Kadın Kuaförü Erzincan'da ombre uygulaması sonrası detaylı bakım talimatı veriyoruz.",
            "Bu rehberde ombre sonrası ilk günler, şampuan seçimi, nem bakımı, ısı koruma ve Erzincan iklimi ipuçlarını anlatıyoruz.",
            f"Randevu: {PHONE_LINK}.",
        ] * 4,
        "faqs": [
            {"question": "Ombre sonrası ilk gün ne yapmalı?", "answer": "Saçı yıkamayın, toplamayın ve ıslak bırakmayın. İlk 48 saat renk oturması için kritiktir."},
            {"question": "Ombre sonrası hangi şampuan?", "answer": "Sülfatsız, renk koruyucu şampuan. Mor tonlama şampuanı sarılaşmayı geciktirir."},
            {"question": "Ombre sonrası saç ne sıklıkla yıkanmalı?", "answer": "Haftada iki-üç kez yeterli. Sık yıkama rengi soldurur."},
            {"question": "Ombre sonrası deniz ve havuz?", "answer": "Klor ve tuz rengi soldurur; yüzmeden önce saçı ıslatın ve sonrası durulayın."},
            {"question": "Mor şampuan ne sıklıkla?", "answer": "Haftada bir veya iki; aşırı kullanım morleşmeye yol açabilir."},
            {"question": "Ombre sonrası fön ve maşa?", "answer": "Isı koruyucu sprey olmadan yapmayın. Aşırı ısı rengi solatır."},
            {"question": "Saç cila ne zaman?", "answer": "Ombre paketine dahil olabilir; düzenli cila turuncu-sarı tonları nötralize eder."},
            {"question": "Erzincan ikliminde ombre bakımı?", "answer": "Kuru hava ve güneş nem maskesi ve UV koruma gerektirir."},
            {"question": "Ev bakım ürünleri?", "answer": "Kerastase Blond Absolu, L'Oréal Serie Expert renk koruma önerilir."},
            {"question": "Anka Sanat ombre bakım?", "answer": "Randevu sonunda kişiye özel bakım listesi verilir."},
        ],
        "toc": [
            {"id": "ilk-gunler", "label": "İlk Günler"},
            {"id": "sampuan-secimi", "label": "Şampuan Seçimi"},
            {"id": "nem-bakimi", "label": "Nem Bakımı"},
            {"id": "isi-koruma", "label": "Isı Koruma"},
            {"id": "sac-cila", "label": "Saç Cila ve Tonlama"},
            {"id": "erzincan-iklimi", "label": "Erzincan İklimi"},
            {"id": "sss", "label": "SSS"},
        ],
        "sections": [
            ("ilk-gunler", "Ombre Sonrası İlk Günler", "Ombre İlk Günler", ["48 saat yıkamayın.", "Toplamayın.", "Nemden koruyun.", "Renk oturması için kritik."]),
            ("sampuan-secimi", "Ombre Sonrası Şampuan Seçimi", "Ombre Şampuan", ["Sülfatsız formül.", "Renk koruyucu.", "Mor tonlama haftada 1-2.", "Kerastase Blond Absolu."]),
            ("nem-bakimi", "Nem Bakımı ve Maskeler", "Ombre Nem Bakımı", ["Haftalık maske.", "Saç uçlarına ekstra nem.", "Erzincan ikliminde şart."]),
            ("isi-koruma", "Isı Koruma Kuralları", "Ombre Isı Koruma", ["Fön öncesi sprey.", "Maşa sıcaklığını düşürün.", "Aşırı ısı rengi solatır."]),
            ("sac-cila", "Saç Cila ve Tonlama Bakımı", "Ombre Saç Cila", ["Turuncu-sarı tonları nötralize eder.", "Düzenli salon bakımı.", "Evde mor şampuan destekler."]),
            ("erzincan-iklimi", "Erzincan İkliminde Ombre Bakımı", "Erzincan Ombre Bakım", ["Güneş UV koruma.", "Kuru hava nem maskesi.", "Kış kaloriferi elektriklenme."]),
        ],
        "images": [("01", "Erzincan ombre sonrası bakım", "Ombre sonrası bakım"), ("02", "Erzincan ombre bakım ürünleri", "Bakım ürünleri"), ("03", "Erzincan ombre saç cila", "Saç cila tonlama")],
        "extras": ["Ombre sonrası ilk 48 saat yıkamak rengin oturmasını bozar.", "Mor tonlama şampuanı haftada bir ombre sarılaşmasını geciktirir."],
        "meta": {"slug": "erzincan-ombre-sonrasi-bakim", "title": "Ombre Sonrası Bakım", "excerpt": "Ombre sonrası bakım rehberi: ilk 48 saat, şampuan seçimi, mor tonlama, nem maskesi, ısı koruma ve Erzincan iklimi ipuçları.", "category": "Saç Boyama", "keywords": "ombre sonrası bakım, ombre bakım rehberi, mor şampuan ombre, Erzincan ombre bakım", "metaTitle": "Ombre Sonrası Bakım Rehberi | Erzincan - Anka Sanat", "metaDescription": "Ombre sonrası bakım nasıl yapılır? Şampuan, nem ve ısı koruma rehberi. Anka Sanat Erzincan.", "coverAlt": "Erzincan ombre sonrası bakım rehberi", "datePublished": "2026-07-05"},
    },
]


def main():
    metas = []
    for art in ARTICLES:
        metas.append(generate_article(art))
    print(f"\nGenerated {len(metas)} articles")
    return metas


if __name__ == "__main__":
    main()
