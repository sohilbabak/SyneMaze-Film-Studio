import type { Messages } from "../..";

// New-project wizard messages.
export const wizard = {
  pageTitle: "Yeni proje",
  progressLabel: "Proje oluşturma adımları",
  stepDone: "Tamamlandı",
  steps: ["Format", "Brif", "Ayarlar", "Haklar"],
  back: "Geri",
  next: "Devam",
  create: "Proje oluştur",
  demoNote: "Çevrim dışı demo: bu işlem örnek prodüksiyonu açar.",
  type: {
    eyebrow: "Prodüksiyon başlatın",
    title: "Ne hazırlıyorsunuz?",
    body: "En yakın olanı seçin. Daha sonra değiştirebilirsiniz.",
    groupLabel: "Proje türü",
  },
  brief: {
    eyebrow: "Yaratıcı temel",
    title: "Hikâyeye net bir başlangıç noktası verin.",
    body: "Bir başlık ve birkaç cümle yeterli. Çevrim dışı demoda buraya yazdıklarınızdan hiçbir şey planlanmaz ya da üretilmez: sihirbaz örnek prodüksiyonu açar.",
    briefLabel: "Brif veya senaryo",
    carriedHint: "Prompt kutusundan aktarıldı.",
    titleLabel: "Proje başlığı",
    audienceLabel: "Hedef kitle",
    audienceSample: "Meraklı yetişkinler ve aileler, 18–45",
    styleLabel: "Görsel stil",
    styleSample: "Sahil gizemi, mavi saatte pratik ışık",
  },
  settings: {
    eyebrow: "Teslim formatı",
    title: "İlk prodüksiyon hedefini belirleyin.",
    body: "Dışa aktarımlar, onaylı kurgudan başka en-boy oranları da oluşturabilir.",
    language: "Dil",
    english: "İngilizce",
    turkish: "Türkçe",
    duration: "Hedef süre (saniye)",
    ratio: "En-boy oranı",
    fps: "Kare hızı",
    fpsOption: (rate: number) => `${rate} fps`,
    rating: "İçerik sınıflandırması",
    ratings: {
      family: "Aile",
      general: "Genel",
      mature: "Yetişkin",
    },
    mode: "Başlangıç modu",
    modeMock: "Deterministik yerel sağlayıcılar",
    noticeTitle: "Çevrim dışı mock modu",
    // `label` is the provenance label of a mock fixture (common.provenance.mock).
    noticeBody: (label: string) =>
      `Bu modda hikâye önerileri, görseller ve klipler sabit yerel verilerdir; her biri ${label} etiketini taşır. Harici hiçbir yapay zekâ sağlayıcısı çağrılmaz.`,
  },
  rights: {
    eyebrow: "Haklar ve sorumluluk",
    title: "Prodüksiyon girdilerinizi onaylayın.",
    body: "Her girdi için bir beyan ve bir kaynak bilgisi kaydı tutulur.",
    panelTitle: "Medya hakları onayı",
    panelBody:
      "Eklediğiniz medyanın sahibi olduğunuzu ya da onu kullanma yetkiniz bulunduğunu, tanınabilir yüz veya ses referansları için de gerekli rızanın alındığını onaylayın.",
    checkTitle: "Bu girdileri kullanma hakkına sahibim.",
    checkBody:
      "Projenin bu beyanı varlık kaydıyla birlikte sakladığını anlıyorum.",
    rules: [
      {
        title: "Görsel ve video",
        body: "Telif hakkıyla korunan içerik izinsiz yüklenmez; rıza olmadan yüz değiştirme yapılmaz.",
      },
      {
        title: "Ses ve kimlik",
        body: "Tanınabilir yüz veya ses referansları için rıza kaydı gerekir.",
      },
      {
        title: "Kaynak bilgisi",
        body: "Dönüşümler, sağlayıcılar, promptlar ve bilinen kaynak ayrıntıları manifeste yazılır.",
      },
    ],
  },
} satisfies Messages["wizard"];
