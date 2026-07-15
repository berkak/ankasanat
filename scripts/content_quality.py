#!/usr/bin/env python3
"""Shared anti-spam content quality utilities for blog generators and cleanup."""

from __future__ import annotations

import re
from dataclasses import dataclass, field

# Template filler phrases produced by legacy generators (label/topic substituted).
FILLER_PHRASES = [
    r"en sık duyduğumuz soru salonumuzda",
    r"en sık duyduğumuz cümle şudur",
    r"planlarken saç tipinizi, geçmişinizi, hedefinizi",
    r"planlarken saç tipinizi, mevcut renginizi",
    r"Profesyonel kuaför deneyimi .+ sonucunu doğrudan etkiler",
    r"Profesyonel kadın kuaförü seçimi .+ sonucunu doğrudan etkiler",
    r"Erzincan'ın kuru iklimi saç bakımını zorlaştırır",
    r"Erzincan'ın kuru ikliminde renk solması",
    r"konusunda randevu öncesi danışma yapılır",
    r"WhatsApp üzerinden fotoğraf göndererek .+ hakkında ön bilgi",
    r"Colorist deneyimi .+ uygulamasında kritik",
    r"Colorist ekibimiz size uygun ton",
    r"konusunda şeffaf bilgi ve kişiye özel plan sunuyoruz",
    r"danışması talep eden müşteri sayısı artıyor",
    r"Randevu öncesi danışma .+ sürecinde sürprizleri önler",
    r"erken randevu yoğun sezonda avantaj sağlar",
    r"WhatsApp iletişimi .+ ön bilgisi için en pratik",
    r"Düzenli bakım .+ sonucunun kalıcılığını uzatır",
    r"Saç analizi .+ öncesi yapılmadan işleme başlanmamalıdır",
    r"Profesyonel ürün markası .+ güvenliği ve dayanıklılığı",
    r"araştırması yapan müşterilerimiz detaylı rehber arıyor",
    r"Araştırma Hastanesi yoluna yakın konumumuz .+ randevusuna ulaşımı",
    r"Fön ve bitirme .+ paketine dahil mi randevuda sorulmalıdır",
    r"Ev bakım ürünü önerisi .+ sonrası devamlılık için önemlidir",
    r"Kerastase ve L'Oréal Serie Expert .+ bakımında destek sağlar",
    r"Isı koruyucu kullanımı .+ sonrası formu korur",
    r"Erzincan ikliminde nem desteği .+ rutininin parçası olmalıdır",
    r"Anka Sanat ekibi .+ konusunda yılların deneyimini paylaşır",
    r"yıllardır Erzincan Merkez'den gelen kadınlara ombre",
    r"L'Oréal Professionnel, Wella ve Schwarzkopf ürünleri doğru noktada devreye girer",
    r"Profesyonel kuaför uygulaması ev yöntemlerinden farklı sonuç verir",
    r"Saç geçmişinizi randevuda paylaşmak en doğru planın oluşturulmasını sağlar",
    r"Colorist deneyimi ve ürün kalitesi profesyonel sonucun temelidir",
    r"Randevu öncesi danışma ücretsiz bilgilendirme sunar",
    r"konusunda Erzincan müşterilerimizin en çok merak ettiği detayları",
    r"Tekin Civaş Bulvarı'ndaki salonumuzda .+ konusunda",
    r"Erzincan Merkez Başbağlar'da .+ randevusu almak için WhatsApp",
]

FILLER_REGEXES = [re.compile(p, re.IGNORECASE) for p in FILLER_PHRASES]

PARAGRAPH_RE = re.compile(
    r'(<p className="blog-article__paragraph">)(.*?)(</p>)',
    re.DOTALL,
)
CTA_TEXT_RE = re.compile(
    r'(<p className="blog-article__cta-text">)(.*?)(</p>)',
    re.DOTALL,
)
CTA_WHATSAPP_RE = re.compile(
    r'\s*<p className="blog-article__cta-whatsapp">.*?</p>\s*',
    re.DOTALL,
)
SNIPPET_RE = re.compile(
    r'className="blog-article__snippet-text">([^<]+)',
)
FAQ_ANSWER_RE = re.compile(r'"answer": "([^"]+)"')


def strip_jsx_text(raw: str) -> str:
    """Normalize JSX paragraph inner text for comparison."""
    text = raw
    text = re.sub(r"<[^>]+>", " ", text)
    text = text.replace("&apos;", "'").replace("&quot;", '"').replace("&amp;", "&")
    text = re.sub(r"\{[^}]+\}", " ", text)
    text = re.sub(r"\s+", " ", text).strip().lower()
    return text


def is_filler(text: str) -> bool:
    plain = strip_jsx_text(text)
    if not plain:
        return True
    for rx in FILLER_REGEXES:
        if rx.search(plain):
            return True
    return False


def count_words(text: str) -> int:
    paras = PARAGRAPH_RE.findall(text)
    snippet = SNIPPET_RE.findall(text)
    faq_ans = FAQ_ANSWER_RE.findall(text)
    parts = [strip_jsx_text(p[1]) for p in paras]
    parts += snippet
    parts += faq_ans
    return len(" ".join(w for w in parts if w).split())


@dataclass
class QualityReport:
    path: str = ""
    word_count: int = 0
    duplicate_paragraphs: int = 0
    filler_paragraphs: int = 0
    duplicate_cta: int = 0
    issues: list[str] = field(default_factory=list)

    @property
    def passed(self) -> bool:
        return not self.issues


def analyze_content(text: str, path: str = "") -> QualityReport:
    report = QualityReport(path=path, word_count=count_words(text))
    seen: set[str] = set()
    filler = 0
    dupes = 0

    for _, inner, _ in PARAGRAPH_RE.findall(text):
        norm = strip_jsx_text(inner)
        if not norm:
            continue
        if is_filler(inner):
            filler += 1
            continue
        template_key = normalize_template(inner)
        dedupe_key = template_key if template_key.startswith("TEMPLATE:") else norm
        if dedupe_key in seen or norm in seen:
            dupes += 1
        seen.add(dedupe_key)
        seen.add(norm)

    report.filler_paragraphs = filler
    report.duplicate_paragraphs = dupes

    cta_texts = [strip_jsx_text(t[1]) for t in CTA_TEXT_RE.findall(text)]
    if len(cta_texts) != len(set(cta_texts)):
        report.duplicate_cta = len(cta_texts) - len(set(cta_texts))

    if filler:
        report.issues.append(f"{filler} filler paragraph(s)")
    if dupes:
        report.issues.append(f"{dupes} duplicate paragraph(s)")
    if report.duplicate_cta:
        report.issues.append(f"{report.duplicate_cta} duplicate CTA text(s)")
    if CTA_WHATSAPP_RE.search(text) and any("whatsapp" in t for t in cta_texts):
        report.issues.append("redundant WhatsApp CTA block")

    return report


def normalize_template(text: str) -> str:
    """Collapse variable-heading template paragraphs to a canonical key."""
    t = strip_jsx_text(text)
    t = re.sub(
        r"erzincan'da .+ konusunda salonumuzda en sık duyduğumuz cümle şudur:.+",
        "TEMPLATE:en_sik_cumle",
        t,
    )
    t = re.sub(
        r".+ planlarken saç tipinizi, (geçmişinizi|mevcut renginizi).+",
        "TEMPLATE:planlarken",
        t,
    )
    t = re.sub(
        r"profesyonel (kuaför deneyimi|kadın kuaförü seçimi) .+ sonucunu doğrudan etkiler",
        "TEMPLATE:profesyonel_kuafor",
        t,
    )
    return t


def dedupe_paragraphs_in_block(html: str, global_seen: set[str] | None = None) -> str:
    """Remove filler and duplicate <p> tags, optionally sharing state across blocks."""
    seen = global_seen if global_seen is not None else set()

    def repl(match):
        open_tag, inner, close_tag = match.groups()
        if is_filler(inner):
            return ""
        norm = strip_jsx_text(inner)
        template_key = normalize_template(inner)
        dedupe_key = template_key if template_key.startswith("TEMPLATE:") else norm
        if dedupe_key in seen:
            return ""
        seen.add(dedupe_key)
        if norm:
            seen.add(norm)
        return f"{open_tag}{inner}{close_tag}"

    return PARAGRAPH_RE.sub(repl, html)


def simplify_cta(html: str) -> str:
    """Keep at most two CTA text paragraphs; drop redundant WhatsApp footer."""
    texts = list(CTA_TEXT_RE.finditer(html))
    if len(texts) <= 2:
        return CTA_WHATSAPP_RE.sub("\n", html)

    # Keep first two unique CTA paragraphs.
    keep_norms: set[str] = set()
    remove_spans: list[tuple[int, int]] = []
    for m in texts:
        norm = strip_jsx_text(m.group(2))
        if norm in keep_norms or len(keep_norms) >= 2:
            remove_spans.append((m.start(), m.end()))
        else:
            keep_norms.add(norm)

    out = html
    for start, end in reversed(remove_spans):
        out = out[:start] + out[end:]
    return CTA_WHATSAPP_RE.sub("\n", out)


def cleanup_jsx(content: str) -> str:
    """Run full anti-spam cleanup on a blog JSX file."""
    global_seen: set[str] = set()

    intro_match = re.search(
        r'(<div className="blog-article__intro">)(.*?)(</div>)',
        content,
        re.DOTALL,
    )
    if intro_match:
        cleaned_intro = dedupe_paragraphs_in_block(intro_match.group(2), global_seen)
        content = (
            content[: intro_match.start()]
            + intro_match.group(1)
            + cleaned_intro
            + intro_match.group(3)
            + content[intro_match.end() :]
        )

    def clean_section(m):
        head, body, tail = m.group(1), m.group(2), m.group(3)
        cleaned_body = dedupe_paragraphs_in_block(body, global_seen)
        return head + cleaned_body + tail

    content = re.sub(
        r'(<section id="[^"]+" className="blog-article__section">\s*'
        r'<h2 className="blog-article__heading">[^<]+</h2>\s*)'
        r"(.*?)"
        r"(</section>)",
        clean_section,
        content,
        flags=re.DOTALL,
    )

    content = simplify_cta(content)
    return content


def assert_quality(text: str, path: str = "") -> QualityReport:
    """Raise if content fails post-generation quality check."""
    report = analyze_content(text, path)
    if not report.passed:
        raise ValueError(
            f"Quality check failed for {path or 'content'}: "
            + "; ".join(report.issues)
        )
    return report
