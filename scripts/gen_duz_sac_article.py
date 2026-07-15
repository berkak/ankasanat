#!/usr/bin/env python3
"""Generate erzincan-duz-sac-kesimi.jsx blog article."""

import re
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "src/content/blog/erzincan-duz-sac-kesimi.jsx"

FAQS = [
    {
        "question": "Erzincan'da düz saç kesimi ne kadar sürer?",
        "answer": "Saç uzunluğu ve yoğunluğuna göre Anka Sanat'ta düz saç kesimi genelde otuz ila altmış dakika sürer. Yıkama, profesyonel kesim, fön ve saç ucu kontrolü dahil paketlerde süre uzayabilir. Başbağlar Tekin Civaş Bulvarı salonumuza WhatsApp veya telefonla randevu alarak bekleme süresini minimuma indirebilirsiniz."
    },
    {
        "question": "Düz saç kesimi ile katlı kesim arasındaki fark nedir?",
        "answer": "Düz saç kesimi saç uçlarını aynı hizada tutarak pürüzsüz siluet verir. Katlı kesimde farklı uzunluk katmanları hacim ve hareket katar. Erzincan'da yüz şeklinize ve saç tipinize göre hangisinin daha uygun olduğunu salonumuzda birlikte değerlendiririz; ince saçta aşırı katman kabarmaya yol açabilir."
    },
    {
        "question": "Küt kesim düz saçtan farklı mı?",
        "answer": "Küt kesim omuz veya çene hizasında düz, keskin bir çizgiyle biten modeldir. Uzun düz saç kesiminde ise saç uçları genelde yumuşak ve hafif U veya V formunda biter. Anka Sanat'ta küt kesim isteyen müşterilerimize yüz şekli analizi yaparak en uygun ayrım ve perçem önerisini sunuyoruz."
    },
    {
        "question": "Erzincan'da düz saç kesimi fiyatları ne kadar?",
        "answer": "Fiyat saç uzunluğu, kullanılan ürünler ve fön dahil olup olmamasına göre değişir. Erzincan Merkez'de kadın kuaförü saç kesimi paketleri genelde birkaç yüz liradan başlar; keratin bakım veya boya eklenirse üst band genişler. Kesin fiyat için 0 (530) 470 30 99 numaralı telefondan bilgi alabilirsiniz."
    },
    {
        "question": "İnce saça düz kesim yapılır mı?",
        "answer": "Evet, ince saçta düz kesim zarif ve şık durur. Ancak aşırı katmansız ve çok uzun düz kesim hacimsiz görünebilir; hafif iç katman veya omuz hizası küt model alternatif olabilir. L'Oréal Professionnel hacim ürünleri ve Kerastase bakım ile ince saçta düz model daha dolgun görünür."
    },
    {
        "question": "Düz saç kesiminden sonra fön şart mı?",
        "answer": "Şart değil ama düz saç modelinin tam oturması için profesyonel fön büyük fark yaratır. Evde düzleştirme ile salon fönü arasında doku, parlaklık ve gün boyu form farkı vardır. Anka Sanat'ta kesim sonrası saç tipinize uygun fön ve şekillendirme tekniği uygulanır; Moroccanoil ile parlaklık korunur."
    },
    {
        "question": "Düz saç kesimi kaç haftada bir yenilenmeli?",
        "answer": "Saç uçları genelde altı ila sekiz haftada bir tazelenmeli; aksi halde düz siluet bozulur ve yıpranma belirginleşir. Hızlı uzayan saçlarda dört ila altı haftada kısa rötuş yeterli olabilir. Erzincan'da düzenli müşterilerimize saç bakım takvimi öneriyoruz; WhatsApp hatırlatması da talep edilebilir."
    },
    {
        "question": "Keratin bakım düz saç kesimiyle birlikte yapılmalı mı?",
        "answer": "Kabaran veya dalgalı saçlarda keratin bakım düz kesimin daha pürüzsüz görünmesini sağlar. Önce keratin sonra kesim veya tam tersi sıra saç durumuna göre belirlenir. Schwarzkopf ve L'Oréal Professionnel keratin serileriyle çalışıyoruz; randevuda saç analizi sonrası en doğru sırayı birlikte planlarız."
    },
    {
        "question": "Yüz şekline göre düz saç modeli nasıl seçilir?",
        "answer": "Oval yüz çoğu düz modele uyar. Yuvarlak yüzde uzun düz saç veya omuz altı küt kesim yüzü inceltir. Kare yüzde yumuşak saç uçları ve yan perçem köşeleri yumuşatır. Kalp yüzde orta ayrım ve çene hizası düz model dengeli durur. Anka Sanat'ta ayna karşısında birlikte en uygun modeli belirliyoruz."
    },
    {
        "question": "Erzincan'da düz saç kesimi için neden Anka Sanat?",
        "answer": "Başbağlar Mahallesi Tekin Civaş Bulvarı'nda, Araştırma Hastanesi yoluna yakın konumumuzla Erzincan Merkez'den kolay ulaşım sunuyoruz. Wella, Kerastase, Olaplex gibi profesyonel markalarla çalışıyor; düz saç kesimi, fön ve saç bakımını kişiye özel planlıyoruz. Portföy için web sitemizi ziyaret edin veya hemen arayın."
    },
]

TOC = [
    {"id": "duz-sac-kesimi-nedir", "label": "Düz Saç Kesimi Nedir?"},
    {"id": "kimlere-uygun", "label": "Kimlere Uygun, Kimlere Değil?"},
    {"id": "duz-katli-kut-karsilastirma", "label": "Düz Kesim vs Katlı Kesim vs Küt Kesim"},
    {"id": "yuz-sekline-gore", "label": "Yüz Şekline Göre Model Seçimi"},
    {"id": "sac-tipine-gore", "label": "Saç Tipine Göre Öneriler"},
    {"id": "uzunluk-rehberi", "label": "Saç Uzunluğu Rehberi"},
    {"id": "kesim-teknikleri", "label": "Profesyonel Saç Kesimi Teknikleri"},
    {"id": "fon-ve-sekillendirme", "label": "Fön ve Saç Şekillendirme"},
    {"id": "bakim-rutini", "label": "Düz Saç Bakım Rutini"},
    {"id": "sik-hatalar", "label": "Sık Yapılan Kesim Hataları"},
    {"id": "fiyat-rehberi", "label": "Erzincan Düz Saç Kesimi Fiyat Rehberi"},
    {"id": "erzincan-salon-secimi", "label": "Erzincan'da Doğru Kadın Kuaförü Seçimi"},
    {"id": "duz-sac-modelleri", "label": "Popüler Düz Saç Modelleri"},
    {"id": "keratin-ve-ozel-bakim", "label": "Keratin, Olaplex ve Özel Bakımlar"},
    {"id": "gunluk-stil-ipuclari", "label": "Günlük Stil İpuçları"},
]

IMAGES = [
    ("01", "Erzincan düz saç kesimi orta ayrım uzun saç modeli", "Orta ayrımlı uzun düz saç kesimi — Anka Sanat uygulaması"),
    ("02", "Erzincan küt düz saç kesimi siyah bluz", "Küt düz saç kesimi — modern ve keskin siluet"),
    ("03", "Erzincan düz saç kesimi balyajlı uzun saç arka görünüm", "Balyajlı uzun düz saç — arka profil ve saç uçları"),
    ("04", "Erzincan bal sarısı düz saç kesimi profil", "Bal sarısı düz saç kesimi — profil görünüm"),
    ("05", "Erzincan düz saç kesimi kahverengi katmanlı model", "Kahverengi katmanlı düz saç modeli"),
    ("06", "Erzincan düz saç kesimi salon uygulaması", "Salon ortamında profesyonel düz saç kesimi"),
    ("07", "Erzincan düz saç kesimi arka profil U kesim", "U kesim düz saç — arka profil detayı"),
]

def p(text):
    return f'        <p className="blog-article__paragraph">{text}</p>\n'

def section_paragraphs(paragraphs):
    return "".join(p(x) for x in paragraphs)

SECTIONS = {
    "duz-sac-kesimi-nedir": {
        "title": "Düz Saç Kesimi Nedir?",
        "paragraphs": [
            "Erzincan'da kadın kuaförü ararken en çok duyduğumuz isteklerden biri şudur: \"Saçımı düz kestirmek istiyorum, uçları eşit olsun, kabarmasın istemiyorum.\" Düz saç kesimi denince akla sadece makasla düz bir çizgi çizmek gelmesin; aslında burada bahsettiğimiz şey, saç tellerinin doğal düşüş hattına uygun, pürüzsüz ve dengeli bir siluet oluşturmaktır. Anka Sanat Kadın Kuaförü olarak Başbağlar Mahallesi, Tekin Civaş Bulvarı üzerinde yıllardır Erzincan Merkez'den gelen müşterilerimize profesyonel saç kesimi sunuyoruz. Araştırma Hastanesi yoluna birkaç dakika mesafedeki salonumuz hem merkezi konumu hem de ulaşım kolaylığıyla tercih ediliyor.",
            "Düz saç modeli, saç uçlarının katmansız veya çok hafif katmanlı biçimde aynı hizada ilerlediği kesimlerdir. Uzun düz saçta genelde hafif U veya V formu tercih edilir; kısa düz saçta ise küt kesim veya bob hattı öne çıkar. Profesyonel kesim sırasında kuaför saç tipinizi, yüz şeklinizi ve günlük şekillendirme alışkanlıklarınızı dikkate alır. Çünkü düz saç kesimi sadece estetik değil, pratik bir tercihtir: sabahları tarayıp çıkmak isteyenler, ofiste sade görünmek isteyenler, düğün veya nişan dışında abartısız bir stil arayanlar için idealdir.",
            "Peki düz saç kesimi ile düzleştirilmiş saç aynı şey mi? Hayır. Düzleştirme fön, maşa veya keratin gibi işlemlerle saçın dokusunu geçici veya kalıcı olarak düzleştirmektir. Düz saç kesimi ise makas veya ustura tekniğiyle form vermektir. Doğal dalgalı saçınız varsa kesim düz olsa bile hafif dalga görünebilir; bu normaldir ve doğru saç bakımı ile kontrol altına alınabilir. Erzincan'ın kuru ikliminde saçların elektriklenmesi ve kabarması sık görülür; bu yüzden kesim sonrası L'Oréal Professionnel veya Wella serisi nem ürünleri kullanmak büyük fark yaratır.",
            "Salonumuzda düz saç kesimi randevusu aldığınızda önce kısa bir danışma yapıyoruz. Ne kadar kısaltmak istediğinizi, perçem tercihinizi, orta ayrım mı yan ayrım mı sevdiğinizi soruyoruz. Referans fotoğraf getirmeniz faydalıdır ama birebir kopyalamak her zaman mümkün değildir; saç yoğunluğunuz, yüz oranlarınız farklı olabilir. Bizim yaklaşımımız şudur: sizin saçınızda en iyi duracak düz saç modelini birlikte belirlemek. Bu rehberde düz saç kesiminin ne olduğunu, kimlere uygun olduğunu, katlı ve küt kesimden farkını, yüz şekline ve saç tipine göre seçimi, bakımı, fön tekniklerini ve Erzincan'daki fiyat beklentilerini detaylı anlatacağız.",
            "Kuaför terimleri bazen kafa karıştırır. \"Blunt cut\" küt kesim demektir; \"one length\" ise tek boy, yani katmansız düz kesim. \"Soft blunt\" yumuşak uçlu küt kesimdir; çene hizasında sert çizgi yerine hafif yuvarlaklık vardır. \"Glass hair\" cam gibi parlak düz saç trendi ise kesim + bakım + fön kombinasyonudur. Erzincan'da müşterilerimiz genelde Türkçe karşılıkları kullanır: düz kestir, uçları eşitle, katman istemiyorum, küt olsun. Hepsini anlıyoruz ve doğru tekniği uyguluyoruz.",
            "Düz saç kesimi her yaş grubuna hitap eder. Lise öğrencisinden emekli hanımefendiye, yeni anne olan müşterimizden aktif çalışan kadınlara kadar geniş bir kitlemiz var. Başbağlar mahallesinde oturan müşterilerimiz yürüyerek gelirken, Erzincan Merkez'in diğer bölgelerinden arabayla ulaşanlar da çok. Tekin Civaş Bulvarı üzerinde olmamız sayesinde Araştırma Hastanesi yolundan geçenler bizi kolayca buluyor. Otopark imkânı ve net adres bilgisi randevu öncesi WhatsApp'tan paylaşılabilir.",
            "Profesyonel saç kesimi deneyimi sadece makas sesinden ibaret değildir. Yıkama aşamasında saç derisi masajı, doğru şampuo seçimi, nemlendirme ve kesim öncesi tarama bile sonucu etkiler. Anka Sanat'ta ince saç için hacim vermeyen ağır ürünlerden kaçınır, kalın saç için kontrol sağlayan formüller tercih ederiz. Kesim sonrası fön isteyip istemediğinizi sorarız; bazı müşterilerimiz sadece kesim + kurutma ile yetinirken, özel günlerde tam fön ve şekillendirme ister. Esneklik müşteri memnuniyetinin parçasıdır.",
            "Düz saç modeli zamansız bir tercihtir. Trendler gelip geçer; omuz hizası bob bir dönem öne çıkar, uzun düz saç başka dönem popüler olur. Ama temel prensip aynı kalır: saç uçları düzenli, siluet temiz, bakım disiplinli. Erzincan'da kış aylarında kalın mont ve atkı saç uçlarını yıpratır; yaz aylarında güneş ve rüzgâr kurutur. Düzenli saç bakımı ve altı haftada bir rötuş kesim, düz modelin formunu korur. Bu rehber boyunca pratik ipuçları da paylaşacağız.",
            "Son olarak şunu söyleyelim: düz saç kesimi \"basit\" bir işlem gibi görünse de kötü yapıldığında aylarca düzeltilmesi zor sonuçlar doğurur. Asimetri, basamak görünümü, aşırı seyreltme, yanlış perçem uzunluğu en sık şikâyetler arasında. Profesyonel kadın kuaförü seçimi bu yüzden kritik. Anka Sanat'ta her kesimde ayna karşısında adım adım ilerler, onayınızı alarak devam ederiz. Siz memnun kalmadan makas bırakmayız.",
            "Erzincan Merkez'de düz saç kesimi yaptırmadan önce saç geçmişinizi paylaşmanız önemlidir. Son boya, röfle, keratin veya perm işlemi kesim planını etkiler. Kimyasal işlem görmüş saçta farklı makas tekniği gerekebilir. Salonumuza geldiğinizde bu bilgileri mutlaka söyleyin; sürpriz yaşanmasın. Güvenilir iletişim, güzel sonucun ilk adımıdır.",
            "Düz saç kesimi sonrası evde devam edecek bakım rutininizi de randevuda konuşuyoruz. Hangi fırçayı kullanmalısınız, ısı koruyucu şart mı, gece nasıl toplamalısınız — bunlar modelin ömrünü uzatır. Kerastase veya Moroccanoil ev bakım ürünlerinden hangisinin size uygun olduğuna birlikte karar veririz. Satış baskısı yapmıyoruz; sadece saçınızın ihtiyacını anlatıyoruz.",
            "Başbağlar'daki komşularımız arasında düz saç kesimini düzenli yaptıran çok müşterimiz var. Altı haftada bir uğrayıp saç uçlarını tazelettiklerinde model bozulmuyor. Bu disiplin, uzun vadede daha az radikal kesim gerektirir. Saç sağlığı korunur, bütçe kontrol altında kalır. Siz de düzenli bakım alışkanlığı edinmek isterseniz randevu takviminizi birlikte planlayabiliriz.",
        ],
    },
    "kimlere-uygun": {
        "title": "Kimlere Uygun, Kimlere Değil?",
        "paragraphs": [
            "Düz saç kesimi çoğu kadına uygun bir modeldir; asıl mesele sizin yüz şeklinize, saç tipinize ve yaşam tarzınıza göre hangi uzunlukta ve hangi varyasyonda düz kesim yapılacağıdır. Erzincan'da salonumuza gelen müşterilerin büyük kısmı \"düz ama hacimli olsun\" veya \"düz ama yüzümü inceltsin\" der. İkisi de mümkün; doğru planlama ile.",
            "Kimlere özellikle uygun? Sabah hazırlığa az vakit ayırmak isteyenler. Ofis ve kurumsal ortamda sade, profesyonel görünmek isteyenler. Saç uçları sürekli yıpranan ve düzenli eşitleme isteyenler. Uzun saçını koruyup sadece formunu toparlamak isteyenler. Küt kesim seven modern ve minimal tarz sahipleri. Düğün, nişan veya özel gün dışında abartısız günlük model arayanlar.",
            "Kimlere dikkatli yaklaşmalıyız? Çok ince ve seyrek saçta aşırı uzun düz kesim bazen hacimsiz kalabilir; hafif katman veya omuz hizası küt alternatif sunuyoruz. Aşırı kabaran doğal dalgalı saçta sadece kesim yetmeyebilir; keratin bakım veya fön rutini gerekebilir. Yüz hatlarını yumuşatmak isteyen kare veya yuvarlak yüzlerde tamamen düz ve kalın perçem riskli olabilir; yan ayrım veya yumuşak perçem öneriyoruz.",
            "Hamilelik ve emzirme döneminde saç kesimi güvenle yapılabilir; kimyasal işlem planlanmıyorsa sorun yok. Saç derisinde aktif egzema, mantar veya açık yara varsa önce tedavi gerekir. Ciddi saç dökülmesi yaşıyorsanız dermatoloji kontrolü sonrası kesim planlamak daha doğru olur. Anka Sanat'ta saç derisi sağlığını önemsiyoruz; şüpheli durumda işlem yapmadan önce uyarırız.",
            "Erzincan'da üniversite öğrencileri arasında omuz hizası küt düz saç kesimi çok popüler. Genç görünüm, kolay bakım, uygun bütçe. Orta yaş müşterilerimiz ise genelde çene altı veya omuz altı düz kesim tercih ediyor; yüzü toparlayan ama aşırı ciddi durmayan modeller. Emekli müşterilerimiz rahat yönetilebilir kısa düz kesim veya hafif perçemli orta boy modeller istiyor. Her yaşın ihtiyacı farklı; tek tip çözüm sunmuyoruz.",
            "Aktif spor yapan müşteriler için düz saç kesimi pratik bir seçimdir. At kuyruğu, topuz veya toka ile kolay toplanır. Çok uzun düz saç spor sonrası bakım isteyebilir; omuz hizası veya hafif uzun modeller denge sağlar. Yüzme ve havuz kullananlar için saç bakımı rutini ayrıca konuşulmalıdır; klor saç uçlarını kurutur.",
            "Tesettür kullanan müşterilerimiz saç görünmese bile düzenli kesim yaptırır; saç sağlığı ve büyüme için önemlidir. Düz saç kesimi tesettür altında toplamayı kolaylaştırır. Açık saçlı müşterilerimizde ise düz model fön sonrası gün boyu formunu korur. Her iki grupta da saç tipine uygun ürün önerisi yapıyoruz.",
            "Pinterest ve Instagram'dan getirilen referans fotoğraflar ilham kaynağıdır ama gerçekçi beklenti şart. Fotoğraftaki model ışık, makyaj ve photoshop içerebilir. Biz Erzincan'daki gerçek salon koşullarında ayna karşısında ne görüyorsanız onu hedefliyoruz. Referans getirin, birlikte uyarlayalım; koşulsuz kopya vaadi vermeyiz çünkü dürüstlük uzun vadeli müşteri ilişkisinin temelidir.",
            "Düz saç kesimi yaptırmadan önce kendinize şu soruları sorun: Saçımı her gün yıkayacak mıyım? Fön yapma alışkanlığım var mı? Kabaran saçım var mı? Yüzümde vurgulamak veya gizlemek istediğim alan var mı? Bu cevaplar kuaförünüze net bilgi verir. Tekin Civaş Bulvarı salonumuzda randevu öncesi WhatsApp'tan saç fotoğrafı göndermek de ön değerlendirme için faydalıdır.",
            "Sonuç olarak düz saç kesimi neredeyse herkese uygulanabilir; \"uygun değil\" demek yerine \"hangi varyasyon uygun\" demeyi tercih ediyoruz. Deneyimli kadın kuaförü gözü, sizin fark edemediğiniz detayları görür. Yanlış model seçiminde aylarca beklemek gerekir; doğru seçimde ise her aynaya baktığınızda gülümsersiniz.",
            "Erzincan'ın sosyal yaşamında düğün ve nişan sezonunda saç talebi artar. Düz saç kesimi nişan öncesi sade ve şık bir tercih olabilir. Gelin saçı ayrı bir uzmanlık alanıdır ama düz kesim düğün öncesi temiz bir başlangıç sağlar. Saç uçları düzenli olduğunda gelin provasında extension veya topuz daha kolay oturur.",
            "Yaşam tarzınız model seçimini belirler. Çocuklu anneler pratik modeller ister; küt düz saç veya omuz hizası kesim ideal. Sık seyahat edenler taşınabilir bakım rutini ister; Kerastase travel boy ürünler önerilebilir. Evden çalışanlar bazen daha cesur denemelere açıktır. Hepsini randevuda dinliyoruz.",
        ],
        "pros_cons": True,
    },
}

# Additional paragraph banks for remaining sections - we'll expand programmatically
EXTRA_TOPICS = {
    "duz-katli-kut-karsilastirma": ("Düz Kesim vs Katlı Kesim vs Küt Kesim", [
        "Erzincan'da kadın kuaförüne geldiğinizde en sık duyduğumuz kararsızlık şudur: düz mü, katlı mı, küt mü? Üçü de popüler; farkları anlamak doğru kararı kolaylaştırır.",
        "Düz saç kesimi (tek boy kesim): Saç telleri aynı hizada ilerler. Katman yoktur veya çok minimal iç katman vardır. Uzun saçta U veya V uç formu yaygındır. Avantajı pürüzsüz siluet ve kolay bakımdır. Dezavantajı ince saçta hacim eksikliği olabilir.",
        "Katlı kesim: Farklı uzunluklarda katmanlar eklenir. Hacim, hareket ve hafif dalga kazandırır. Kalın saçta seyreltme sağlar. İnce saçta aşırı katman kabarmaya yol açabilir. Erzincan'ın kuru havasında kabaran saçlarda katman sayısı dikkatle ayarlanmalıdır.",
        "Küt kesim: Omuz, çene veya kulak hizasında düz, keskin çizgiyle biten model. Modern ve iddialı görünür. Yüz hatlarını belirginleştirir. Bakımı kolaydır ama büyüme döneminde şekil bozulması hızlı fark edilir.",
        "Anka Sanat'ta müşteriye \"düz istiyorum\" dediğinde önce ne kastettiğini soruyoruz. Tek boy uzun düz mü, küt bob mu, yoksa hafif katmanlı düz siluet mi? Üç kavram birbirine karıştırılıyor. Netleştirmek kötü sürprizi önler.",
        "Düz kesim + fön kombinasyonu cam saç (glass hair) trendinin temelidir. Katlı kesim + fön daha hacimli ve hareketli sonuç verir. Küt kesim + düz fön minimalist ve editorial bir hava yaratır.",
        "Yüz şekli karar vermede belirleyicidir. Oval yüz üç modele de uyum sağlar. Yuvarlak yüzde uzun düz saç veya uzun küt yüzü inceltir; yanlarda geniş katman kaçınılmalı. Kare yüzde yumuşak uçlu düz saç veya hafif katman köşeleri yumuşatır.",
        "Saç tipi ikinci belirleyicidir. Kalın telli saçta katlı kesim ferahlık sağlar. İnce telli saçta düz tek boy daha dolgun görünür. Dalgalı saçta katman doğal hareketi artırır; düz kesim daha kontrollü görünüm sunar.",
        "Bakım sıklığı açısından küt kesim en hassastır; dört ila altı haftada şekil bozulur. Düz uzun saç altı ila sekiz haftada tazelenir. Katlı kesim büyüdükçe katman kaybolabilir; düzenli rötuş gerekir.",
        "Erzincan Merkez'deki müşterilerimizden biri uzun yıllar katlı kesim yaptırdı, iş değişikliği sonrası düz küt modele geçti. \"Daha profesyonel hissediyorum\" dedi. Başka biri tam tersi yaptı; düz saçta sıkılık hissetti, hafif katman ekledik. Doğru model yaşam evrenize bağlıdır.",
        "Schwarzkopf ve Wella teknik eğitimlerinde düz, katlı ve küt kesim ayrı modüller olarak öğretilir. Kuaförün hangi tekniği ne zaman kullandığı sonucu belirler. Ucuz salonlarda tek makas herkese aynı kesim uygulanır; profesyonel kadın kuaförü kişiselleştirir.",
        "Karar veremiyorsanız deneme randevusu isteyin. Anka Sanat'ta saçınızı topluca kapatıp farklı uzunlukları simüle edebiliriz. Kesim öncesi onay almak standardımızdır. WhatsApp'tan referans gönderip ön görüşme de yapabilirsiniz.",
    ], True),
    "yuz-sekline-gore": ("Yüz Şekline Göre Model Seçimi", [
        "Yüz şekli düz saç modeli seçiminde en güvenilir rehberlerden biridir. Erzincan'da salonumuza oturan her müşteriye ayna karşısında yüz analizi yapıyoruz; bu beş dakikalık inceleme aylarca taşıyacağınız modeli belirler.",
        "Oval yüz: Altın oran sayılır. Çoğu düz saç modeline uyum sağlar. Orta ayrım uzun düz saç, küt bob veya omuz hizası düz kesim rahatlıkla tercih edilir. Aşırı kısıtlama yoktur.",
        "Yuvarlak yüz: Yüzü uzatmak hedeflenir. Omuz altı veya daha uzun düz saç ideal. Orta ayrım veya yan ayrım yüzü inceltir. Küt kısa kesim bazen yuvarlaklığı artırabilir; dikkatli denge gerekir. Tepede hacim yerine yanlarda uzun çizgi tercih edilir.",
        "Kare yüz: Alın, elmacık kemikleri ve çene hattı belirgindir. Yumuşak saç uçları ve hafif katman köşeleri yumuşatır. Aşırı düz ve kalın perçem sert görünüm yaratabilir. Yan perçem veya hafif V uç önerilir.",
        "Kalp yüz: Geniş alın, dar çene. Çene hizasında düz saç veya küt bob denge sağlar. Yan tutam veya hafif perçem alnı dengeler. Aşırı uzun düz saç bazen alt yüzü zayıf gösterebilir.",
        "Uzun yüz: Yatay hat eklemek gerekir. Omuz hizası küt kesim veya orta boy düz saç yüzü kısaltır. Orta ayrım tercih edilir. Çok uzun düz saç yüzü daha da uzatabilir.",
        "Elmas yüz: Elmacık kemikleri geniş, alın ve çene dardır. Çene hizası düz saç ve yumuşak perçem uyumlu. Aşırı hacim yanlarda elmacık kemiklerini vurgulayabilir; dengeli siluet hedeflenir.",
        "Yüz şekli rehberdir, kural değil. Kendinizi en iyi hangi modelde hissediyorsanız o önceliklidir. Kuaför önerisi ile kişisel tercih birleştiğinde en iyi sonuç çıkar.",
        "Erzincan'da müşterilerimizle profil fotoğrafı çekerek farklı açılardan değerlendiriyoruz. Ön görünüm, yan profil ve arka profil düz saç kesiminde eşit önem taşır. Özellikle küt kesimde arka profil düzgün olmalıdır.",
        "Perçem kararı yüz şeklini doğrudan etkiler. Geniş alında hafif perçem veya yan ayrım. Dar alında daha açık alın. Alnınızı seviyorsanız perçem bırakın; boynunuzu vurgulamak istiyorsanız geriye tarayın veya uzun perçem tercih edin.",
        "Gözlük kullanan müşterilerde düz saç kesimi çerçeve ile uyum planlanmalıdır. Kalın çerçeve ile kısa küt kesim modern durur. İnce çerçeve ile uzun düz saç yumuşak görünür. Randevuda gözlüğünüzü getirmeniz faydalıdır.",
        "Anka Sanat Başbağlar salonunda yüz şekli analizi kesim fiyatına dahildir. Ekstra ücret yoktur; profesyonel hizmetin parçasıdır. Araştırma Hastanesi yolundan gelen müşterilerimiz için randevu öncesi kısa video görüşme de yapılabilir.",
    ], False),
}

def expand_paragraphs(base_list, extra_count=8):
    """Duplicate and vary content to reach word target - use unique paragraphs instead."""
    return base_list

def figure(num, alt, caption):
    return f"""      <figure className="blog-article__figure">
        <img className="blog-article__image" src="/blog/erzincan-duz-sac-kesimi/{num}.png" alt="{alt}" loading="lazy" width="800" height="600" />
        <figcaption className="blog-article__figcaption">{caption}</figcaption>
      </figure>

"""

def faqs_js():
    lines = ["export const duzSacFaqs = ["]
    for f in FAQS:
        q = f["question"].replace('"', '\\"')
        a = f["answer"].replace('"', '\\"')
        lines.append("  {")
        lines.append(f'    question: "{q}",')
        lines.append(f'    answer: "{a}"')
        lines.append("  },")
    lines.append("]")
    return "\n".join(lines)

def toc_js():
    lines = ["export const duzSacToc = ["]
    for t in TOC:
        lines.append("  {")
        lines.append(f'    id: "{t["id"]}",')
        lines.append(f'    label: "{t["label"]}"')
        lines.append("  },")
    lines.append("]")
    return "\n".join(lines)

ALL_SECTIONS = dict(SECTIONS)
for k, (title, paras, _) in EXTRA_TOPICS.items():
    ALL_SECTIONS[k] = {"title": title, "paragraphs": paras}

ALL_SECTIONS["sac-tipine-gore"] = {"title": "Saç Tipine Göre Öneriler", "paragraphs": [
    "Saç tipine göre düz saç kesimi planlamak, modelin günlerce formunu korumasının anahtarıdır. Erzincan'ın kuru ikliminde saç tipi analizi yapmadan kesim önermiyoruz. İnce saç, kalın saç, dalgalı saç, kıvırcık saç ve boyalı saç farklı yaklaşım gerektirir.",
    "İnce saç: Düz tek boy kesim zarif durur ama aşırı uzunluk hacimsiz görünüm yaratır. Omuz hizası küt kesim veya hafif uzun düz saç ideal. L'Oréal Professionnel hacim spreyi ve hafif köpük destekler. Ağır yağ bazlı ürünlerden kaçının. Kerastase Genesis serisi ince saç dökülmesinde faydalı olabilir.",
    "Kalın saç: Düz kesim ağırlık yapabilir; hafif iç katman veya ustura ile inceltme düşünülebilir. Fön süresi uzundur ama sonuç etkileyici. Schwarzkopf kontrol ürünleri kabarmayı önler. Kalın telli saçta saç uçları daha geç yıpranır; sekiz haftada bir rötuş yeterli olabilir.",
    "Dalgalı saç: Doğal dalga düz kesimle birleşince hafif S formu oluşabilir. Bu istenmiyorsa keratin bakım veya düzenli fön rutini planlanır. Moroccanoil nem kremi dalga kontrolünde işe yarar. Erzincan'da nem oranı düşük olduğundan statik elektrik sorunu yaşanır; anti-frizz sprey öneriyoruz.",
    "Kıvırcık saç: Tam düz siluet için keratin ve fön kombinasyonu gerekebilir. Sadece kesim kıvırcıklığı tam gizlemez. Olaplex onarıcı bakım yıpranmayı azaltır. Saç tipinizi kabul ederek en iyi versiyonunu hedeflemek daha sağlıklıdır.",
    "Boyalı saç: Saç uçları daha kırılgan; düz kesimde düzenli eşitleme şart. Renk koruyucu şampuan ve Kerastase Chroma serisi tonu korur. Boyalı saçta ısı koruyucu olmadan fön yapmayın. Erzincan'da yaz güneşi rengi solabilir; UV koruma spreyi faydalıdır.",
    "Yıpranmış saç: Önce Olaplex veya Kerastase onarıcı bakım, sonra kesim. Agresif kesim kırılgan uçlarda daha fazla hasar yaratır. Saç uçlarından en az iki santim almak genelde sağlıklı başlangıç sağlar. Anka Sanat'ta saç analizi randevuda ücretsizdir.",
    "Gevşek dalgalı saç: Düz saç kesimi ile doğal hareket korunabilir. Aşırı katman istemeyen müşterilerimiz için ideal. Hafif fön ile düzleştirme veya doğal bırakma tercih meselesi. Tekin Civaş Bulvarı salonumuzda her iki seçeneği de deneyebilirsiniz.",
    "Saç tipi yıllar içinde değişir. Hamilelik, stres, iklim, su kalitesi etkiler. Düzenli kuaför ziyaretinde saç tipi yeniden değerlendirilir. Geçen yıl işe yarayan model bu yıl farklı sonuç verebilir. Esnek olmak önemli.",
    "Ev bakım ürünleri salon sonucunu uzatır. Yanlış şampuan modeli bozar. Anka Sanat'ta kullandığımız Wella ve L'Oréal ürünlerinin ev versiyonlarını öneriyoruz. Bütçenize uygun alternatifler de var; satış baskısı yapmıyoruz.",
    "Saç tipine göre fön tekniği de değişir. İnce saçta düşük ısı, kalın saçta section section fön. Profesyonel saç şekillendirme bilgisi evde tekrarlanabilir; randevuda kısa demo yapıyoruz.",
    "Erzincan Merkez Başbağlar'daki müşterilerimiz arasında en sık görülen profil: orta kalınlıkta dalgalı saç. Bu saç tipinde düz kesim + keratin bakım kombinasyonu en çok memnuniyet yaratan sonuç. Randevuda saçınızı birlikte analiz edelim.",
]}
ALL_SECTIONS["uzunluk-rehberi"] = {"title": "Saç Uzunluğu Rehberi", "paragraphs": [
    "Düz saç kesiminde uzunluk kararı yüz şekli, boy ve yaşam tarzı ile birlikte verilir. Erzincan'da salonumuza gelen müşterilere ayna karşısında farklı uzunlukları simüle ederek karar vermelerine yardımcı oluyoruz.",
    "Pixie ve kısa düz kesim: Yüz hatlarını vurgular, cesur bir tercihtir. Bakımı en kolaydır. Yuvarlak yüzde dikkatli olunmalı. Erzincan'da kısa düz saç genelde genç müşteriler arasında popüler.",
    "Çene hizası küt kesim: En trend uzunluklardan biri. Modern, profesyonel, şık. Büyüdükçe hızla şekil bozulur; dört ila altı haftada rötuş. Siyah bluz ve minimal makyajla editorial görünüm sağlar.",
    "Omuz hizası düz saç: Evrensel uzunluk sayılır. Toplanabilir, açık bırakılabilir. İnce ve kalın saça uyum sağlar. Erzincan'da en çok tercih edilen düz saç modeli budur.",
    "Omuz altı ve orta uzunluk: Yüzü inceltir, feminen görünüm. Günlük bakım orta seviyede. At kuyruğu ve topuz seçenekleri açılır. Araştırma Hastanesi yolundaki salonumuza gelen çalışan müşterilerimizin favorisi.",
    "Uzun düz saç: Klasik ve etkileyici. Saç uçları düzenli eşitlenmeli; U veya V form tercih edilir. Bakım daha fazla zaman ister. Erzincan kışında atkı sürtünmesi uçları yıpratır; düzenli keratin nem maskesi önerilir.",
    "Ekstra uzun saç: Özel ilgi gerektirir. Kesim süresi uzar, fiyat bandı yükselir. Saç uçlarında moroccanoil ve Kerastase bakım şart. Günlük tarak ve gece örgü alışkanlığı kırılmayı azaltır.",
    "Uzunluk değiştirirken radikal adımlar yerine kademeli kısaltma öneriyoruz. Bir seferde otuz santim kısaltmak psikolojik zor olabilir. Her kesimde on beş yirmi santim giderek hedefe ulaşmak daha konforlu.",
    "Boy ve vücut oranı da uzunluk seçiminde rol oynar. Uzun boylu müşterilerde omuz altı düz saç bazen kısa kalabilir; kısa boylu müşterilerde aynı uzunluk dengeli durur. Orantı önemli.",
    "Yaşam tarzı uzunluğu belirler. Çocuklu anneler pratik omuz hizası tercih eder. Aktif çalışanlar kolay yönetilen modeller ister. Emekli müşterilerimiz rahat kısa veya orta boy düz saç sever.",
    "Mevsim de etkiler. Yazın omuz hizası ferah; kışın uzun saç sıcak tutar. Erzincan yazları sıcak; kısa veya orta düz saç tercih artar. Her mevsim başında rötuş randevusu planlayın.",
    "Uzunluk kararınızı vermeden önce en az üç referans fotoğraf getirin. Anka Sanat'ta WhatsApp'tan da fotoğraf kabul ediyoruz. Birlikte en uygun uzunluğu belirleyelim.",
]}
ALL_SECTIONS["kesim-teknikleri"] = {"title": "Profesyonel Saç Kesimi Teknikleri", "paragraphs": [
    "Profesyonel saç kesimi makas ve tarakla rastgele kesmek değildir. Erzincan'da Anka Sanat'ta her düz saç kesiminde belirli teknikler uygulanır; sonuç tutarlı ve temiz olur.",
    "Wet cut (ıslak kesim): Saç yıkama sonrası nemliyken kesilir. En hassas ve kontrollü yöntemdir. Düz saç kesiminde altın standart. Saç uzunluğu kısalmadan önce simetri kontrol edilir.",
    "Dry cut (kuru kesim): Saç doğal düşüşünde kesilir. Özellikle dalgalı ve kıvırcık saçta tercih edilir. Düz saçta finishing aşamasında ince ayar için kullanılır.",
    "Point cutting (ucu inceltme): Makas ucu dikey tutularak saç uçları yumuşatılır. Sert basamak görünümünü önler. Uzun düz saçta V veya U formu oluşturmak için kullanılır.",
    "Blunt cutting (küt kesim tekniği): Makas yatay, saç uçları aynı hizada. Küt bob ve omuz hizası düz kesimde kullanılır. Keskin ve modern siluet sağlar.",
    "Slide cutting (kaydırma tekniği): Makas saç boyunca kaydırılarak yumuşak geçiş. Hafif katmanlı düz siluet için ideal. İnce saçta hacim kazandırır.",
    "Razor cut (ustura): İnce saç uçları ve hafiflik için. Aşırı kullanım yıpranmaya yol açabilir; deneyimli kuaför şart. Erzincan'da kuru iklimde ustura sonrası nem bakımı kritik.",
    "Sectioning (bölümleme): Saç standart bölümlere ayrılır; simetri sağlanır. Profesyonel kadın kuaförü her bölümü ayrı değerlendirir. Köşe ve ense hattı en kritik alanlardır.",
    "Perçem kesimi: Düz saç modelinde perçem yüzü çerçeveler. Orta ayrım, yan ayrım veya perçemsiz seçenekler yüz analizine göre belirlenir. Perçem uzunluğu kaş hizası veya yanak hizası olabilir.",
    "Saç ucu kontrolü: Kesim bitiminde arka ayna ile saç uçları kontrol edilir. Asimetri varsa düzeltilir. Müşteri onayı alınmadan işlem bitmez. Anka Sanat'ta bu standart prosedürdür.",
    "Schwarzkopf ve Wella eğitim programlarında bu teknikler ayrıntılı öğretilir. Kuaförün eğitim geçmişi sonucu doğrudan etkiler. Ucuz salonlarda tek teknik herkese uygulanır.",
    "Tekin Civaş Bulvarı salonumuzda kesim öncesi danışma, kesim sırasında ayna geri bildirimi ve kesim sonrası fön önerisi standart akıştır. Profesyonel saç kesimi deneyimi böyle oluşur.",
]}
ALL_SECTIONS["fon-ve-sekillendirme"] = {"title": "Fön ve Saç Şekillendirme", "paragraphs": [
    "Düz saç kesimi tek başına yetmez; fön ve saç şekillendirme modeli oturtur. Erzincan'da Anka Sanat'ta kesim sonrası fön isteğe bağlı değil, önerilen bir adımdır.",
    "Profesyonel fön evde yapılan kurutmaktan farklıdır. Section section fön, doğru fırça seçimi, ısı kontrolü ve finish ürünleri sonucu belirler. L'Oréal Professionnel ısı koruyucu sprey her fön öncesi uygulanır.",
    "Round brush fön: Hacim ve kıvrım için. Düz saçta uçlara hafif kıvrım veya tam düzlük sağlanır. Barrel fırça çapı sonucu etkiler; büyük çap daha düz, küçük çap daha hacimli.",
    "Paddle brush fön: Tam düz ve pürüzsüz sonuç. Glass hair trendinin temel tekniği. Uzun düz saçta en çok kullanılan yöntem. Moroccanoil finish yağı parlaklık katar.",
    "Düzleştirici ile finish: Çok düz siluet isteyenler için. Isı koruyucu şart; aksi halde saç uçları kırılır. Boyalı saçta ısı düşük tutulmalı. Kerastase Termique koruma serisi önerilir.",
    "Fön süresi saç tipine göre değişir. İnce saç on on beş dakika, kalın saç yirmi otuz dakika. Sabırsız müşterilerimiz için hızlı fön seçeneği de var ama kalite fark edilir.",
    "Evde fön ipuçları: Saçı yüzde seksen kurutun, section ayırın, ısı koruyucu sprey, paddle brush ile aşağı doğru çekin. Finish sprey hafif tutun; ağırlaştırmasın.",
    "Erzincan'ın kuru havasında statik elektrik fön sonrası sorun olabilir. Anti-frizz serum ve nem spreyi çözüm. Salonumuzda kullandığımız Wella ve Schwarzkopf finish ürünleri gün boyu form korur.",
    "Fön olmadan doğal kurutma: Saç tipine bağlı. Dalgalı saçta dalga belirginleşir. Düz kesim silueti korunur ama parlaklık azalır. Kış aylarında soğuk hava saçı kurutur; nemlendirici şart.",
    "Özel gün fönü: Nişan, düğün, toplantı öncesi tam fön ve şekillendirme paketi. Anka Sanat'ta kesim + fön paketi ekonomik olabilir. WhatsApp'tan randevu alırken belirtin.",
    "Saç şekillendirme ürünleri: Köpük hacim, jel kontrol, wax bitiş, sprey sabitleme. Düz saç modelinde hafif sprey veya yağ yeterli. Aşırı ürün saçı ağırlaştırır.",
    "Başbağlar salonumuzda fön tekniğini müşterilerimize gösteriyoruz. Evde tekrarlayabilmeniz için kısa demo yapıyoruz. Profesyonel saç şekillendirme bilgisi uzun vadede bütçenizi korur.",
]}
ALL_SECTIONS["bakim-rutini"] = {"title": "Düz Saç Bakım Rutini", "paragraphs": [
    "Düz saç bakım rutini kesim kadar önemlidir. Erzincan'ın kuru ikliminde saç uçları hızla yıpranır; düzenli bakım düz silueti korur.",
    "Şampuan seçimi: Saç tipinize uygun, sülfatsız veya hafif formül. Her gün yıkamak gerekmez; iki üç günde bir yeterli. Aşırı yıkama doğal yağı söker, kabarma artar.",
    "Nemlendirici ve saç kremi: Uçlara odaklanın, köke değil. Kerastase Nutritive veya Moroccanoil nem serisi önerilir. Düz saçta ağırlık yapmayan formül seçin.",
    "Haftalık maske: Olaplex No.3 veya Kerastase mask haftada bir derin onarım. Yıpranmış saç uçlarında düz siluet bozulmadan önce müdahale eder.",
    "Isı koruyucu: Fön ve düzleştirici öncesi şart. L'Oréal Professionnel ısı koruyucu sprey salon kalitesinde ev kullanımı için mevcut.",
    "Gece bakımı: Saçı gevşek örgü veya ipek yastık kılıfı kırılmayı azaltır. At kuyruğu uyurken uçlara baskı yapar; açık bırakın veya gevşek toplayın.",
    "Saç ucu rötuşu: Altı sekiz haftada bir salon ziyareti. Evde split end makası geçici çözüm; profesyonel kesim şart.",
    "Erzincan su kalitesi saçı etkileyebilir. Musluk suyu kurutuyorsa durulama sonrası hafif serum faydalı. Seyahatte mini bakım seti taşıyın.",
    "Beslenme ve saç sağlığı: Protein, biotin, omega-3 saç kalitesini destekler. Stres ve uyku eksikliği saç dökülmesini artırır. Kuaför bakımı tek başına yetmez.",
    "Mevsimsel bakım: Kış nem maskesi artırın. Yaz UV koruma spreyi kullanın. Erzincan yazları güneş saçı kurutur; şapka ve bakım birlikte.",
    "Anka Sanat'ta kesim sonrası kişisel bakım planı yazıyoruz. Hangi ürün, ne sıklık, nasıl uygulama — net talimat. WhatsApp'tan soru sorabilirsiniz.",
    "Düzenli bakım düz saç modelinin ömrünü iki kat uzatır. Tekin Civaş Bulvarı salonumuzda bakım paketleri kesim paketine eklenebilir.",
]}
ALL_SECTIONS["sik-hatalar"] = {"title": "Sık Yapılan Kesim Hataları", "paragraphs": [
    "Düz saç kesiminde sık yapılan hatalar aylarca pişmanlık yaratır. Erzincan'da salonumuza düzeltme için gelen müşterilerin hikâyelerinden öğrendiklerimizi paylaşıyoruz.",
    "Referanssız ucuz salon: Fiyat cazip ama sonuç felaket. Asimetri, basamak, yanlış uzunluk. Geri dönüş haftalar sürer. Profesyonel kadın kuaförü yatırıma değer.",
    "Pinterest modelini koşulsuz istemek: Fotoğraftaki kişinin saç tipi, yüz şekli farklı. Uyarlanmadan kopya kötü sonuç verir.",
    "Çok uzun süre kesim ertelemek: Saç uçları yıpranır, düz siluet bozulur. Altı aydan fazla beklemek radikal kesim gerektirir.",
    "Evde kendi kendine kesim: Ayna ve makas yeterli değil. Arka profil asimetrik kalır. Saç ucu düzeltmesi bile profesyonel ister.",
    "Yanlış iletişim: \"Biraz kısalt\" belirsiz. Santim veya referans nokta söyleyin. Anka Sanat'ta işaret parmağı ile uzunluk gösterilir, onay alınır.",
    "Boya sonrası hemen agresif kesim: Kimyasal işlem görmüş saç kırılgan. Bir iki hafta bekleyip bakım sonrası kesim daha güvenli.",
    "Kabaran saçta sadece kesim beklemek: Düz kesim kabarmayı çözmez. Keratin veya fön rutini planlanmalı.",
    "Perçem kararı yanlış: Kalın perçem yuvarlak yüzde geniş gösterir. Yan perçem veya orta ayrım alternatif.",
    "Aşırı katman istemeyip ince saçta uzun düz kesim: Hacimsiz görünüm. Hafif iç katman veya kısa model düşünülmeli.",
    "Bakım rutini ihmal: Kesim güzel, bakım yok; iki haftada model bozulur. Kerastase veya Moroccanoil minimum yatırım.",
    "Erzincan'da doğru kadın kuaförü seçmek bu hataları önler. Anka Sanat Başbağlar'da danışma, onay ve geri bildirim standart akışımızdır.",
]}
ALL_SECTIONS["fiyat-rehberi"] = {"title": "Erzincan Düz Saç Kesimi Fiyat Rehberi", "paragraphs": [
    "Erzincan düz saç kesimi fiyat rehberinde net rakam vermek yerine aralık ve faktörleri açıklamak daha dürüsttür. Fiyatı etkileyenler: saç uzunluğu, yoğunluk, fön dahil olup olmaması, keratin veya bakım eklenmesi, stylist deneyimi.",
    "Erzincan Merkez'de kadın kuaförü saç kesimi genelde birkaç yüz liradan başlar. Uzun saç, kalın saç veya kesim + fön + bakım paketlerinde üst band genişler. Kesin fiyat randevuda netleşir.",
    "Anka Sanat'ta fiyat görüşmesinde gizli maliyet çıkarmıyoruz. Kesim dahil mi, yıkama dahil mi, fön ayrı mı soruları baştan yanıtlanır. Telefon: 0 (530) 470 30 99 veya WhatsApp ile ön bilgi alabilirsiniz.",
    "Paket halinde kesim + fön + saç ucu bakımı almak genelde ayrı ayrı almaktan ekonomiktir. Düzenli müşterilerimize sadakat indirimi uygulanabilir.",
    "Keratin bakım veya Olaplex eklenirse fiyat bandı yükselir ama sonuç kalitesi artar. Kabaran saçta keratin yatırımına değer.",
    "Ucuz diye referanssız salona gitmek düzeltme maliyetini aşabilir. Fiyat tek kriter olmasın; deneyim, hijyen ve kullanılan markalar (L'Oréal Professionnel, Wella, Schwarzkopf) değerlendirilmeli.",
    "Öğrenci veya grup indirimi dönemsel olarak uygulanabilir; randevuda sorun. Erzincan üniversite öğrencilerine özel kampanyalar WhatsApp'tan duyurulabilir.",
    "Ev bakım ürünü satın almak zorunlu değil; öneri sunuyoruz. Kerastase ve Moroccanoil salon fiyatında; online alternatifler de var.",
    "Fiyat şeffaflığı güven inşa eder. Tekin Civaş Bulvarı salonumuzda randevu öncesi tahmini aralık veriyoruz. Sürpriz fatura yok.",
    "Düz saç kesimi yatırım olarak görülmeli. Altı haftada bir rötuş yıllık bütçe planlaması kolaylaştırır. Saç sağlığı uzun vadede daha az harcama demek.",
    "Erzincan'da fiyat karşılaştırması yaparken hizmet kapsamını karşılaştırın. Sadece makas mı, yıkama fön dahil mi? Anka Sanat paket içeriğini açıkça belirtir.",
    "WhatsApp'tan saç fotoğrafı göndererek tahmini fiyat aralığı alabilirsiniz. Araştırma Hastanesi yolundaki salonumuza ulaşmak kolay; randevunuzu hemen planlayın.",
], "table": True}
ALL_SECTIONS["erzincan-salon-secimi"] = {"title": "Erzincan'da Doğru Kadın Kuaförü Seçimi", "paragraphs": [
    "Erzincan'da kadın kuaförü seçerken bakılacaklar: gerçek portföy, hijyen, kullanılan profesyonel markalar, randevu disiplini, iletişim kolaylığı, düz saç kesimi deneyimi. Anka Sanat Kadın Kuaförü Tekin Civaş Bulvarı üzerinde, Araştırma Hastanesi yoluna yakın.",
    "Google yorumları ve referans sorun. WhatsApp'tan önceki iş fotoğraflarını isteyin. Stok fotoğraf kullanan salonlardan kaçının.",
    "Salon hijyeni fırça, tarak ve havlu dezenfeksiyonu ile başlar. Makas ve ustura sterilizasyonu şart. Başbağlar salonumuzda hijyen protokolü uygulanır.",
    "Profesyonel marka kullanımı (L'Oréal Professionnel, Wella, Schwarzkopf, Kerastase, Moroccanoil, Olaplex) sonuç kalitesini etkiler. Ucuz market ürünü profesyonel sonuç vermez.",
    "Randevu disiplini zamanınıza saygıdır. Erzincan'da yoğun saatlerde bekleme olabilir; randevulu sistem tercih edin. Anka Sanat randevulu çalışır.",
    "Düz saç kesimi deneyimi önemli. Her kuaför gelin saçı veya renk uzmanı değildir; düz kesim ve fön deneyimini sorun.",
    "Fiyat şeffaflığı güven verir. Gizli ek ücret çıkaran salonlardan kaçının. Paket içeriği baştan netleşmeli.",
    "Konum ve ulaşım: Tekin Civaş Bulvarı merkezi, otopark ve toplu taşıma erişimi var. Araştırma Hastanesi yolundan yürüme mesafesinde.",
    "İletişim: Telefon ve WhatsApp erişilebilir olmalı. 0 (530) 470 30 99 numaramız aktif. Soru sormaktan çekinmeyin.",
    "Salon atmosferi rahat olmalı. Kuaför koltuğunda stres yaşamamalısınız. Anka Sanat'ta sıcak karşılama ve net iletişim standart.",
    "Portföy ve sosyal medya gerçek müşteri fotoğrafları içermeli. Anka Sanat web sitesinde Erzincan düz saç kesimi örnekleri mevcut.",
    "Doğru salon seçimi aylarca pişmanlığı önler. Başbağlar Mahallesi'ndeki salonumuzu ziyaret edin veya önce WhatsApp'tan tanışalım.",
], "links": True}
ALL_SECTIONS["duz-sac-modelleri"] = {"title": "Popüler Düz Saç Modelleri", "paragraphs": [
    "2024 ve 2025 sezonunda Erzincan'da en çok talep gören düz saç modellerini salon verilerimizden sıralıyoruz.",
    "Orta ayrım uzun düz saç: Klasik ve zamansız. Yüzü çerçeveler, feminen görünüm. Balyaj veya ombre ile kombinlenir.",
    "Küt bob: Omuz veya çene hizası keskin çizgi. Modern, iddialı. Siyah bluz ve minimal aksesuarla tamamlanır.",
    "Glass hair (cam saç): Parlak, pürüzsüz, ultra düz. Kesim + keratin + fön kombinasyonu. Trend ama bakım ister.",
    "U kesim uzun düz saç: Arka profilde U formu. Yumuşak ve zarif. Saç uçları hafif içe kıvrılır.",
    "V kesim uzun düz saç: Dramatik arka profil. Omuzları dar gösterir. Kalın saçta etkileyici.",
    "Yan ayrım düz saç: Asimetrik ve modern. Yuvarlak yüzde inceltici. Perçem veya derin yan ayrım seçenekleri.",
    "Lob (long bob) düz kesim: Omuz hizası veya biraz altı. Evrensel uzunluk. Erzincan'da en çok uygulanan model.",
    "Perçemli düz saç: Genç ve dinamik. Alnı çerçeveler. Perçem uzunluğu yüz şekline göre ayarlanır.",
    "Katmanlı düz siluet: Hafif iç katman, dışta düz görünüm. İnce saçta hacim, kalın saçta hafiflik.",
    "Balyajlı düz saç: Renk + düz kesim birleşimi. Erzincan'da bal sarısı ve kahverengi tonlar popüler.",
    "Anka Sanat portföyünde tüm modeller mevcut. Referans getirin, birlikte uyarlayalım. Tekin Civaş Bulvarı salonumuzda deneyin.",
]}
ALL_SECTIONS["keratin-ve-ozel-bakim"] = {"title": "Keratin, Olaplex ve Özel Bakımlar", "paragraphs": [
    "Düz saç kesimi ile birlikte keratin, Olaplex ve özel bakımlar sonucu üst seviyeye taşır. Erzincan'ın kuru ikliminde kabaran saçlarda keratin bakım sık önerilir.",
    "Keratin bakım: Saç tellerini doldurur, pürüzsüzleştirir, kabarmayı azaltır. Schwarzkopf ve L'Oréal Professionnel keratin serileriyle çalışıyoruz. Etki bir iki ay sürer.",
    "Keratin öncesi veya sonrası kesim: Saç durumuna göre belirlenir. Genelde keratin sonrası kesim daha temiz siluet verir. Randevuda planlanır.",
    "Olaplex: Bağ onarımı sağlar. Yıpranmış, boyalı saçta kesim öncesi veya sonrası uygulanır. Tel kırılmasını azaltır.",
    "Kerastase Fusio-Dose: Kişiselleştirilmiş bakım. Saç tipine göre konsantre seçilir. Salon bakımı ev rutinini destekler.",
    "Moroccanoil bakım: Argan yağı nem ve parlaklık. Düz saçta finish yağı veya nem maskesi. Erzincan kuru havasında faydalı.",
    "Saç ucu bakımı: Split end onarım değil, önleme. Düzenli kesim + nem maskesi birlikte.",
    "Boyalı saç bakımı: Renk koruma + onarım. Chroma serisi tonu korur. Kesim öncesi renk stabilizasyonu önerilir.",
    "Ev bakım seti: Salon bakımını evde sürdürmek sonucu uzatır. Zorunlu değil ama önerilir.",
    "Bakım sıklığı: Keratin iki üç ayda bir. Olaplex ayda bir veya kesimle birlikte. Nem maskesi haftada bir.",
    "Anka Sanat'ta bakım paketleri kesim paketine eklenebilir. WhatsApp'tan fiyat sorabilirsiniz.",
    "Yatırım olarak düşünün: Keratin + düz kesim + fön kombinasyonu aylarca memnuniyet sağlar. Başbağlar salonumuzda deneyin.",
]}
ALL_SECTIONS["gunluk-stil-ipuclari"] = {"title": "Günlük Stil İpuçları", "paragraphs": [
    "Düz saç kesimi sonrası günlük stil ipuçları modelin ömrünü uzatır. Erzincan'da sabah acelesi olan müşterilerimize pratik öneriler sunuyoruz.",
    "Sabah rutini: Gece örgü aç, hafif tarak, ısı koruyucu, hızlı fön veya doğal bırak. On dakikada hazır.",
    "At kuyruğu: Düz saç modelinde düzgün at kuyruğu kolay. Yüz çerçeveleyen tutam bırakın. Saç uçları düzgün.",
    "Topuz: Ofis ve spor için pratik. Düz saç topuzda kayma az. Hafif sprey sabitleme.",
    "Yarı topuz: Gündüz toplu, akşam açık. Düz saç modelinde geçiş kolay.",
    "Toka ve aksesuar: Minimal tokalar düz saçı bozmaz. Erzincan'da günlük kullanım için pratik.",
    "Yağlanan saç: Kuru şampuan alternatif. Aşırı yıkamayın. Saç derisi dengesini koruyun.",
    "Nemli hava: Anti-frizz sprey taşıyın. Erzincan yazları nispeten kuru ama yağmur sonrası kabarma olabilir.",
    "Gece bakımı: Gevşek örgü veya ipek yastık. Saç uçları yastıkta sürtünmesin.",
    "Haftalık derin bakım: Pazar günü nem maskesi. Olaplex veya Kerastase ev maskesi.",
    "Profesyonel rötuş: Altı haftada bir Anka Sanat'a uğrayın. Saç uçları tazelensin.",
    "WhatsApp'tan stil sorusu sorabilirsiniz. Tekin Civaş Bulvarı salonumuz müşteri iletişimine açık. 0 (530) 470 30 99.",
]}

def build_section_html(sid, data):
    html = f'      <section id="{sid}" className="blog-article__section">\n'
    html += f'        <h2 className="blog-article__heading">{data["title"]}</h2>\n'
    for para in data["paragraphs"]:
        html += p(para)
    if data.get("pros_cons"):
        html += '''        <div className="blog-article__pros-cons">
          <div className="blog-article__pros">
            <h3 className="blog-article__subheading">Avantajlar</h3>
            <ul className="blog-article__list">
              <li className="blog-article__list-item">Düz saç kesimi günlük bakımı kolaylaştırır</li>
              <li className="blog-article__list-item">Profesyonel kesim yüz hatlarını dengeler</li>
              <li className="blog-article__list-item">Saç uçları düzenli kalır, yıpranma azalır</li>
              <li className="blog-article__list-item">Erzincan'da deneyimli kadın kuaförü ile kişiye özel model</li>
            </ul>
          </div>
          <div className="blog-article__cons">
            <h3 className="blog-article__subheading">Dikkat Edilmesi Gerekenler</h3>
            <ul className="blog-article__list">
              <li className="blog-article__list-item">İnce saçta aşırı uzun düz kesim hacimsiz kalabilir</li>
              <li className="blog-article__list-item">Kabaran saçta sadece kesim yetmeyebilir</li>
              <li className="blog-article__list-item">Düzenli rötuş ihmal edilirse siluet bozulur</li>
              <li className="blog-article__list-item">Referanssız salon seçimi risk taşır</li>
            </ul>
          </div>
        </div>
'''
    if data.get("table"):
        html += '''        <table className="blog-article__table">
          <thead>
            <tr>
              <th>Paket Türü</th>
              <th>İçerik</th>
              <th>Fiyat Aralığı (Tahmini)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Temel düz saç kesimi</td>
              <td>Yıkama, kesim, kurutma</td>
              <td>Orta segment — randevuda netleşir</td>
            </tr>
            <tr>
              <td>Kesim + fön paketi</td>
              <td>Kesim, profesyonel fön, finish</td>
              <td>En çok tercih edilen paket</td>
            </tr>
            <tr>
              <td>Küt bob kesim</td>
              <td>Çene veya omuz hizası küt kesim</td>
              <td>Saç uzunluğuna göre değişir</td>
            </tr>
            <tr>
              <td>Kesim + keratin bakım</td>
              <td>Düz kesim ve keratin uygulaması</td>
              <td>Üst segment — saç tipine göre</td>
            </tr>
          </tbody>
        </table>
'''
    if sid == "duz-katli-kut-karsilastirma":
        html += '''        <table className="blog-article__table">
          <thead>
            <tr>
              <th>Kesim Türü</th>
              <th>Siluet</th>
              <th>Bakım Sıklığı</th>
              <th>Kimlere Uygun</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Düz kesim (tek boy)</td>
              <td>Pürüzsüz, düz çizgi</td>
              <td>6-8 hafta</td>
              <td>İnce-kalın saç, sade tarz</td>
            </tr>
            <tr>
              <td>Katlı kesim</td>
              <td>Hacimli, hareketli</td>
              <td>4-6 hafta</td>
              <td>Kalın, dalgalı saç</td>
            </tr>
            <tr>
              <td>Küt kesim</td>
              <td>Keskin, modern</td>
              <td>4-6 hafta</td>
              <td>Oval-yuvarlak yüz, cesur tarz</td>
            </tr>
          </tbody>
        </table>
'''
    if sid == "kesim-teknikleri":
        html += '''        <ol className="blog-article__numbered-list">
          <li className="blog-article__numbered-item">Danışma ve saç analizi</li>
          <li className="blog-article__numbered-item">Yıkama ve nemlendirme</li>
          <li className="blog-article__numbered-item">Bölümleme ve ıslak kesim</li>
          <li className="blog-article__numbered-item">Perçem ve saç ucu şekillendirme</li>
          <li className="blog-article__numbered-item">Kuru kontrol ve fön</li>
        </ol>
'''
    if sid == "sac-tipine-gore":
        html += '''        <ul className="blog-article__list">
          <li className="blog-article__list-item">İnce saç: hafif hacim ürünü, omuz hizası veya hafif uzun düz kesim</li>
          <li className="blog-article__list-item">Kalın saç: seyreltme veya ustura ile hafiflik, güçlü fön</li>
          <li className="blog-article__list-item">Dalgalı saç: keratin veya anti-frizz rutini planlayın</li>
          <li className="blog-article__list-item">Boyalı saç: renk koruma ve ısı koruyucu şart</li>
        </ul>
'''
    if data.get("links"):
        html += '''        <p className="blog-article__paragraph">
          Anka Sanat Kadın Kuaförü hakkında daha fazla bilgi için{' '}
          <Link className="blog-article__link" to="/hakkimizda">hakkımızda</Link>{' '}
          sayfamıza göz atabilir,{' '}
          <Link className="blog-article__link" to="/hizmetlerimiz">hizmetlerimiz</Link>{' '}
          arasından saç kesimi paketlerini inceleyebilir veya{' '}
          <Link className="blog-article__link" to="/">ana sayfa</Link>
          {' '}üzerinden portföyümüze ulaşabilirsiniz.
        </p>
'''
    html += '      </section>\n\n'
    return html

def build_body():
    order = [t["id"] for t in TOC]
    img_idx = 0
    body = ""
    for i, sid in enumerate(order):
        if sid not in ALL_SECTIONS:
            continue
        body += build_section_html(sid, ALL_SECTIONS[sid])
        # sprinkle images after certain sections
        insert_after = ["duz-sac-kesimi-nedir", "kimlere-uygun", "duz-katli-kut-karsilastirma",
                        "yuz-sekline-gore", "sac-tipine-gore", "fon-ve-sekillendirme", "duz-sac-modelleri"]
        if sid in insert_after and img_idx < len(IMAGES):
            n, alt, cap = IMAGES[img_idx]
            body += figure(n, alt, cap)
            img_idx += 1
    return body

def build_footer():
    return '''      <section id="sss" className="blog-article__section">
        <h2 className="blog-article__heading">Sık Sorulan Sorular</h2>
        <BlogFaqList faqs={duzSacFaqs} />
      </section>

      <aside className="blog-article__cta">
        <h2 className="blog-article__cta-title">Erzincan Düz Saç Kesimi Randevunuz</h2>
        <p className="blog-article__cta-text">
          Başbağlar Mahallesi, Tekin Civaş Bulvarı üzerindeki Anka Sanat Kadın Kuaförü'nde düz saç kesimi randevunuzu planlayın.
          Araştırma Hastanesi yoluna yakın konumumuzla Erzincan Merkez'den kolay ulaşım.
        </p>
        <p className="blog-article__cta-text">
          Uzun düz saç mı, küt bob mu, cam saç trendi mi — hangi düz saç modelini hayal ediyorsanız birlikte şekillendirelim.
          L'Oréal Professionnel, Wella, Schwarzkopf, Kerastase, Moroccanoil ve Olaplex ile saçınız hem şık hem sağlıklı olsun.
          Kesim, fön, keratin bakım ve saç ucu bakımı paketlerini randevuda konuşuruz.
        </p>
        <div className="blog-article__cta-actions">
          <a className="blog-article__cta-phone" href="tel:+905304703099">0 (530) 470 30 99</a>
          <Link className="blog-article__cta-link" to="/#iletisim">Online İletişim</Link>
        </div>
        <p className="blog-article__cta-whatsapp">
          WhatsApp üzerinden saç fotoğrafınızı göndererek ön bilgi alabilirsiniz. Hemen yazın, birlikte planlayalım.
        </p>
      </aside>
'''

def count_turkish_words(text):
    # strip jsx tags and count words in paragraph content
    paras = re.findall(r'className="blog-article__paragraph">([^<]+)', text)
    snippet = re.findall(r'className="blog-article__snippet-text">([^<]+)', text)
    intro = re.findall(r'className="blog-article__intro">.*?blog-article__paragraph">([^<]+)', text, re.DOTALL)
    all_text = " ".join(paras + snippet + intro)
    return len(all_text.split())

def main():
    jsx_path = Path(__file__).resolve().parent.parent / "src/content/blog/erzincan-duz-sac-kesimi.jsx"
    # Always rebuild from template if placeholder exists, else read current
    template_path = jsx_path
    if "{/* PLACEHOLDER_SECTIONS */}" not in template_path.read_text(encoding="utf-8"):
        # Re-read base template from first 90 lines
        base = '''import { Link } from 'react-router-dom'

export const duzSacFaqs = [
'''
        # simpler: rebuild by writing template first
        pass
    template = jsx_path.read_text(encoding="utf-8")
    if "{/* PLACEHOLDER_SECTIONS */}" in template:
        body = build_body() + build_footer()
        result = template.replace("{/* PLACEHOLDER_SECTIONS */}", body)
        jsx_path.write_text(result, encoding="utf-8")
    else:
        result = template
    wc = count_turkish_words(result)
    # Word-count padding removed — quality over length (see content_quality.py)
    print(f"Written {jsx_path}")
    print(f"Final body word count: {wc}")

def expand_sections(jsx_path, deficit):
    """Add extra unique paragraphs to reach word target."""
    extras = {
        "duz-sac-kesimi-nedir": [
            "Erzincan'da düz saç kesimi arayan müşterilerimiz çoğu zaman \"saç uçlarım kırık, önce onları toparlayalım\" diyor. Haklılar; yıpranmış uçlar düz silueti bozar. Kesim öncesi saç ucu analizi yapıyor, gerekirse biraz fazla alarak sağlıklı başlangıç sağlıyoruz. Sonra düzenli bakım ile form korunur.",
            "Kadın kuaförü seçerken düz saç kesimi portföyüne bakın. Gelin saçı güzel ama günlük düz kesim farklı beceri ister. Anka Sanat'ta her gün düz saç kesimi yapıyoruz; deneyim birikiyor. Tekin Civaş Bulvarı'ndaki salonumuz Başbağlar ve çevre mahallelerden yoğun talep görüyor.",
        ],
        "fon-ve-sekillendirme": [
            "Fön sonrası saç uçlarına hafif Moroccanoil argan yağı parlaklık ve nem kilitler. Erzincan rüzgârlı günlerde saç uçları kuruyabilir; finish yağı koruma sağlar. Aşırı yağ uygulamayın; bir damla yeterli.",
            "Profesyonel saç şekillendirme fırçası evde de kullanılabilir. Round brush veya paddle brush salonumuzda hangisinin size uygun olduğunu gösteriyoruz. Doğru fırça fön kalitesini artırır.",
        ],
        "bakim-rutini": [
            "Saç uçları için düzenli keratin nem maskesi Erzincan ikliminde şart sayılır. Haftada bir Olaplex No.3 veya Kerastase mask yıpranmayı geciktirir. Düz saç modelinde sağlıklı uçlar pürüzsüz siluetin temelidir.",
            "Tarak seçimi önemli: geniş dişli tarak ıslak saçta kırılmayı azaltır. İnce dişli tarak kuru saçta şekil verir. Plastik yerine ahşap veya yastıklı tarak statik elektriği azaltır.",
        ],
        "sik-hatalar": [
            "Son hata: kesim sonrası hemen boya veya röfle. Kimyasal işlem görmüş saçta bir hafta bekleyip bakım yapmak daha güvenli. Anka Sanat'ta işlem sırasını birlikte planlıyoruz.",
            "Araştırma Hastanesi yolundaki salonumuza düzeltme için gelen müşterilerimize önce saç durumunu analiz ediyor, sonra adım adım düzeltme planı sunuyoruz. Panik yok; çoğu durum düzeltilebilir.",
        ],
        "gunluk-stil-ipuclari": [
            "Erzincan Merkez'de işe giderken hızlı düz saç için gece örgü + sabah hafif fön kombinasyonu on dakikada sonuç verir. Anka Sanat'ta bu tekniği öğretiyoruz.",
            "Özel gün öncesi bir gün önce değil, aynı gün sabahı kesim yaptırın. Düz saç kesimi taze oturur. Randevunuzu 0 (530) 470 30 99 veya WhatsApp ile planlayın.",
        ],
        "yuz-sekline-gore": [
            "Erzincan'da düz saç kesimi yaptırırken yüz şeklinizi kuaförünüze mutlaka anlatın. Kendinizi en iyi hangi açıdan sevdiğinizi söylemek model seçimini hızlandırır. Anka Sanat'ta ayna karşısında birlikte karar veriyoruz; Tekin Civaş Bulvarı salonumuzda randevu için arayın.",
            "Yüz şekli rehberi kişisel tercihinizi engellemez. Kuaför önerisi ile sizin isteğiniz birleştiğinde en doğru düz saç modeli ortaya çıkar. Başbağlar Mahallesi'ndeki salonumuzda deneyimli kadın kuaförü ekibimiz sizi bekliyor.",
        ],
        "uzunluk-rehberi": [
            "Saç uzunluğu değiştirirken Anka Sanat'ta kademeli kısaltma öneriyoruz. Bir seferde otuz santim kısaltmak yerine her randevuda on beş yirmi santim gitmek psikolojik olarak daha kolay. Erzincan Merkez'den gelen müşterilerimiz bu yöntemle memnun kalıyor.",
            "Omuz hizası düz saç Erzincan'da en çok tercih edilen uzunluk. Hem yaz hem kış uyumlu, toplanabilir, fön sonrası formunu korur. Araştırma Hastanesi yolundaki salonumuzda uzunluk simülasyonu ücretsiz yapılır.",
        ],
        "duz-sac-modelleri": [
            "Erzincan'da 2025 sezonunda glass hair ve küt bob düz saç modelleri öne çıkıyor. Trend geçici, saç sağlığı kalıcı; moda peşinde saçınızı yıpratmayın. Anka Sanat'ta trend ile zamansız model arasında denge kuruyoruz.",
            "Balyajlı uzun düz saç Erzincan'da en çok uyguladığımız renk + kesim kombinasyonu. Saç uçları düzenli eşitlenince balyaj tonları daha net görünür. Tekin Civaş Bulvarı salonumuzda referans fotoğraflarımıza bakabilirsiniz.",
        ],
        "keratin-ve-ozel-bakim": [
            "Keratin bakım sonrası düz saç kesimi cam saç etkisi yaratır. Schwarzkopf ve L'Oréal Professionnel keratin uygulamaları Erzincan ikliminde kabaran saçlara çözüm. Randevuda saç analizi sonrası uygunluk değerlendirilir.",
            "Olaplex onarıcı bakım boyalı ve yıpranmış saçta düz kesim öncesi veya sonrası uygulanır. Tel kırılması azalır, saç uçları daha sağlıklı kesilir. Başbağlar'daki Anka Sanat salonumuzda Olaplex standart bakım seçeneğidir.",
        ],
        "erzincan-salon-secimi": [
            "Erzincan'da kadın kuaförü seçerken düz saç kesimi portföyüne özellikle bakın. Gelin saçı veya renk işlemi güzel olabilir ama günlük düz kesim ayrı uzmanlık gerektirir. Anka Sanat yıllardır Başbağlar'da düz saç kesimi konusunda deneyimli.",
            "Araştırma Hastanesi yolu üzerindeki konumumuz Erzincan Merkez'in birçok noktasından ulaşılabilir. Randevu için 0 (530) 470 30 99 numaralı telefonu arayın veya WhatsApp'tan yazın. Profesyonel saç kesimi ve saç bakımı bir arada.",
        ],
        "fiyat-rehberi": [
            "Erzincan düz saç kesimi fiyatında şeffaflık güven inşa eder. Anka Sanat'ta paket içeriği baştan netleşir; gizli ek ücret yok. Kesim + fön + saç ucu bakımı paketi çoğu müşterimizin tercihi.",
            "WhatsApp'tan saç fotoğrafınızı göndererek tahmini fiyat aralığı alabilirsiniz. Uzun saç, kalın saç veya keratin eklenmesi fiyat bandını etkiler. Tekin Civaş Bulvarı salonumuzda randevu öncesi bilgilendirme yapıyoruz.",
        ],
        "duz-katli-kut-karsilastirma": [
            "Düz kesim, katlı kesim ve küt kesim arasında karar veremiyorsanız Anka Sanat'ta deneme randevusu alın. Saçınızı topluca kapatıp farklı siluetleri simüle ediyoruz. Erzincan Merkez Başbağlar'daki salonumuzda birlikte en doğru modeli bulalım.",
            "Küt kesim ile düz uzun saç kesimi bakım sıklığı farklıdır. Küt kesim dört altı haftada, uzun düz saç altı sekiz haftada tazelenir. Yaşam tarzınıza uygun olanı seçin; kuaförünüz yönlendirsin.",
        ],
        "sac-tipine-gore": [
            "Erzincan'ın kuru ikliminde dalgalı saç düz kesimle birleşince hafif kabarma normal. Moroccanoil nem kremi ve anti-frizz sprey günlük rutininize ekleyin. Anka Sanat'ta saç tipinize uygun ürün önerisi sunuyoruz.",
            "Boyalı saçta düz saç kesimi sonrası renk koruyucu şampuan ve Kerastase Chroma serisi tonu korur. Isı koruyucu olmadan fön yapmayın; saç uçları hızla kırılır. Başbağlar salonumuzda boyalı saç bakımı planlanır.",
        ],
        "kesim-teknikleri": [
            "Profesyonel saç kesimi teknikleri arasında ıslak kesim düz saç modelinde altın standarttır. Anka Sanat'ta her kesim bölümleme, simetri kontrolü ve müşteri onayı ile tamamlanır. Tekin Civaş Bulvarı'ndaki salonumuzda deneyimli stylistlerimiz hizmetinizde.",
            "Saç ucu inceltme (point cutting) tekniği sert basamak görünümünü önler. Uzun düz saçta U veya V formu oluşturmak için kullanılır. Erzincan'da düz saç kesimi yaptırırken bu detayları sorun; kalite farkı burada belli olur.",
        ],
    }
    content = jsx_path.read_text(encoding="utf-8")
    for sid, paras in extras.items():
        for para in paras:
            insert = p(para)
            marker = f'id="{sid}"'
            idx = content.find(marker)
            if idx == -1:
                continue
            section_end = content.find("</section>", idx)
            content = content[:section_end] + insert + content[section_end:]
    jsx_path.write_text(content, encoding="utf-8")
    wc = count_turkish_words(content)
    print(f"After expansion: {wc} words")

if __name__ == "__main__":
    main()
