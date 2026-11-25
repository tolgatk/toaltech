import type { Post } from "./posts";

/** Hizmet sayfalarını destekleyen rehber yazıları (fiyat, izin, "nedir" aramaları). */
export const guidePosts: Post[] = [
  {
    slug: "drone-cekimi-fiyatlari-2026",
    title: "Drone Çekimi Fiyatları 2026: İstanbul'da Ne Kadar?",
    h1: "Drone Çekimi Fiyatları 2026",
    description: "2026'da İstanbul'da drone çekimi ne kadar? Piyasada ilan edilen fiyat aralıkları, fiyatı değiştiren 7 etken ve teklif alırken sorulacak 8 soru.",
    date: "2026-11-10",
    hub: "/drone-cekimi",
    sections: [
      {
        h2: "Kısa cevap",
        p: [
          "Kasım 2026 itibarıyla İstanbul'da ilan edilen drone çekimi fiyatları çok geniş bir aralıkta: hizmet pazaryerlerinde kısa çekimler için ortalama 4.000 - 12.000 TL görülürken, prodüksiyon şirketlerinin yarım günlük kurumsal paketleri 10.000 TL ile 50.000 TL arasında, tam günlük ve kurgulu tanıtım filmi paketleri bunun üzerinde ilan ediliyor. Fark; çekim süresi, izin gerekliliği, ekipman ve kurgu kapsamından kaynaklanıyor.",
          "Bunlar piyasada herkese açık ilan edilen rakamlardan derlenmiş bir gözlemdir, ToalTech'in fiyat listesi değildir. Kendi teklifimizi çekim noktanıza ve ihtiyacınıza göre aynı gün veriyoruz.",
        ],
      },
      {
        h2: "Fiyatı değiştiren 7 etken",
        p: ["Aynı gün iki farklı firmadan aldığınız tekliflerin birbirinin üç katı olması şaşırtıcı değildir; çünkü çoğu zaman aynı işi fiyatlamıyorlar."],
        list: [
          "Çekim süresi: tek lokasyonda bir-iki saat, yarım gün ya da tam gün",
          "Lokasyon ve izin: izne tabi bölgelerde başvuru ve planlama emeği eklenir",
          "Ekipman: standart kameralı drone, FPV drone ya da sinema sınıfı araç",
          "Ekip: tek pilot ya da pilot ve kameraman",
          "Kurgu: ham görüntü, kısa Reels ya da müzikli ve yazılı tanıtım filmi",
          "Teslim adedi: kaç video, kaç format, kaç fotoğraf",
          "Kullanım hakkı ve tekrar: reklamda kullanım, aylık düzenli çekim indirimi",
        ],
      },
      {
        h2: "Fiyata genellikle dahil olan ve olmayanlar",
        p: [
          "Teklifleri karşılaştırırken toplam rakama değil, kalemlere bakın. Dahil olanlar çoğunlukla: çekim, temel renk düzenlemesi ve bir adet kurgulanmış video. Ayrı fiyatlanabilenler: izin başvurusu, ek kurgu versiyonları (dikey, kısa, reklam kesiti), ham görüntülerin teslimi, İstanbul dışı yol masrafı, seslendirme ve lisanslı müzik.",
          "Hava koşulu nedeniyle ertelemenin ücretli olup olmadığını mutlaka sorun. Biz ek ücret almadan uygun ilk güne erteliyoruz.",
        ],
      },
      {
        h2: "Çekim türüne göre ne beklemeli?",
        p: [
          "Emlak ve arsa çekimleri en kısa işlerdir: tek lokasyon, kısa uçuş, birkaç fotoğraf ve bir dakikalık video. Şantiye takibinde çekim başı maliyet düşer çünkü aynı plan her ay tekrarlanır. Otel, restoran ve tesis tanıtımlarında gündüz ve gece ayrı çekildiği için süre uzar. Etkinlik çekimlerinde kalabalık üzerinde uçuş kuralları planlamayı zorlaştırır. FPV ile iç mekân çekimi ayrı bir pilotluk ve hazırlık gerektirdiği için ayrıca fiyatlanır.",
        ],
      },
      {
        h2: "Teklif alırken sorulacak 8 soru",
        p: ["Bu sorulara net cevap alamıyorsanız teklif karşılaştırılabilir değildir."],
        list: [
          "Uçuş için gereken belge ve izinler tamam mı?",
          "Çekim noktası izne tabi mi, süreç nasıl işleyecek?",
          "Fiyata kaç saatlik çekim dahil?",
          "Kurgu dahil mi, kaç versiyon teslim edilecek?",
          "Dikey (Reels) versiyon ayrıca ücretli mi?",
          "Ham görüntüleri alabiliyor muyum?",
          "Hava uygun olmazsa erteleme ücretli mi?",
          "Teslim süresi kaç iş günü?",
        ],
      },
      {
        h2: "Ucuz teklifte dikkat edilecekler",
        p: [
          "Çok düşük fiyatlı tekliflerde genellikle üç şeyden biri eksiktir: lisans ve izin, kurgu ya da görüntü kalitesi. İzinsiz yapılan bir uçuşun sorumluluğu operatörde olsa da, çekimin yarıda kesilmesi ya da görüntülerin kullanılamaması sizin kaybınız olur.",
        ],
      },
    ],
    faq: [
      { q: "Drone çekimi saatlik mi, günlük mü fiyatlanır?", a: "İkisi de kullanılıyor. Kısa emlak ve arsa çekimleri çoğunlukla iş başı ya da saatlik, kurumsal tanıtım ve etkinlik çekimleri yarım gün ya da tam gün olarak fiyatlanır." },
      { q: "Drone çekimi fiyatına kurgu dahil mi?", a: "Firmaya göre değişir; bu yüzden teklifte kurgunun ve kaç versiyonun dahil olduğunu yazılı olarak isteyin. ToalTech tekliflerinde kurgu, renk düzenlemesi ve müzik dahildir." },
      { q: "Emlak için drone çekimi ne kadar sürer?", a: "Tek bir daire, villa ya da arsa için çekim genellikle bir-iki saat sürer; düzenlenmiş fotoğraf ve video birkaç iş günü içinde teslim edilir." },
    ],
  },
  {
    slug: "drone-cekimi-izni-nasil-alinir",
    title: "Drone Çekimi İzni Nasıl Alınır? 2026 Kuralları",
    h1: "Drone Çekimi İzni: 2026 Kuralları ve İstanbul'da Süreç",
    description: "2026'da yenilenen SHT-İHA talimatına göre drone çekimi izni: P1 lisansı, M0-M3 sınıfları, yeşil ve kırmızı bölgeler, İstanbul'da izne tabi alanlar.",
    date: "2026-08-25",
    updated: "2026-11-10",
    hub: "/drone-cekimi",
    sections: [
      {
        h2: "Kısa cevap",
        p: [
          "Türkiye'de ticari drone çekimi için pilotun en az P1 lisansına sahip olması, aracın kayıtlı olması ve uçulacak nokta yeşil bölge dışında kalıyorsa Sivil Havacılık Genel Müdürlüğü'nden (SHGM) uçuş izni alınması gerekir. Bu süreci çekimi yaptıran işletme değil, uçuşu yapan ekip yürütür.",
        ],
      },
      {
        h2: "2026'da ne değişti?",
        p: [
          "SHGM'nin 2026 yazında yürürlüğe giren yeni SHT-İHA talimatı, 2016'dan beri kullanılan İHA0, İHA1, İHA2, İHA3 sınıflandırmasını kaldırdı. Artık araç sınıfı ile pilot lisansı birbirinden ayrı tanımlanıyor.",
          "Mevcut pilot belgeleri için geçiş hükümleri var: eski İHA0 belgesi P0'a, İHA1 belgesi P1'e, İHA2 ve İHA3 belgeleri P2'ye karşılık geliyor. Talimat, tam uyum için 31 Temmuz 2027'ye kadar süre tanıyor ve yeni kayıt sistemi (İHATTYS) devreye girene kadar kayıt ve izin işlemlerinde eski usulün uygulanmasına izin veriyor.",
        ],
        list: [
          "Araç sınıfları: M0 (500 gr - 4 kg), M1 (4 - 25 kg), M2 (25 - 150 kg), M3 (150 kg üzeri)",
          "P0 lisansı: hobi amaçlı, gündüz, görerek uçuş; en fazla 120 metre yükseklik",
          "P1 lisansı: ticari uçuş; görerek, en fazla 120 metre yükseklik ve 3.000 metre uzaklık",
          "P2 lisansı: görüş hattı dışı uçuş ve kalabalık üzerinde uçuş gibi özel operasyonlar",
        ],
      },
      {
        h2: "Yeşil, kırmızı ve turuncu bölge ne demek?",
        p: [
          "Yeni düzende izin gerekip gerekmediğini SHGM'nin yayımladığı harita belirliyor. Yeşil bölgelerde, belirlenen irtifa ve şartlara uyulduğu sürece ayrıca operasyon izni gerekmiyor. Kırmızı bölgeler bir kurum tarafından uçuşa kapatılmış alanlar; burada hem o kurumun onayı hem SHGM izni aranıyor. Turuncu bölgeler ise o an başka biri adına izin ya da tahsis yapılmış alanları gösteriyor.",
          "Önemli nokta şu: yeşil olarak işaretlenmemiş her yer kısıtlanmış bölge sayılıyor ve SHGM izni gerektiriyor. Yani haritada renksiz görünen bir alan serbest demek değil.",
        ],
      },
      {
        h2: "İstanbul'da hangi alanlar izne tabi?",
        p: [
          "İstanbul'un büyük bölümü havalimanı yaklaşma hatları, askeri alanlar ve kamu binaları nedeniyle dikkat gerektiriyor. Resmî ve güncel durum her zaman SHGM haritasından kontrol edilmelidir; aşağıdaki alanlar pratikte en sık izin gerektiren yerlerdir.",
          "Kısıtlı bir noktadaysanız çoğu zaman birkaç yüz metre öteden, farklı bir açıyla eşdeğer bir çekim yapılabiliyor. Bu yüzden çekim noktasını önceden paylaşmanız planlamayı hızlandırır.",
        ],
        list: [
          "İstanbul Havalimanı çevresi (Arnavutköy)",
          "Sabiha Gökçen çevresi (Pendik, Tuzla, Kartal yönü)",
          "Atatürk Havalimanı sahası çevresi (Bakırköy, Bahçelievler, Küçükçekmece)",
          "Boğaz hattı, köprüler ve Tarihi Yarımada",
          "Askeri tesisler, kamu binaları, cezaevleri ve konsolosluk çevreleri",
        ],
      },
      {
        h2: "İzin ne kadar sürer?",
        p: [
          "Talimatta sabit bir süre yazmıyor; süre başvurunun yapıldığı bölgeye ve onay vermesi gereken kurumlara göre değişiyor. İzin gerektirmeyen noktalarda çekim birkaç gün içinde planlanabilir. İzne tabi noktalarda çekim tarihinden en az iki-üç hafta önce haber vermenizi öneriyoruz.",
        ],
      },
      {
        h2: "Kalabalık üzerinde ve gece uçuş",
        p: [
          "Konser, miting, festival gibi kalabalık üzerinde uçuş P2 lisansı kapsamındadır; P1 lisansıyla yapılamaz. Etkinlik çekimlerinde bu yüzden uçuş hattı kalabalığın üzerinden değil, kenarından planlanır.",
          "Gece uçuşu P1 lisansıyla, uygun ışık donanımı olan araçla mümkündür. Yağmurda ve kuvvetli rüzgârda uçuş yapılmaz; çekim uygun bir güne ertelenir.",
        ],
      },
      {
        h2: "İşletme olarak sizin sorumluluğunuz",
        p: [
          "Uçuş izni operatörün işidir. Sizden beklenen, çekilecek alanın size ait ya da kullanımınızda olduğunu teyit etmeniz ve site yönetimi, AVM yönetimi ya da komşu parsel sahibi gibi tarafların onayı gerekiyorsa bunu önceden almanızdır. Kişilerin tanınabilir şekilde göründüğü görüntülerde kişisel verilerin korunması kuralları da geçerlidir.",
        ],
      },
      {
        h2: "Kaynak",
        p: [
          "Bu yazı SHGM'nin yayımladığı SHT-İHA talimat metnine dayanılarak hazırlanmıştır. Mevzuat ve geçiş süreci değişebileceği için güncel ve bağlayıcı bilgi için SHGM'nin resmî sitesine bakın; yazı hukuki danışmanlık yerine geçmez.",
        ],
      },
    ],
    faq: [
      { q: "Ticari drone çekimi için hangi lisans gerekir?", a: "Görerek yapılan ticari uçuşlar için en az P1 lisansı gerekir. Eski İHA1 ticari pilot belgesi geçiş hükümlerine göre P1'e karşılık gelir." },
      { q: "500 gramın altındaki drone için izin gerekir mi?", a: "Talimat, tasarımı gereği 10 metre yarıçap ve 20 metre yüksekliği aşamayan oyuncak sınıfını (Basit İHA) lisans ve kayıttan muaf tutuyor. Bu tanıma girmeyen 500 gram altı araçlar M0 sınıfı kurallarına tabidir." },
      { q: "Drone ile en fazla kaç metre yükseğe çıkılabilir?", a: "P0 ve P1 lisanslarında sınır 120 metre yükseklik ve 3.000 metre yatay uzaklıktır. Bunun ötesi P2 lisansı ve ayrı izin gerektirir." },
    ],
  },
  {
    slug: "yazilim-danismanligi-nedir",
    title: "Yazılım Danışmanlığı Nedir? Ne Zaman Gerekir?",
    h1: "Yazılım Danışmanlığı Nedir, Ne İşe Yarar?",
    description: "Yazılım danışmanlığı nedir, ne zaman gerekir, sonunda elinize ne geçer? Hazır ve özel yazılım farkı, ücret modelleri, firma seçerken 7 kriter.",
    date: "2026-11-10",
    hub: "/yazilim-danismanligi",
    sections: [
      {
        h2: "Kısa cevap",
        p: [
          "Yazılım danışmanlığı, bir işletmenin yazılımla ilgili kararlarını teknik bir uzmanla birlikte vermesidir: neye ihtiyaç var, hazır bir ürün yeter mi, kime yaptırılmalı, kaça mal olur ve iş doğru ilerliyor mu. Danışman kod yazmak zorunda değildir; işi, yanlış yazılıma para harcanmasını önlemektir.",
        ],
      },
      {
        h2: "Yazılım danışmanı ne yapar, ne yapmaz?",
        p: [
          "Danışman ihtiyacı analiz eder, seçenekleri karşılaştırır, teknik şartname hazırlar, tedarikçi tekliflerini değerlendirir ve proje boyunca işin doğru yapılıp yapılmadığını denetler. Geliştirmeyi kendisi de yapabilir, başka bir firmaya da yaptırabilir.",
          "Danışmanın yapmaması gereken şey, ihtiyacı dinlemeden elindeki ürünü satmaktır. Bir ürünün bayisi olan firma danışman değil satıcıdır; bu ayrımı görüşmenin başında sormak gerekir.",
        ],
      },
      {
        h2: "Hangi durumlarda gerekir?",
        p: ["Her yazılım alımında danışmana gerek yoktur. Şu durumlarda ise danışmanlık ücreti kendini çoğu zaman hızla çıkarır:"],
        list: [
          "Birden fazla firmadan teklif aldınız ve fiyatlar arasında büyük fark var",
          "E-ticarete, mobil uygulamaya ya da özel bir yönetim paneline yatırım yapacaksınız",
          "Mevcut yazılımınız işinizi yavaşlatıyor ama değiştirmek riskli görünüyor",
          "Yarım kalmış ya da geciken bir projeniz var",
          "Muhasebe, e-ticaret ve kargo sistemleriniz arasında veri elle taşınıyor",
          "İçeride teknik karar verebilecek biri yok",
        ],
      },
      {
        h2: "Hazır yazılım mı, özel yazılım mı?",
        p: [
          "Randevu, ön muhasebe, stok ve standart e-ticaret gibi yaygın ihtiyaçlar için hazır ürünler çoğu zaman daha hızlı ve daha ucuzdur. Özel yazılım, iş yapış şekliniz hazır ürünlere sığmadığında ya da lisans ve uyarlama maliyeti özel geliştirmeyi geçtiğinde anlam kazanır.",
          "Pratik bir ölçü: süreci sizin gibi yürüten yüzlerce işletme varsa büyük ihtimalle hazır bir ürünü vardır. Rekabet avantajınız tam da o sürecin farklı işlemesinden geliyorsa özel yazılım düşünülür.",
        ],
      },
      {
        h2: "Danışmanlık sonunda elinize ne geçer?",
        p: ["İyi bir danışmanlık sözlü tavsiyeyle bitmez; karar vermenizi sağlayan belgeler bırakır."],
        list: [
          "İhtiyaç analizi: hangi süreç, kim kullanacak, hangi veriler",
          "Seçenek karşılaştırması: hazır ürün, uyarlama, özel geliştirme; her biri için maliyet, süre ve risk",
          "Teknik şartname: firmalara aynı kapsamda teklif verdirebileceğiniz belge",
          "Teklif karşılaştırma tablosu",
          "Yol haritası: önce ne yapılacak, sonra ne eklenecek",
        ],
      },
      {
        h2: "Ücret nasıl belirlenir?",
        p: [
          "Piyasada üç model yaygındır: saatlik ya da günlük (adam-gün) ücret, kapsamı belli sabit fiyatlı analiz paketi ve aylık düzenli danışmanlık. Küçük işletmeler için en öngörülebilir olanı, kapsamı ve teslim edilecek belgeleri baştan yazılı olan sabit fiyatlı analizdir.",
          "Ücreti işin büyüklüğü belirler: kaç süreç inceleniyor, kaç sistem birbirine bağlanacak ve danışman geliştirme sürecini de takip edecek mi.",
        ],
      },
      {
        h2: "Yazılım danışmanlık firması seçerken 7 kriter",
        p: ["İstanbul'da bu hizmeti veren çok sayıda firma var; aralarındaki fark çoğu zaman web sitesinden anlaşılmaz. Görüşmede şunlara bakın:"],
        list: [
          "Bağımsızlık: Belirli bir ürünün bayisi mi, komisyon alıyor mu?",
          "Benzer iş: Sizin ölçeğinizde ve sektörünüzde ne yaptılar, gösterebiliyorlar mı?",
          "Sade anlatım: Teknik konuyu sizin anlayacağınız dille anlatabiliyorlar mı?",
          "Yazılı kapsam: Ne teslim edileceği ve ne edilmeyeceği yazılı mı?",
          "Mülkiyet: Kaynak kod, alan adı ve hesaplar kimin adına olacak?",
          "Sonrası: Yayın sonrası bakım ve destek nasıl işliyor?",
          "Çıkış: Çalışmayı bırakırsanız sistem başka bir ekibe devredilebilir mi?",
        ],
      },
    ],
    faq: [
      { q: "Yazılım danışmanlığı ile yazılım geliştirme arasındaki fark nedir?", a: "Geliştirme yazılımın yapılmasıdır; danışmanlık neyin, nasıl ve kime yaptırılacağına karar verilmesidir. Aynı firma ikisini de yapabilir, ancak danışmanlık aşamasında önerinin ihtiyaca göre verilmesi gerekir." },
      { q: "Küçük işletmeler yazılım danışmanlığı alır mı?", a: "Evet. Web sitesi, e-ticaret, randevu ya da stok sistemi alacak küçük bir işletme için tek seferlik kısa bir analiz, yanlış ürüne yapılacak harcamadan çok daha ucuzdur." },
      { q: "Yazılım danışmanlığı uzaktan alınabilir mi?", a: "Evet, sürecin büyük bölümü online yürütülebilir. İlk analiz toplantısının işletmede yüz yüze yapılması, süreçlerin yerinde görülmesi açısından faydalıdır." },
    ],
  },
  {
    slug: "sosyal-medya-danismanligi-nedir",
    title: "Sosyal Medya Danışmanlığı Nedir? Yönetimden Farkı",
    h1: "Sosyal Medya Danışmanlığı Nedir?",
    description: "Sosyal medya danışmanlığı nedir, yönetimden farkı ne, danışman ne yapar ve ne teslim eder? Kimler için uygun, ücret neye göre belirlenir?",
    date: "2026-11-10",
    hub: "/sosyal-medya-danismanligi",
    sections: [
      {
        h2: "Kısa cevap",
        p: [
          "Sosyal medya danışmanlığı, hesaplarını kendi ekibiyle yürüten bir işletmenin strateji, içerik planı ve düzenli geri bildirim almasıdır. Danışman ne yapılacağını söyler ve sonucu takip eder; içeriği üretmek ve paylaşmak işletmenin ekibindedir. İçerik üretimi ve paylaşım da devrediliyorsa bunun adı sosyal medya yönetimidir.",
        ],
      },
      {
        h2: "Danışmanlık, yönetim, freelancer ve iç ekip farkı",
        p: ["Dört seçenek de aynı sorunu çözer ama maliyeti ve sizden istediği zaman farklıdır."],
        list: [
          "Danışmanlık: plan ve yön dışarıdan, uygulama sizde. En düşük maliyet; içeride zaman ayıracak biri şart.",
          "Ajans yönetimi: plan, çekim, kurgu, paylaşım ve rapor dışarıda. Sizden yalnızca onay ve çekim için zaman istenir.",
          "Freelancer: tek kişi; tasarım ya da paylaşımda iyi olabilir ama çekim, kurgu ve reklamı aynı anda taşıması zordur.",
          "İç ekip: en kontrollü seçenek; maaş, ekipman ve yönetim yükü en yüksek olan da budur.",
        ],
      },
      {
        h2: "Danışman ne yapar, ne yapmaz?",
        p: [
          "Danışman hesabı ve rakipleri denetler, hedef kitleyi ve mesajı tanımlar, aylık içerik takvimini ve çekim listesini hazırlar, ekibin ürettiği içeriklere yayın öncesi geri bildirim verir ve sonuçları her ay birlikte değerlendirir.",
          "Danışman günlük paylaşım yapmaz, yorumlara cevap vermez ve tasarım üretmez. Bunlar isteniyorsa hizmetin adı yönetimdir ve ücreti de farklıdır.",
        ],
      },
      {
        h2: "Ne teslim alırsınız?",
        p: ["Somut çıktı istemek hakkınızdır. Beklenmesi gerekenler:"],
        list: [
          "Hesap denetim raporu ve rakip karşılaştırması",
          "Hedef kitle ve mesaj tanımı",
          "Aylık içerik takvimi ve çekim listesi",
          "Reels ve hikâye için örnek senaryolar",
          "Reklam veriliyorsa kampanya yapısı ve bütçe önerisi",
          "Aylık değerlendirme toplantısı ve güncellenmiş plan",
        ],
      },
      {
        h2: "Kimler için uygun?",
        p: [
          "İçeride içerik üretebilecek biri olan, yeni açılan ve hesabını doğru kurmak isteyen, paylaşım yapıp sonuç alamayan ya da çalıştığı ajansı bağımsız bir gözle denetletmek isteyen işletmeler için uygundur. Kimsenin zaman ayıramadığı işletmelerde danışmanlık kâğıtta kalır; bu durumda yönetim daha doğru seçimdir.",
        ],
      },
      {
        h2: "Ücret neye göre belirlenir?",
        p: [
          "Tek seferlik denetim ve yol haritası ile aylık takipli danışmanlık ayrı fiyatlanır. Ücreti hesap ve platform sayısı, toplantı sıklığı, ekibe eğitim verilip verilmeyeceği ve reklam danışmanlığının dahil olup olmadığı belirler. Yönetim hizmetinin piyasa aralıkları için Sosyal Medya Yönetimi Fiyatları 2026 yazımıza bakabilirsiniz.",
        ],
      },
      {
        h2: "Dikkat edilmesi gereken işaretler",
        p: [
          "Takipçi sayısı garantisi verenlerden, hesabınızın şifresini isteyip yetkilendirme kullanmayanlardan, yazılı plan sunmayanlardan ve raporu yalnızca beğeni sayısıyla yapanlardan uzak durun. Hesaplar ve reklam hesabı her zaman işletmenin adına olmalıdır.",
        ],
      },
    ],
    faq: [
      { q: "Sosyal medya danışmanı içerik üretir mi?", a: "Hayır. Danışman planı, senaryoyu ve geri bildirimi verir; içeriği işletmenin ekibi üretir. İçerik üretimi de isteniyorsa sosyal medya yönetimi hizmeti alınır." },
      { q: "Danışmanlık ne kadar sürer?", a: "Tek seferlik denetim ve yol haritası bir-iki haftada tamamlanır. Aylık takipli danışmanlıkta sonuçları görmek için en az üç aylık bir dönem önerilir." },
      { q: "Danışmanlıktan yönetime geçilebilir mi?", a: "Evet. Plan hazır olduğu için geçiş kolaydır; aynı ekip çekim, kurgu ve paylaşımı da üstlenir." },
    ],
  },
  {
    slug: "emlak-icin-drone-cekimi",
    title: "Emlak İçin Drone Çekimi: İlanı Öne Çıkaran 7 Plan",
    h1: "Emlak İçin Drone Çekimi Rehberi",
    description: "Daire, villa, arsa ve konut projesi tanıtımında drone çekimi nasıl planlanır? Çekilmesi gereken 7 plan, en uygun saat, teslim formatları ve çekimden önce hazırlanacaklar.",
    date: "2026-11-25",
    hub: "/drone-cekimi",
    sections: [
      {
        h2: "Kısa cevap",
        p: [
          "Emlak tanıtımında drone çekimi, yerden çekilen fotoğrafın gösteremediği üç şeyi gösterir: mülkün gerçek büyüklüğünü, konumunu ve çevresini. Alıcı ana yola, sahile, okula ya da metroya mesafeyi tek planda görür. İyi bir emlak çekimi rastgele uçuş değildir; önceden belirlenmiş bir plan listesi, doğru saat ve ilan sitesi ile sosyal medya için ayrı formatlarda teslim gerektirir.",
          "Bu yazı çekimin nasıl planlanacağını anlatır. Uçuş kuralları ve izin süreci için drone çekimi izni rehberimize, fiyat tarafı için drone çekimi fiyatları yazımıza bakabilirsiniz.",
        ],
      },
      {
        h2: "Hangi mülklerde fark yaratır?",
        p: ["Her ilan için drone çekimi gerekmez. Havadan görüntü, mülkün değerinin bir kısmı konumdan ya da araziden geliyorsa işe yarar."],
        list: [
          "Villa ve müstakil ev: bahçe, havuz, otopark ve komşu parsellerle ilişki",
          "Arsa ve tarla: parsel sınırı, yola cephe, eğim ve çevredeki yapılaşma",
          "Konut projesi ve site: blokların yerleşimi, sosyal alanlar, peyzaj",
          "Deniz, göl ya da orman manzaralı daire: manzaranın gerçekten ne kadar açık olduğu",
          "Ticari mülk, depo ve fabrika: kapalı alan, yükleme sahası ve ana yola bağlantı",
        ],
      },
      {
        h2: "Çekilmesi gereken 7 plan",
        p: ["Çekimden önce plan listesi çıkarmak, sahada geçen süreyi kısaltır ve kurguda eksik görüntü kalmasını önler."],
        list: [
          "Geniş açılış planı: mülk ve çevresi tek karede",
          "Yaklaşma planı: uzaktan mülke doğru yavaş ilerleme",
          "Çevresinde tur: binanın dört cephesi kesintisiz",
          "Kuşbakışı plan: parselin sınırları ve yerleşim tam tepeden",
          "Konum planı: mülkten ana yola, sahile ya da merkeze doğru dönüş",
          "Detay planı: havuz, teras, bahçe ya da çatı",
          "Kapanış planı: mülkten yükselerek uzaklaşma",
        ],
      },
      {
        h2: "En uygun çekim saati",
        p: [
          "Öğle saatlerinde güneş tepededir; gölgeler sert, renkler soluk çıkar. Emlak çekiminde çoğunlukla sabahın erken saatleri ya da gün batımından önceki saat tercih edilir: ışık yumuşaktır, cephe ve bahçe daha sıcak görünür.",
          "Saat seçerken cephenin yönüne bakılır. Doğuya bakan cephe sabah, batıya bakan cephe akşamüstü ışık alır. Rüzgâr ve yağış çekimi doğrudan etkilediği için tarih belirlenirken yedek bir gün de konuşulmalıdır.",
        ],
      },
      {
        h2: "Teslim: ilan sitesi ve sosyal medya ayrı formattır",
        p: [
          "İlan sitelerinde ve web sitesinde yatay video ile yüksek çözünürlüklü fotoğraf kullanılır. Instagram Reels ve TikTok için aynı görüntülerden dikey bir versiyon ayrıca kurgulanır; yatay videoyu dikeye kırpmak çoğu zaman mülkü kadraj dışında bırakır.",
          "Teklif alırken kaç video, kaç fotoğraf ve hangi formatların teslim edileceğini yazılı isteyin. Ham görüntü teslimi ile kurgulu, müzikli ve yazılı tanıtım filmi farklı işlerdir.",
        ],
      },
      {
        h2: "Çekimden önce hazırlanacaklar",
        p: ["Çekim günü sahada kaybedilen zamanın büyük kısmı önceden halledilebilecek küçük eksiklerden kaynaklanır."],
        list: [
          "Mülkün konumunu önceden paylaşın; uçuşa uygunluk ve izin gerekip gerekmediği çekimden önce kontrol edilir",
          "Bahçe, havuz ve teras temiz ve düzenli olsun",
          "Otoparktaki araçlar ve çöp konteynerleri mümkünse kadraj dışına alınsın",
          "Site ya da apartman yönetimine çekim günü haber verilsin",
          "Komşu parsellerin ve kişilerin mahremiyeti gözetilsin; yüzler ve plakalar kurguda öne çıkarılmaz",
        ],
      },
    ],
    faq: [
      { q: "Emlak drone çekimi ne kadar sürer?", a: "Tek bir mülkte sahadaki çekim çoğunlukla bir iki saat içinde tamamlanır; süre mülkün büyüklüğüne, istenen plan sayısına ve hava koşuluna göre değişir. Kurgu ve teslim süresi ayrıca planlanır." },
      { q: "Her yerde drone uçurulabilir mi?", a: "Hayır. Havalimanı, askeri alan ve bazı kamu binalarının çevresinde uçuş kısıtlıdır ya da izne tabidir. Bu yüzden çekim noktası önceden kontrol edilir; ayrıntılar için drone çekimi izni rehberimize bakabilirsiniz." },
      { q: "Daire içinde drone ile çekim yapılır mı?", a: "İç mekânda küçük FPV drone ile odadan odaya kesintisiz geçiş çekilebilir. Bu, dış çekimden farklı bir ekipman ve pilotluk gerektirir; istenip istenmediğini çekimden önce belirtmek gerekir." },
      { q: "Çekilen görüntüleri ilanda ve reklamda kullanabilir miyim?", a: "Kullanım kapsamı teklif aşamasında yazılı olarak belirlenir. İlan, web sitesi ve sosyal medya kullanımı ile ücretli reklamda kullanım farklı kalemler olabilir; teklif alırken sorun." },
    ],
  },
  {
    slug: "sosyal-medya-ajansi-nasil-secilir",
    title: "Sosyal Medya Ajansı Nasıl Seçilir? 10 Soruluk Kontrol",
    h1: "Sosyal Medya Ajansı Nasıl Seçilir?",
    description: "Sosyal medya ajansı seçerken nelere bakılır? Ajansın gerçekten ne yaptığını anlamak için 10 soru, sözleşmede olması gerekenler ve uzak durulacak vaatler.",
    date: "2026-11-25",
    hub: "/sosyal-medya-yonetimi",
    sections: [
      {
        h2: "Kısa cevap",
        p: [
          "İyi bir sosyal medya ajansını takipçi sayısı ya da şık sunumu değil, üç şey ayırır: içeriği kendisinin üretmesi (çekim ve kurgu dahil), ne yapacağını ay başında yazılı olarak göstermesi ve sonucu sizin işinize yarayan ölçülerle raporlaması. Hesapların ve içeriklerin size ait kalması ise pazarlık konusu bile olmamalıdır.",
          "Aşağıdaki sorular, teklif aşamasında iki ajansı aynı ölçüyle karşılaştırmanız için hazırlandı.",
        ],
      },
      {
        h2: "Önce kendi ihtiyacınızı netleştirin",
        p: [
          "Ajanslar farklı işleri aynı isimle satar. Biri yalnızca tasarım gönderisi hazırlar, diğeri çekime gelir, bir başkası yalnızca reklam yönetir. Görüşmeye gitmeden önce ne istediğinizi yazmak, teklifleri karşılaştırılabilir kılar.",
        ],
        list: [
          "Hedefiniz nedir: bilinirlik, mesaj ve rezervasyon, ya da çevrimiçi satış?",
          "İçerik için fotoğraf ve videonuz var mı, yoksa çekim gerekiyor mu?",
          "Reklam verilecek mi; aylık reklam bütçeniz ayrı olarak belli mi?",
          "Yorum ve mesajlara kim cevap verecek?",
          "İçerik onayını sizin tarafınızda kim, ne kadar sürede verecek?",
        ],
      },
      {
        h2: "Ajansa sorulacak 10 soru",
        p: ["Bu sorulara net cevap alamıyorsanız, çalışma başladıktan sonra da net cevap alamazsınız."],
        list: [
          "Çekimi kendi ekibiniz mi yapıyor, ayda kaç kez geliyorsunuz?",
          "Reels kurgusu, altyazı ve müzik seçimi kimde?",
          "Aylık kaç gönderi, kaç Reels ve kaç hikâye üretiyorsunuz?",
          "İçerik takvimini yayından önce görüp onaylayabiliyor muyum?",
          "Hesabım, reklam hesabım ve içerikler kimin adına olacak?",
          "Reklam bütçesi yönetim ücretine dahil mi, ayrı mı?",
          "Aylık raporda hangi rakamlar yer alıyor?",
          "Benim sektörümde ya da benzer bir işletmede yaptığınız işi gösterebilir misiniz?",
          "Günlük iletişimde muhatabım kim olacak?",
          "Sözleşme süresi ne kadar ve çalışmayı nasıl sonlandırabilirim?",
        ],
      },
      {
        h2: "Portföye nasıl bakılır?",
        p: [
          "Ajansın kendi hesabı değil, yönettiği müşteri hesapları fikir verir. Hesaplara girip son üç ayın paylaşımlarına bakın: içerikler gerçekten o işletmede mi çekilmiş, yoksa stok görsel mi? Paylaşımlar düzenli mi? Yorumlara cevap verilmiş mi?",
          "Takipçi sayısı tek başına bir şey söylemez. Küçük ama yerel bir kitleye hitap eden, mesaj ve rezervasyon getiren hesap; büyük ama ilgisiz bir kitleye sahip hesaptan daha değerlidir.",
        ],
      },
      {
        h2: "Sözleşmede olması gerekenler",
        p: ["Yazılı kapsam, iki tarafı da korur. Sözleşmede ya da teklif metninde şunların açıkça yer almasını isteyin:"],
        list: [
          "Aylık içerik adedi ve çekim sayısı",
          "Hesapların, reklam hesabının ve üretilen içeriklerin işletmeye ait olduğu",
          "Reklam bütçesinin doğrudan platforma ödeneceği ve yönetim ücretinden ayrı olduğu",
          "Rapor tarihi ve içeriği",
          "Sözleşme süresi, fesih bildirimi ve çalışma bitince erişimlerin devri",
        ],
      },
      {
        h2: "Uzak durulacak vaatler",
        p: [
          "Belirli bir sürede belirli bir takipçi sayısı garanti eden teklifler çoğu zaman satın alınmış ya da ilgisiz takipçiyle sonuçlanır; bu hesabın erişimini düşürür. Satış ya da ciro garantisi de gerçekçi değildir, çünkü ajans ürününüzü, fiyatınızı ve hizmet kalitenizi kontrol etmez.",
          "Hesabı kendi adına açmak isteyen, şifreyi paylaşmayan ya da üretilen içeriklerin ham dosyalarını vermeyen ajansla çalışmayın. Çalışma bittiğinde elinizde hiçbir şey kalmaz.",
        ],
      },
    ],
    faq: [
      { q: "Ajans mı, freelancer mı?", a: "Freelancer daha düşük bütçeyle çalışır ama çekim, kurgu, tasarım ve reklamı tek kişinin taşıması zordur. Düzenli çekim ve raporlama gerekiyorsa ekip yapısı olan bir ajans daha sürdürülebilir olur." },
      { q: "Sosyal medya ajansı ile danışmanlık arasındaki fark nedir?", a: "Ajans işi sizin yerinize yürütür: plan, çekim, kurgu, paylaşım ve takip. Danışmanlıkta ise strateji ve yol haritası verilir, uygulamayı kendi ekibiniz yapar." },
      { q: "Ne kadar sürede sonuç beklemeliyim?", a: "Düzenli paylaşımla etkileşimdeki değişim ilk bir iki ayda görülür. Kalıcı bir sonuç için en az üç aylık bir dönem değerlendirilmelidir; reklamla desteklenen hesaplarda mesaj ve talep daha erken gelir." },
      { q: "Ajans değiştirirken nelere dikkat etmeliyim?", a: "Hesap şifrelerini, reklam hesabı yöneticiliğini ve içerik arşivini devralın; eski ajansın yetkisini kaldırın. Bunların hepsi baştan sizin adınıza açılmışsa geçiş birkaç dakikalık bir iştir." },
    ],
  },
  {
    slug: "web-sitesi-yaptirirken-nelere-dikkat-edilmeli",
    title: "Web Sitesi Yaptırırken Nelere Dikkat Edilmeli? 12 Madde",
    h1: "Web Sitesi Yaptırırken Nelere Dikkat Edilmeli?",
    description: "Web sitesi yaptırmadan önce bilinmesi gerekenler: alan adı ve hosting kimin adına olmalı, teklifte neler yazmalı, hız ve SEO nasıl kontrol edilir? 12 maddelik kontrol listesi.",
    date: "2026-11-25",
    hub: "/web-tasarim",
    sections: [
      {
        h2: "Kısa cevap",
        p: [
          "Web sitesi yaptırırken en sık yaşanan sorunlar tasarımla değil sahiplikle ilgilidir: alan adı başkasının adına kayıtlıdır, site dosyalarına erişim yoktur ya da küçük bir değişiklik için her seferinde ücret istenir. Bu yüzden ilk bakılacak şey, alan adının, hostingin ve içeriğin sizin adınıza olmasıdır. İkinci sırada sitenin telefonda hızlı açılması ve Google'ın okuyabileceği şekilde kurulması gelir.",
        ],
      },
      {
        h2: "Sahiplik: alan adı, hosting ve içerik",
        p: [
          "Alan adı işletmenizin internetteki tapusudur. Kayıt, sizin e-posta adresinizle ve sizin adınıza yapılmalıdır; yenileme tarihini siz de bilmelisiniz. Hosting hesabı ve sitenin yönetim paneli için de aynısı geçerlidir.",
          "Site için yazılan metinler, çekilen fotoğraflar ve hazırlanan tasarım dosyaları teslim sonrası sizde kalmalıdır. Çalışmayı sonlandırdığınızda siteyi başka bir firmaya taşıyabilmeniz gerekir; bunu teklif aşamasında yazılı olarak teyit edin.",
        ],
      },
      {
        h2: "Teklifte neler yazmalı?",
        p: ["İki teklifi karşılaştırabilmek için ikisinin de aynı kalemleri içermesi gerekir. Tek satırlık \"kurumsal web sitesi\" teklifi karşılaştırılamaz."],
        list: [
          "Sayfa sayısı ve sayfa listesi",
          "Tasarımın hazır tema mı özel tasarım mı olduğu",
          "Metin ve görsellerin kim tarafından hazırlanacağı",
          "Kaç tur revizyon hakkı olduğu",
          "Teslim tarihi ve bunun sizden beklenen içeriğe bağlı olup olmadığı",
          "Alan adı, hosting ve SSL'in ilk yıl dahil olup olmadığı, sonraki yıl ücreti",
          "Teslim sonrası destek ve bakım kapsamı",
        ],
      },
      {
        h2: "Hız ve mobil uyum nasıl kontrol edilir?",
        p: [
          "Firmanın daha önce yaptığı bir siteyi kendi telefonunuzda, mobil veriyle açın. Sayfa birkaç saniye içinde okunabilir hale geliyor mu? Yazıları okumak için yakınlaştırmanız gerekiyor mu? Butonlara rahatça basılabiliyor mu?",
          "Daha teknik bir kontrol için Google'ın ücretsiz PageSpeed Insights aracına sitenin adresini yazabilirsiniz. Araç, Core Web Vitals ölçümlerini (LCP, INP ve CLS) mobil ve masaüstü için ayrı ayrı gösterir.",
        ],
      },
      {
        h2: "SEO altyapısı teslimde hazır olmalı",
        p: ["SEO sonradan eklenen bir paket değildir; temeli site kurulurken atılır. Teslimde şunların yapılmış olmasını isteyin:"],
        list: [
          "Her sayfada özel başlık ve açıklama",
          "Site haritası ve robots.txt",
          "Search Console'a kayıt ve site haritasının gönderilmesi",
          "Görsellerde açıklama metni (alt) ve uygun dosya boyutu",
          "Eski bir site yenileniyorsa eski adreslerin yeni adreslere kalıcı yönlendirilmesi",
        ],
      },
      {
        h2: "12 maddelik kontrol listesi",
        p: ["Sözleşmeyi imzalamadan önce son bir kez üzerinden geçin:"],
        list: [
          "Alan adı benim adıma kayıtlı",
          "Hosting ve yönetim paneli erişimi bende",
          "Site dosyaları ve içerik teslim sonrası bana ait",
          "Sayfa listesi yazılı",
          "Revizyon sayısı belli",
          "Teslim tarihi belli",
          "Site telefonda sorunsuz çalışıyor",
          "SSL sertifikası kurulu (adres https ile başlıyor)",
          "Her sayfanın başlığı ve açıklaması ayrı",
          "Search Console kurulmuş",
          "İletişim formu ve WhatsApp butonu test edilmiş",
          "Yıllık yenileme ve bakım ücreti yazılı",
        ],
      },
    ],
    faq: [
      { q: "Hazır site kurucuları yeterli olur mu?", a: "Birkaç sayfalık basit bir tanıtım sitesi için yeterli olabilir. Özel bir akış, başka yazılımlarla entegrasyon ya da güçlü bir arama motoru görünürlüğü hedefleniyorsa sınırları çabuk ortaya çıkar." },
      { q: "Web sitesi kaç günde hazır olur?", a: "Süre sayfa sayısına ve içeriğin ne kadar hazır olduğuna bağlıdır. Gecikmelerin en sık nedeni tasarım ya da kodlama değil, metin ve görsellerin zamanında gelmemesidir." },
      { q: "SSL sertifikası şart mı?", a: "Evet. SSL olmayan sitelerde tarayıcılar \"güvenli değil\" uyarısı gösterir; ziyaretçi form doldurmaktan çekinir. Güncel bir sitede https standart olmalıdır." },
      { q: "Site yayına alındıktan sonra ne yapmalıyım?", a: "Search Console'dan sitenin dizine eklendiğini kontrol edin, Google işletme profilinize site adresini ekleyin ve içeriği güncel tutun. Ziyaretçi getirmek için arama motoru çalışması, sosyal medya ve reklam ayrıca planlanır." },
    ],
  },
];
