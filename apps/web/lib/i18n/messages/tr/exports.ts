import type { Messages } from "../..";

// Workspace exports messages: presets, a running export, and the manifest as evidence.
// Not named `exports`: that is the module binding in CommonJS. The key in the messages
// object is still `exports`, so read it as `t.exports`.
export const exportsMessages = {
  eyebrow: "Teslim ve kaynak bilgisi",
  title: "Dışa aktarım merkezi",
  body: "Bir teslim formatı ve seçenekleri belirleyin. Çevrim dışı demoda dışa aktarım simüle edilir: hiçbir dosya yazılmaz; kayıt, sağlama toplamıyla birlikte manifesttir.",
  newExport: "Yeni dışa aktarım",
  exporting: "Simüle ediliyor…",

  presetsTitle: "Teslim formatı",
  presets: {
    film: { name: "Film önizlemesi", note: "H.264 ve AAC · inceleme master'ı" },
    vertical: {
      name: "Reels / Shorts",
      note: "H.264 ve AAC · dikey yeniden kadraj",
    },
    square: { name: "Sosyal kare", note: "H.264 ve AAC · sosyal medya karesi" },
  },
  size: (width: number, height: number, ratio: string) =>
    `${width} × ${height} · ${ratio}`,

  optionsTitle: "Seçenekler",
  frameRate: "Kare hızı",
  frameRates: { "24": "24 fps · kaynak", "25": "25 fps", "30": "30 fps" },
  captions: "Altyazı",
  captionModes: {
    sidecar: "Harici WebVTT",
    burned: "Görüntüye gömülü",
    none: "Yok",
  },
  audio: "Ses yüksekliği hedefi",
  audioTargets: {
    preview: "−16 LUFS · önizleme",
    social: "−14 LUFS · sosyal",
  },

  progressLabel: "Dışa aktarım ilerlemesi",
  rendering: (name: string) => `Simüle edilen dışa aktarım: ${name}`,
  percent: (value: number) => `%${value}`,
  stages: {
    video: "Simüle edilen video aşaması",
    audio: "Simüle edilen ses ve altyazı aşaması",
    manifest: "Manifest ve sağlama toplamı ekleniyor",
  },
  runningMeta: (revision: number) =>
    `Çevrim dışı demo · hiçbir dosya yazılmaz · kurgu revizyonu ${revision}`,
  cancel: "Dışa aktarımı iptal et",

  ready: (name: string) => `${name} hazır`,
  readySummary: (
    size: string,
    rate: string,
    captions: string,
    loudness: string,
  ) => `${size} · ${rate} · altyazı: ${captions} · ${loudness}`,
  readyNote:
    "Mock kaynak medyayla yapılmış yerel bir gösterim. Çevrim dışı demo hiçbir dosya yazmaz; kayıt, manifest ve sağlama toplamıdır.",

  announce: {
    started: (name: string) => `Simüle edilen dışa aktarım başladı: ${name}.`,
    done: (name: string) =>
      `Simüle edilen dışa aktarım tamamlandı. ${name}, manifesti ve sağlama toplamıyla birlikte hazır.`,
    cancelled: "Dışa aktarım iptal edildi. Hiçbir şey yazılmadı.",
  },

  manifestTitle: "Prodüksiyon manifesti",
  manifestBody:
    "Her dışa aktarımın taşıdığı kayıt: klipler, kaynak bilgileri ve her dönüşüm; hepsi bir sağlama toplamıyla mühürlenir.",
  manifest: {
    schema: "Şema",
    project: "Proje",
    revision: "Kurgu revizyonu",
    clips: "Klipler",
    transformations: "Dönüşümler",
    checksum: (algorithm: string) => `Sağlama toplamı · ${algorithm}`,
  },
  showJson: "Manifestin tamamı (JSON)",
} satisfies Messages["exports"];
