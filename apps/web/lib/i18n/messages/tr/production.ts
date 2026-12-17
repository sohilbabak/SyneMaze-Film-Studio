import type { Messages } from "../..";

// "4, 6 veya 8": a list whose last two items are joined by a word.
const list = (items: readonly (string | number)[], word: string) =>
  items.length < 2
    ? items.join("")
    : `${items.slice(0, -1).join(", ")} ${word} ${items.at(-1)}`;

// Workspace production messages: the focused shot editor.
export const production = {
  eyebrow: (scene: number) => `Sahne ${scene} · Plan düzenleyici`,
  title: (code: string, title: string) => `Plan ${code} · ${title}`,
  shotNav: "Planlar",
  previousShot: (code: string, title: string) =>
    `Önceki plan: ${code} · ${title}`,
  nextShot: (code: string, title: string) => `Sonraki plan: ${code} · ${title}`,
  shotPosition: (index: number, total: number) => `${index} / ${total}`,

  filmstrip: "Varyantlar",
  variantLabel: (letter: string) => `Varyant ${letter}`,
  // The component follows it with the variant's note, in English (demo content).
  variantTitle: (label: string) => `${label} ·`,
  approved: "Onaylandı",
  ready: "Hazır",
  approve: "Varyantı onayla",
  generateOne: "Bir varyant üret",
  generatingTile: "Mock veri ekleniyor",
  newBadge: "Yeni",
  limitHint: "Çevrim dışı demo her plan için dört çekim tutar.",
  facts: {
    model: "Model",
    resolution: "Çözünürlük",
    duration: "Süre",
    cost: "Maliyet",
  },
  seconds: (value: number) => `${value} sn`,
  // A variant's duration ("6s" in English).
  variantSeconds: (value: number) => `${value} sn`,
  freeCost: "$0,00 · yerel",

  plan: "Plan ayrıntıları",
  planFacts: {
    camera: "Kamera",
    size: "Kadraj",
    duration: "Öngörülen süre",
    location: "Mekân",
    characters: "Karakterler",
  },

  panel: "Plan paneli",
  tabGenerate: "Üret",
  tabJobs: "İşler",
  adapterTitle: "Yerel mock veri",
  adapterBody:
    "Varyant üretmek, bu planın önceden hazırlanmış bir çekimini Mock veri etiketiyle ekler. Çevrim dışı çalışır ve harici bir modele hiçbir şey göndermez.",
  // The adapter's declared capabilities, as packages/providers reports them.
  adapterCaps: (
    inputs: readonly string[],
    durations: readonly number[],
    canExtend: boolean,
  ) =>
    `Mock video sağlayıcısının bildirdiği: ${list(inputs, "ve")} girdisi · ${list(durations, "veya")} saniye · ${canExtend ? "uzatma var" : "uzatma yok"}`,
  inputs: { text: "metin", image: "görsel", video: "video", audio: "ses" },
  prompt: "Prompt",
  duration: "Süre",
  durationOption: (value: number) => `${value} saniye`,
  // "Plan" is both the shot and the verb "planlamak" in Turkish, so this avoids "plan ... planlandı".
  durationHint: (value: number) => `Planın öngörülen süresi ${value} sn.`,
  ratio: "En-boy oranı",
  generate: "Varyant üret",
  generating: "Mock veri ekleniyor…",

  // Stays true after later jobs succeed; the time is the failed job's, from the demo data.
  // "saat" before the time, so no case suffix has to follow it.
  failedTitle: (time: string) =>
    `Bu plan için önceki bir video işi başarısız oldu (saat ${time}).`,
  retry: "Tekrar dene",
  retried: (attempt: number) =>
    `Tekrar deneme başarılı oldu (${attempt}. deneme).`,

  jobsTitle: "İş geçmişi",
  jobMeta: (provider: string, attempt: number, time: string) =>
    `${provider} · ${attempt}. deneme · ${time}`,
  // kind is a jobKinds value: "Video · Plan 02B".
  jobLabel: (kind: string, code: string) => `${kind} · Plan ${code}`,
  jobKinds: { video: "Video", image: "Görsel" },
  jobErrors: {
    interrupted:
      "Tekrar denemeyi göstermek için mock veriye bilerek bir kesinti eklendi.",
  },
  jobNow: "Şimdi",
  states: {
    Succeeded: "Başarılı",
    Failed: "Başarısız",
    Running: "Çalışıyor",
  },

  announce: {
    generating: "Sonraki çekim olarak yerel mock veri ekleniyor.",
    generated: (label: string) => `${label} hazır, oynatıcıda gösteriliyor.`,
    approved: (label: string) => `${label} bu plan için onaylandı.`,
  },
} satisfies Messages["production"];
