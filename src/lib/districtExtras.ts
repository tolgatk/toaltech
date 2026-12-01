/**
 * Belirli hizmet + ilçe sayfalarına özel, elle yazılmış içerik.
 * Anahtar: "{hizmet}/{ilce}". Buradaki sayfa şablon metnin üstüne kendi başlığını,
 * açıklamasını, uzun anlatımını ve sorularını alır.
 * Kural: fiyat/TL rakamı, doğrulanamayan sayı, ödül ya da sertifika yazılmaz.
 */
export type DistrictExtra = {
  /** <title> (şablon sonuna " | ToalTech" ekler) */
  title: string;
  description: string;
  /** Sayfadaki H1 */
  h1: string;
  /** Uzun anlatım bölümünün üst başlığı */
  eyebrow: string;
  sections: { h2: string; p: string[]; list?: string[] }[];
  /** İlçe sorularının önüne eklenir */
  faq: { q: string; a: string }[];
};

const extras: Record<string, DistrictExtra> = {
  "web-tasarim/beylikduzu": {
    title: "Beylikdüzü Web Tasarım Ajansı: Kurumsal Site, E-Ticaret",
    description:
      "Beylikdüzü web tasarım ajansı: kurumsal site, e-ticaret ve landing page. Ofisimiz Cumhuriyet Mahallesi'nde; yüz yüze görüşme, SEO altyapısı hazır teslim.",
    h1: "Beylikdüzü Web Tasarım Ajansı",
    eyebrow: "Beylikdüzü web tasarım rehberi",
    sections: [
      {
        h2: "Beylikdüzü'nde ofisi olan bir web tasarım ajansı",
        p: [
          "ToalTech'in ofisi Beylikdüzü Cumhuriyet Mahallesi, Çamlık Caddesi'ndedir. Beylikdüzü'ndeki işletmeler için bu, web sitesi sürecinin büyük kısmının yüz yüze yürütülebilmesi demektir: ilk görüşmeyi ofisimizde ya da işyerinizde yapar, tasarımı aynı masada ekrandan birlikte inceler, çekim gerekiyorsa kısa sürede işletmenize geliriz.",
          "Uzaktaki bir ajansla çalışırken en çok zaman kaybettiren iki şey içerik toplamak ve onay beklemektir. Aynı ilçede olduğumuz için fotoğraf çekimi, ürünlerin ya da mekânın görüntülenmesi ve metinlerin birlikte netleştirilmesi tek bir ziyarette tamamlanabilir. Sonraki adımlar WhatsApp ve çevrimiçi toplantıyla devam eder.",
        ],
      },
      {
        h2: "Beylikdüzü'ndeki işletmeler web sitesinden ne bekler?",
        p: [
          "Beylikdüzü'nün iş dokusu tek tip değildir; bu yüzden herkese aynı siteyi kurmuyoruz. Sitenin yapısını, ziyaretçinin o işletmeden ne istediğine göre belirliyoruz.",
        ],
        list: [
          "Beylikdüzü OSB ve çevresindeki üreticiler: ürün kataloğu, teknik bilgi, teklif formu ve çoğu zaman İngilizce sayfalar",
          "Gürpınar ve Yakuplu hattındaki restoran ve kafeler: menü, fotoğraf, konum ve rezervasyon bağlantısı ilk ekranda",
          "Emlak ofisleri ve konut projeleri: ilan sayfaları, kat planları, konum haritası ve drone görüntüleri",
          "Klinikler, güzellik merkezleri ve eğitim kurumları: hizmet sayfaları, uzman tanıtımı ve randevu ya da ön kayıt formu",
          "Mağazalar ve butikler: stok ve kargo ile bağlantılı e-ticaret sitesi",
          "Fuar katılımcıları: fuar öncesinde yayına alınan, ürünü ve standı anlatan açılış sayfası",
        ],
      },
      {
        h2: "\"Beylikdüzü + hizmetiniz\" aramasında bulunmak",
        p: [
          "Beylikdüzü'nde yaşayan biri diş kliniği, halı yıkama ya da nakliye ararken çoğunlukla ilçe adını aramanın başına yazar. Bu aramada çıkmak için sitenin üç şeyi doğru yapması gerekir: her hizmetin kendi sayfası olmalı, sayfada ilçe ve mahalle bilgisi gerçekten yer almalı ve sitedeki ad, adres ve telefon Google işletme profilinizdekiyle birebir aynı olmalıdır.",
          "Kurduğumuz sitelerde bu yapı baştan hazırlanır: hizmet sayfaları, işletme ve hizmet yapısal verisi, site haritası ve Search Console kurulumu teslimata dahildir. Google işletme profiliniz yoksa ya da eksikse onu da siteyle uyumlu olacak şekilde düzenliyoruz. Sıralama için söz vermiyoruz; verdiğimiz söz, Google'ın sitenizi doğru okuyabileceği bir altyapıdır.",
        ],
      },
      {
        h2: "Beylikdüzü'nde web sitesi süreci nasıl ilerler?",
        p: [
          "Süreç dört adımdan oluşur ve her adımın sonunda sizden yazılı onay alınır; böylece sonradan baştan yapılacak iş kalmaz.",
        ],
        list: [
          "Görüşme: ofisimizde ya da işyerinizde işletmenizi, müşterinizi ve sitenin amacını konuşuruz; sayfa listesi yazılı hale gelir",
          "İçerik ve çekim: metinler birlikte netleştirilir, gerekiyorsa mekân, ürün ya da ekip çekimi kendi ekibimizle yapılır",
          "Tasarım ve geliştirme: önce ana sayfa ve bir iç sayfa gösterilir, onaydan sonra diğer sayfalar ve SEO kurulumu tamamlanır",
          "Yayın ve bakım: site alan adınıza bağlanır, telefon ve bilgisayarda test edilir; hosting, SSL ve güncellemeler bakım kapsamında takip edilir",
        ],
      },
      {
        h2: "Web sitesinin yanında ihtiyaç duyulan işler",
        p: [
          "Beylikdüzü'ndeki işletmelerin çoğu web sitesiyle birlikte başka bir işe de ihtiyaç duyar: sitede kullanılacak fotoğraf ve video, Instagram hesabının düzenlenmesi ya da siteye ziyaretçi getirecek reklam. Bunları ayrı ajanslara dağıtmak, her birine işletmenizi yeniden anlatmak anlamına gelir.",
          "ToalTech'te çekim, tasarım, yazılım ve reklam aynı ekiptedir. Siteyi kuranlarla reklamı yönetenler aynı ekipte olduğu için reklamın yönlendiği sayfa, reklamdaki vaatle aynı şeyi söyler. İsterseniz yalnızca web sitesiyle başlar, diğer işleri sonradan eklersiniz.",
        ],
      },
    ],
    faq: [
      {
        q: "Beylikdüzü'nde ofisiniz var mı, yüz yüze görüşebilir miyiz?",
        a: "Evet. Ofisimiz Beylikdüzü Cumhuriyet Mahallesi, Çamlık Caddesi'ndedir. Hafta içi 09:00-19:00 arasında randevuyla ofisimizde görüşebilir ya da Beylikdüzü'ndeki işyerinize gelmemizi isteyebilirsiniz.",
      },
      {
        q: "Beylikdüzü web tasarım ajansı seçerken nelere bakmalıyım?",
        a: "Ajansın daha önce yaptığı sitelere telefondan girip hızına ve kullanımına bakın, alan adı ile hosting hesabının sizin adınıza açılıp açılmayacağını sorun, teslimata SEO altyapısının dahil olup olmadığını ve yayından sonra bakımın nasıl yürüyeceğini yazılı isteyin. Kapsamı yazılı vermeyen bir teklifle karşılaştırma yapmak mümkün olmaz.",
      },
      {
        q: "Beylikdüzü dışındaki işletmelere de web sitesi yapıyor musunuz?",
        a: "Evet. Esenyurt, Avcılar ve Büyükçekmece başta olmak üzere İstanbul'un tüm ilçelerine hizmet veriyoruz; uzak ilçelerde görüşmeler çevrimiçi yapılır, çekim gerektiğinde yerinize geliriz.",
      },
    ],
  },

  "reklam-ajansi/beylikduzu": {
    title: "Beylikdüzü Reklam Ajansı: Çekim, Tasarım, Reklam Yönetimi",
    description:
      "Beylikdüzü reklam ajansı: reklam filmi ve ürün çekimi, tasarım, Instagram ve Google reklam yönetimi tek ekipte. Ofisimiz Cumhuriyet Mahallesi'nde.",
    h1: "Beylikdüzü Reklam Ajansı",
    eyebrow: "Beylikdüzü reklam rehberi",
    sections: [
      {
        h2: "Beylikdüzü'nde ofisi olan bir reklam ajansı",
        p: [
          "ToalTech'in ofisi Beylikdüzü Cumhuriyet Mahallesi, Çamlık Caddesi'ndedir. Reklam işinde aynı ilçede olmanın pratik bir karşılığı vardır: çekim ekibi işyerinize kısa sürede gelir, kampanya döneminde yeni bir ürün ya da indirim için ek çekim kısa sürede planlanabilir ve aylık rapor toplantısı yüz yüze yapılabilir.",
          "Reklamı bir ajansın, çekimi bir başkasının, web sitesini üçüncü bir firmanın yaptığı düzende sonuç kötü olduğunda sorumluyu bulmak zordur. Bizde çekim, tasarım, reklam yönetimi ve reklamın yönlendiği sayfa aynı ekiptedir; sonuçtan tek bir muhatap sorumludur.",
        ],
      },
      {
        h2: "Beylikdüzü'nde reklam kime, nasıl gösterilir?",
        p: [
          "Yerel bir işletmenin reklam bütçesini boşa harcamasının en yaygın nedeni, reklamın işletmeye hiç gelmeyecek kişilere gösterilmesidir. Beylikdüzü'ndeki bir restoran ya da klinik için Anadolu Yakası'ndan gelen tıklama çoğunlukla karşılıksız kalır.",
          "Meta (Instagram ve Facebook) reklamlarında gösterimi işletmenizin çevresindeki belirli bir yarıçapla ya da Beylikdüzü ile komşu ilçeler Esenyurt, Avcılar ve Büyükçekmece ile sınırlayabiliyoruz. Google Ads tarafında ise \"Beylikdüzü + hizmetiniz\" biçimindeki aramaları hedefliyor, alakasız aramaları dışarıda bırakıyoruz. Hangi kanalın uygun olduğu işinize göre değişir: insanlar hizmetinizi arıyorsa Google, görünce istiyorsa Instagram öne geçer.",
        ],
      },
      {
        h2: "Beylikdüzü'ndeki işletmeler için hangi reklam işleri yapılır?",
        p: [
          "İhtiyaç sektöre göre değişir. Beylikdüzü'nde en sık karşılaştığımız işler şunlardır:",
        ],
        list: [
          "Restoran ve kafeler: menü ve mekân çekimi, Reels videoları, yakın çevreye hedefli rezervasyon ve sipariş reklamları",
          "Klinik ve güzellik merkezleri: hizmet tanıtım videoları, randevu formuna ya da WhatsApp'a yönlenen reklamlar",
          "Emlak ofisleri ve konut projeleri: daire ve proje tanıtım filmi, drone çekimi, form toplayan reklamlar",
          "Mağaza ve butikler: ürün çekimi, kampanya görselleri, e-ticaret sitesine satış odaklı reklamlar",
          "Beylikdüzü OSB'deki üreticiler: kurumsal tanıtım filmi, ürün kataloğu çekimi, fuar öncesi duyuru reklamları",
          "Eğitim kurumları ve kurslar: kayıt dönemi kampanyaları ve ön kayıt formu reklamları",
        ],
      },
      {
        h2: "Çalışma nasıl ilerler?",
        p: [
          "İlk görüşmede hedefi sayıyla konuşuruz: ayda kaç arama, kaç mesaj ya da kaç satış bekleniyor ve bunun için ne kadar reklam bütçesi ayrılabiliyor. Bu netleşmeden çekime başlamıyoruz, çünkü çekilecek görüntü de yazılacak metin de bu hedefe göre değişir.",
          "Ardından kampanya fikri ve çekim planı hazırlanır, çekim işyerinizde yapılır, görseller ve videolar onayınızdan sonra yayına alınır. Reklamlar yayındayken hangi görselin ve hangi hedeflemenin daha iyi sonuç verdiğini izler, bütçeyi iyi çalışana kaydırırız. Ay sonunda harcanan tutarı, gelen arama ve mesaj sayısını ve bir sonraki ay için önerimizi içeren raporu sunarız.",
        ],
      },
      {
        h2: "Hesaplar ve görüntüler kimde kalır?",
        p: [
          "Reklam hesapları, Instagram ve Facebook sayfaları ve Google Ads hesabı işletmenizin adına açılır; biz yetkili olarak yönetiriz. Çekilen bütün video ve fotoğraflar size aittir ve çalışma sona erdiğinde hepsi sizde kalır.",
        ],
      },
    ],
    faq: [
      {
        q: "Beylikdüzü'nde ofisiniz var mı?",
        a: "Evet. Ofisimiz Beylikdüzü Cumhuriyet Mahallesi, Çamlık Caddesi'ndedir. Hafta içi 09:00-19:00 arasında randevuyla ofisimizde görüşebilir ya da işyerinize gelmemizi isteyebilirsiniz.",
      },
      {
        q: "Reklamlarım yalnızca Beylikdüzü ve çevresinde gösterilebilir mi?",
        a: "Evet. Reklamları işletmenizin çevresindeki belirli bir yarıçapla, yalnızca Beylikdüzü ile ya da Esenyurt, Avcılar ve Büyükçekmece gibi komşu ilçelerle sınırlayabiliyoruz.",
      },
      {
        q: "Beylikdüzü reklam ajansı seçerken nelere bakmalıyım?",
        a: "Reklam hesabının kimin adına açılacağını, bütçenin kimin kartından ödeneceğini, raporda hangi sayıların gösterileceğini ve çekilen görüntülerin kimde kalacağını yazılı isteyin. Hesabı kendi adına açan ve harcamayı göstermeyen bir ajansla çalışmayı bıraktığınızda elinizde hiçbir veri kalmaz.",
      },
    ],
  },
};

export const getDistrictExtra = (service: string, district: string): DistrictExtra | undefined => extras[`${service}/${district}`];
