import type { Messages } from "../..";
import type { MediaSlot } from "../../../media";

// Shared strings: provenance labels, the prompt box, project types, language switch,
// and the alt text of every media still.
export const common = {
  provenance: {
    mock: "Mock veri",
    legacy: "Eski animatik",
    sample: "Örnek görsel",
  },
  // What each still shows, not what it stands in for. MediaFrame reads it.
  mediaAlt: {
    "shot-01a":
      "Sisli bir gecede boş ve ıslak bir şehir sokağı; kehribar rengi sokak lambaları ve kırmızı bir trafik ışığıyla aydınlanıyor.",
    "shot-01b":
      "Geceleyin yağmur damlalarının iz bıraktığı pencere camı; damlaların ardında bulanık kehribar, beyaz ve kırmızı şehir ışıkları.",
    "shot-02a":
      "Gece, karanlık bir tepede beyaz bir deniz feneri; ışınları yıldızlı gökyüzüne yelpaze gibi yayılıyor.",
    "shot-02b":
      "Sıcak, loş ışıkta eski bir ses çaların ön panelindeki bir düğmeye basan el.",
    "shot-03a":
      "Alacakaranlıkta, üzerlerinde parlayan fenerler asılı ahşap direklerin arasından geçen sisli bir taş yol.",
    "shot-03b":
      "Sakin, karanlık bir denizin üzerinde Samanyolu; bir kaya kemerinin üstünde küçücük bir figür duruyor.",
    "variant-b":
      "Mavi saatte çimenli bir kara dilinde kırmızı bir deniz feneri; ışınları durgun suya yansıyor.",
    "variant-c":
      "Karanlık bir burunda uzak bir deniz feneri; gece sisinin içinden tek bir ince ışın gönderiyor.",
    "variant-d":
      "Mor, yıldızlı bir gökyüzü önünde aşağıdan görülen beyaz bir deniz feneri kulesi; tepesindeki ışık yanıyor.",
    "char-elif":
      "Islak, sarı kapüşonlu yağmurluk giymiş biri; gri bir gökyüzü altında dar bir sokakta arkadan görülüyor.",
    "char-cem":
      "Koyu renk paltolu, kır saçlı bir adam; bir korkuluğun başında arkadan görülüyor, karanlık bir denize bakıyor.",
    "loc-coast":
      "Sisli bir kıyı: koyu renkli, yuvarlak iri kayalar ve pürüzsüz, mavi-gri su.",
    "loc-observatory":
      "Koyu mavi, yıldızlı bir gökyüzü altında şeritli bir binanın üzerinde gri bir gözlemevi kubbesi.",
    "prop-recorder":
      "Kulaklık takmış bir adam, bir boom mikrofonun yanında arkadan görülüyor; arkada sonbahar ağaçları.",
    "project-salt-air":
      "Yoğun bulutlar altında, dalgaları kıyıya vuran fırtınalı, gri-yeşil bir deniz.",
    "project-echo-room":
      "Tek bir küçük pencereden ışık alan loş, boş bir taş çatı katı; içinde tek başına duran ahşap bir tabure.",
    "usecase-film":
      "Mavi ve kırmızı sahne ışığı altında, sinema kamerası düzeneğinin başında siluet hâlinde bir kamera operatörü.",
    "usecase-drama":
      "Aydınlık bir pencerenin önünde duran iki adamın siyah beyaz siluetleri.",
    "usecase-social":
      "Havaya kaldırılmış bir el, gece kalabalık bir şehir sokağını telefonla çekiyor.",
    "hero-wide":
      "Alacakaranlıkta koyu petrol mavisi deniz ve gökyüzü; ufukta ışıkları yanan küçük bir gemi.",
    "legacy-01":
      "Mavi saatte ıslak bir şehir meydanında arkadan görülen koyu mavi bir konsept otomobil.",
    "legacy-02":
      "Gece bir arabanın içinde, film kareleri ve grafikler gösteren bir tableti tutan el.",
    "legacy-03":
      "Gün batımında bir göl kıyısı: gümüş rengi bir karavanın yanında, kamp ateşinin başında kamp sandalyelerinde oturan iki kişi.",
    "legacy-04":
      "Alacakaranlıkta, ışıkları yanan modern bir villanın ıslak terasında siluet hâlinde bir film ekibi.",
    "legacy-05":
      "Bir kontrol masasının başında biri; karşısında storyboard ızgarası gösteren monitörler ve büyük bir ekran.",
  } satisfies Record<MediaSlot, string>,
  // The reason, on screen and in the title, on every editing action a reviewer sees disabled.
  reviewerLocked: "İnceleyiciler yorum yapabilir ve onay verebilir.",
  changeLanguage: "Dili değiştir",
  // A time from today in the demo data: "Bugün · 13:58".
  today: (time: string) => `Bugün · ${time}`,
  // The local adapters' names, keyed by adapter id (packages/providers): Admin lists them and
  // Production names the one that ran a job.
  adapters: {
    "mock-planner": "Yerel hikâye planlayıcı",
    "mock-image": "Yerel mock storyboard görselleri",
    "mock-video": "Yerel mock video verisi",
    "mock-speech": "Yerel mock ses verisi",
  },
  skipToContent: "İçeriğe geç",
  // The Brand lockup: the mark, the name, and the link's accessible name.
  // The mark, the name and the product name are proper nouns and stay as in English.
  brand: {
    mark: "SM",
    name: "SyneMaze",
    product: "Film Studio",
    home: "SyneMaze Film Studio ana sayfası",
  },
  projectTypes: {
    film: {
      label: "Film",
      desc: "Sahne sahne, plan plan anlatılan sinematik bir hikâye.",
    },
    short_drama: {
      label: "Kısa Dizi",
      desc: "Karakter odaklı bir bölüm; dikey ya da yatay.",
    },
    branded_content: {
      label: "Markalı İçerik",
      desc: "Marka yerleşimi açıkça etiketlenmiş bir hikâye.",
    },
    social_video: {
      label: "Sosyal Video",
      desc: "Akışlar için birkaç formatta hızlı bir kurgu.",
    },
  },
  prompt: {
    label: "Yapmak istediğiniz filmi anlatın",
    typeLabel: "Proje türü",
    placeholder: "Yapmak istediğiniz filmi anlatın…",
    submit: "Projeyi başlat",
    hint: "Başlatmak için Enter · Yeni satır için Shift + Enter",
    emptyHint: "Önce filminiz hakkında bir cümle yazın.",
    // The counter under the brief, shown from 100 characters before the limit.
    count: (count: number, max: number) => `${count}/${max}`,
    // Announced to screen readers at 90% of the limit and at the limit.
    limitNear: (max: number) => `Brif, ${max} karakterlik sınırına yaklaştı.`,
    limitReached: (max: number) => `Brif, ${max} karakterlik sınırına ulaştı.`,
    demoNote:
      "Çevrim dışı demo: brifiniz önce proje sihirbazını, ardından örnek prodüksiyonu açar. Hiçbir şey üretilmez.",
    // The note for a signed-in reviewer, whose brief goes to the studio home instead.
    studioNote:
      "Çevrim dışı demo: inceleyiciler proje başlatamaz; bu yüzden stüdyo ana sayfası açılır. Hiçbir şey üretilmez.",
    examplesLabel: "Bir örnek deneyin",
    // Each example matches the sample production, The Lantern Signal.
    examples: [
      {
        label: "Kıyıdaki sinyal",
        text: "Genç bir ses kayıtçısı, yağmurdan sırılsıklam bir kıyı boyunca gizemli bir fener sinyalinin peşine düşer ve gece gökyüzünü koruyan insanları bulur.",
      },
      {
        label: "İkinci dinleyici",
        text: "İki yabancı terk edilmiş bir deniz fenerinde karşılaşır ve bir fırtınanın içine gizlenmiş, yinelenen bir sesin izini sürer.",
      },
      {
        label: "Şafak öncesi fenerler",
        text: "Gönüllüler şafaktan önce sıcak ışıklı fenerleri tepedeki gözlemevine doğru dizer ve karanlık kıyı yeniden görünür.",
      },
    ],
  },
} satisfies Messages["common"];
