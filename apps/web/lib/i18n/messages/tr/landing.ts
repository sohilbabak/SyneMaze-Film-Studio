import type { Messages } from "../..";

// Landing page messages. Nothing here may claim customers, usage, prices or generated media:
// see "Explicit non-claims" in docs/PRODUCT_SPEC.md.
// Only UI wording lives here. Names of the demo productions, their types, ratios, shot codes
// and shot titles come from lib/demo-data.ts and are passed in, so they are never translated.
// Interpolated names are never followed by a Turkish case suffix: the sentences are built so
// the suffix lands on a Turkish word instead.
export const landing = {
  nav: {
    label: "Ana menü",
    workflow: "İş akışı",
    samples: "Örnek prodüksiyonlar",
    provenance: "Kaynak bilgisi",
    signIn: "Giriş yap",
  },
  hero: {
    title: "İlk kıvılcımdan son kareye.",
    body: "Hikâyeyi tasarlayın, her planı yönetin ve kaynak bilgisiyle birlikte dışa aktarın.",
    caption: (film: string) => `${film} · örnek prodüksiyon`,
  },
  // The "Watch the demo" dialog: a silent screen recording of the six-step demo path.
  // scripts/record-demo.ts reads `step` and the step titles for the captions it burns in.
  demo: {
    open: "Demoyu izle",
    title: "Altı adımda demo",
    note: "Çevrim dışı demonun betikle yürütülmüş, sessiz bir ekran kaydı. İmleç ve adım başlıkları izlemeyi kolaylaştırmak için eklendi. İçindeki her görsel etiketli bir yer tutucudur; hiçbiri üretilmemiştir.",
    video: "Altı adımlık demo yolunun ekran kaydı",
    stepsTitle: "Kayıtta gösterilenler",
    step: (number: number, total: number) => `Adım ${number}/${total}`,
    steps: [
      {
        title: "Brifi yazın",
        body: "Prompt kutusuna bir cümle yazın ve Projeyi başlat düğmesine basın. Kutu brifi sonraki adıma taşır; hiçbir şey üretmez.",
      },
      {
        title: "Giriş yapın",
        body: "Yapımcı hesabı önceden doldurulmuştur. Film Studio'ya gir düğmesine basın.",
      },
      {
        title: "Projeyi kurun",
        body: "Sihirbaz brifi de getirir. Dört adımı tamamlayıp Proje oluştur düğmesine basınca örnek prodüksiyon açılır.",
      },
      {
        title: "Bir planı açın",
        body: "Storyboard'daki bir plan kartı, o planı Prodüksiyon sekmesinde açar.",
      },
      {
        title: "Bir varyant üretin",
        body: "Varyant üret düğmesi plana mock veri olarak bir varyant ekler. Tekrar dene, başarısız mock işi başarılı olarak işaretler; hiçbir şey yeniden çalıştırılmaz.",
      },
      {
        title: "Oynatın ve dışa aktarın",
        body: "Kurgu sekmesinde kurgu oynatılır. Dışa Aktarım sekmesinde Yeni dışa aktarım, simüle edilen bir dışa aktarım başlatır: hiçbir dosya yazılmaz, kayıt manifesttir.",
      },
    ],
    try: "Hemen dene",
    close: "Demoyu kapat",
  },
  featured: {
    eyebrow: "Örnek prodüksiyon",
    title: (film: string) => `${film}, plan plan.`,
    body: (shots: number, scenes: number) =>
      `${scenes} sahnede ${shots} plan, çevrim dışı demoda açılmaya hazır. Her görsel etiketli bir yer tutucudur; çekilmiş görüntü değildir.`,
    region: (film: string) => `${film} planları`,
    previous: "Önceki planlar",
    next: "Sonraki planlar",
    shot: (code: string) => `Plan ${code}`,
    // Stops before the scene title: the row adds the English title in a lang="en" span.
    scene: (number: number) => `Sahne ${number} ·`,
  },
  formats: {
    title: "Ne hazırlıyorsunuz?",
    body: "Bir format seçin. Giriş yaptığınızda proje sihirbazı bu formatla açılır.",
  },
  samples: {
    title: "Örnek prodüksiyonlar",
    body: "Çevrim dışı demoyla birlikte gelenler. Her görsel kendi etiketini taşır.",
    filterLabel: "Örnek prodüksiyonları filtrele",
    filters: {
      all: "Tümü",
      more: "Diğer örnekler",
    },
    // A proper noun: the name of the legacy sample. It is not translated, and it is kept here
    // because lib/demo-data.ts has no entry for this production.
    thresholdTitle: "Eşik / The Threshold",
    meta: (type: string, ratio: string) => `${type} · ${ratio}`,
    keyframes: (count: number) => `${count} anahtar kare`,
    notes: {
      lantern:
        "Örnek prodüksiyonun planları için yer tutucu görseller. Bunlar mock veridir, render edilmiş planlar değildir.",
      threshold:
        "Önceki bir animatikten alınmış durağan anahtar kareler. Hareket etmezler ve hareketli oldukları iddia edilmez.",
      poster: "Bir demo projesi. Çevrim dışı demoda yalnızca afişi yer alır.",
    },
    // What one still is within its production.
    stills: {
      shot: (code: string, title: string) => `Plan ${code} · ${title}`,
      alternate: (code: string, title: string) =>
        `Plan ${code} · ${title} · alternatif görsel`,
      keyframe: (index: number, total: number) =>
        `Anahtar kare ${index}/${total}`,
      poster: "Proje afişi",
    },
    close: "Görüntüleyiciyi kapat",
  },
  workflow: {
    eyebrow: "İş akışı",
    title: "Bir cümleyle başlayın. Bir prodüksiyonla bitirin.",
    body: "Hikâye verileri, varlık sürümleri, plan amaçları, inceleme kararları ve dışa aktarım kanıtları tek bir prodüksiyon modelinde, ekibinizin bulabileceği yerde durur.",
    // Keyed, not listed: landing.tsx pairs each step with its picture by this key.
    steps: {
      story: {
        title: "Hikâyeyi kurun",
        body: "Bir fikri ya da senaryoyu, yeniden kullanılabilir karakterler, mekânlar, aksesuarlar ve marka kurallarıyla sahnelere, vuruşlara ve planlara dönüştürün.",
      },
      variants: {
        title: "Her varyantı yönetin",
        body: "Değiştirilebilir sağlayıcılardan çekimler isteyin, ayarlarını ve kaynak bilgilerini yan yana karşılaştırın, ardından yerini hak edeni onaylayın.",
      },
      assembly: {
        title: "Kanıtlarla kurgulayın",
        body: "Odaklı bir kurgu çıkarın, altyazı ve bindirme ekleyin, bilinen sponsor geometrisini ölçün ve prodüksiyon manifestiyle dışa aktarın.",
      },
    },
    takesLabel: (code: string, alternates: number) =>
      `Plan ${code} ve ${alternates} alternatif görseli`,
    timelineLabel: (shots: number) => `${shots} plan, kurgu sırasıyla`,
  },
  provenance: {
    eyebrow: "Tasarım gereği dürüst",
    title: "Mock ise mock. Bilinmiyorsa bilinmiyor.",
    body: "Her görsel nereden geldiğini söyler. Harici sağlayıcılar kimlik bilgisi olmadan kapalı kalır. Bu metnin arkasındaki görselin bile etiketi var.",
    legendLabel: "Etiketlerin anlamı",
    labels: {
      mock: "Bir sağlayıcının döndüreceği medyanın yerine geçen yerel bir yer tutucu. Asla gerçek çıktı gibi sunulmaz.",
      legacy:
        "Önceki bir animatikten alınmış durağan anahtar kareler. Hareketli oldukları iddia edilmez.",
      sample:
        "Örnek medya olarak kullanılan lisanslı stok görseller; kaynakları bu sayfanın en altında belirtilir.",
    },
    notMeasured: {
      label: "Ölçülmedi",
      body: "Dikkat, duygu, ROI ve marka güvenliği, gerçek bir yöntem ve kanıt ortaya çıkana dek ölçülmez.",
    },
    caption: "Bu panelin arkasındaki görsel",
    cta: "Demoyu incele",
  },
  footer: {
    line: "Özgün SyneMaze ürün arayüzü · Yerel geliştirme aşaması",
    languages: "Arayüz İngilizce ve Türkçe olarak kullanılabilir.",
    navLabel: "Alt bilgi",
  },
  credits: {
    open: "Medya künyesi",
    title: "Medya künyesi",
    body: (legacy: string) =>
      `Stok görseller Unsplash ve Pexels lisanslarıyla kullanılır. ${legacy} adlı çalışmanın anahtar kareleri SyneMaze'in kendi materyalidir.`,
    // "Author / Source", the usual Turkish photo credit: it needs no case suffix on either name.
    by: (author: string, source: string) => `${author} / ${source}`,
    newTab: "(yeni sekmede açılır)",
    close: "Medya künyesini kapat",
  },
} satisfies Messages["landing"];
