#!/usr/bin/env python3
"""Generate second batch of focused FAQ blog articles."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from gen_faq_blog_batch import generate_article, PHONE_LINK, CONTACT_LINK

def art(slug, img, faq_var, toc_var, comp, title, snippet, cta_title, cta_p1, cta_p2,
        intro_lead, label, faqs, toc, sections, images, extras, meta):
    return {
        "slug": slug, "img_source": img, "faq_var": faq_var, "toc_var": toc_var,
        "component": comp, "snippet": snippet, "cta_title": cta_title,
        "cta_p1": cta_p1, "cta_p2": cta_p2,
        "intro": [
            intro_lead,
            "Anka Sanat Kadın Kuaförü Başbağlar, Tekin Civaş Bulvarı'nda Erzincan Merkez'den gelen müşterilerimize profesyonel hizmet sunuyoruz.",
            f"Bu rehberde {title.lower()} sorusunu detaylı yanıtlıyor; pratik ipuçları ve salon deneyimimizi paylaşıyoruz.",
            f"Randevu: {PHONE_LINK} veya {CONTACT_LINK}.",
        ] * 4,
        "faqs": faqs, "toc": toc + [{"id": "sss", "label": "SSS"}],
        "sections": sections, "images": images, "extras": extras, "meta": meta,
    }

ARTICLES = [
    art(
        "erzincan-ombre-mi-sombre-mi", "erzincan-ombre", "ombreSombreFaqs", "ombreSombreToc",
        "OmbreSombreArticleContent",
        "Ombre mi Sombre mi?",
        "Ombre belirgin uç aydınlatması ve net geçiş sunar; sombre daha yumuşak, köke yakın doğal geçiş tercih eder. Ten rengi, bakım alışkanlığı ve istenen kontrast seviyesi seçimi belirler. Anka Sanat Erzincan'da randevu öncesi birlikte karar verilir.",
        "Erzincan Ombre ve Sombre Randevunuz",
        "Ombre mi sombre mi size uygun? Başbağlar Tekin Civaş Bulvarı'ndaki Anka Sanat'ta danışalım.",
        "L'Oréal, Wella ve Schwarzkopf ile ombre, sombre ve balayage uygulamaları.",
        "Ombre mi sombre mi sorusu salonumuzda en sık duyulan renk tercihlerinden biridir.",
        "Ombre vs Sombre",
        [
            {"question": "Ombre mi sombre mi daha doğal görünür?", "answer": "Sombre genelde daha doğal ve yumuşak geçiş sunar; ombre uçlarda daha belirgin kontrast yaratır."},
            {"question": "Ombre sombre bakım farkı var mı?", "answer": "Sombre köke daha yakın ton geçişi nedeniyle dip boya ihtiyacı daha erken başlayabilir; bakım rutini benzerdir."},
            {"question": "Koyu saça ombre mi sombre mi?", "answer": "Koyu saçta sombre daha kontrollü açılma sağlar; ombre daha dramatik uç aydınlatması verir."},
            {"question": "Ten rengine göre ombre sombre seçimi?", "answer": "Soğuk ten küllü tonları, sıcak ten bal ve karamel tonlarını destekler; colorist analizi şarttır."},
            {"question": "İlk kez aydınlatma yaptıracaklar için hangisi?", "answer": "Doğal geçiş isteyenler sombre; belirgin uç rengi isteyenler ombre tercih edebilir."},
            {"question": "Ombre sombre aynı gün yapılır mı?", "answer": "Evet, saç durumuna göre tek seansta planlanabilir; süre saç uzunluğuna bağlıdır."},
            {"question": "WhatsApp ile ombre sombre danışması?", "answer": "Referans fotoğraf göndererek ön değerlendirme alabilirsiniz."},
            {"question": "Erzincan'da ombre sombre fiyat farkı?", "answer": "Teknik ve açılma ihtiyacına göre değişir; randevu öncesi paket bilgisi paylaşılır."},
            {"question": "Balayage ombre sombre ilişkisi?", "answer": "Balayage el boyama tekniğidir; ombre ve sombre farklı geçiş stilleridir, birlikte uygulanabilir."},
            {"question": "Anka Sanat ombre sombre?", "answer": "Renk analizi, ten uyumu ve şeffaf danışma ile kişiye özel plan."},
        ],
        [{"id": "fark-nedir", "label": "Temel Fark"}, {"id": "kime-uygun", "label": "Kime Uygun?"}, {"id": "ten-rengi", "label": "Ten Rengine Göre"}, {"id": "bakim", "label": "Bakım Farkları"}, {"id": "secim-ipuclari", "label": "Seçim İpuçları"}],
        [
            ("fark-nedir", "Ombre ile Sombre Arasındaki Fark", "Ombre vs Sombre", ["Ombre uç odaklı belirgin geçiş.", "Sombre köke yakın yumuşak ton geçişi.", "Balayage el tekniği her ikisinde kullanılabilir.", "Kontrast seviyesi seçimi belirler."]),
            ("kime-uygun", "Ombre mi Sombre mi Kime Uygun?", "Ombre Sombre Uygunluk", ["Belirgin stil isteyenler ombre.", "Doğal görünüm isteyenler sombre.", "İlk kez aydınlatma yaptıranlar sombre düşünebilir.", "Referans fotoğraf karar sürecini hızlandırır."]),
            ("ten-rengi", "Ten Rengine Göre Seçim", "Ten Rengi Seçimi", ["Soğuk ten: küllü ve platin tonlar.", "Sıcak ten: bal, karamel, honey.", "Buğday ten: orta kontrast sombre.", "Colorist danışması kritik."]),
            ("bakim", "Bakım ve Yenileme Farkları", "Ombre Sombre Bakım", ["Her ikisinde sülfatsız şampuan şart.", "Sombre dip boya ihtiyacı daha erken olabilir.", "Mor tonlama açık uçlarda faydalı.", "Düzenli saç cila önerilir."]),
            ("secim-ipuclari", "Ombre Sombre Seçim İpuçları", "Ombre Sombre Seçim", ["Referans fotoğraf getirin.", "Bakım rutininizi paylaşın.", "Gerçekçi beklenti oluşturun.", "Randevu öncesi WhatsApp danışması yapın."]),
        ],
        [("01", "Erzincan ombre sombre karşılaştırma", "Ombre uygulama"), ("02", "Erzincan sombre yumuşak geçiş", "Sombre geçiş"), ("03", "Erzincan ombre uç aydınlatma", "Ombre uç rengi")],
        ["Ombre belirgin uç kontrastı sunarken sombre daha soft geçiş tercih eder.", "İlk kez renk yaptıran müşterilerimiz çoğu zaman sombre ile başlar."],
        {"slug": "erzincan-ombre-mi-sombre-mi", "title": "Ombre mi Sombre mi?", "excerpt": "Ombre mi sombre mi? Farklar, kime uygun, ten rengine göre seçim ve bakım ipuçları. Erzincan kuaför rehberi.", "category": "Saç Boyama", "keywords": "ombre mi sombre mi, ombre sombre fark, Erzincan ombre, Erzincan sombre, Erzincan kuaför", "metaTitle": "Ombre mi Sombre mi? | Erzincan - Anka Sanat", "metaDescription": "Ombre mi sombre mi size uygun? Farklar ve seçim rehberi. Anka Sanat Erzincan.", "coverAlt": "Erzincan ombre sombre karşılaştırma rehberi", "datePublished": "2026-07-14"},
    ),
]

def main():
    for a in ARTICLES:
        generate_article(a)
    print(f"\nGenerated {len(ARTICLES)} articles (batch 2 partial - run full script)")


if __name__ == "__main__":
    main()
