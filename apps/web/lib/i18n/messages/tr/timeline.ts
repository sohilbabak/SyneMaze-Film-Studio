import type { Messages } from "../..";

// Workspace timeline messages: a deliberately simple editor.
export const timeline = {
  eyebrow: "Kurgu",
  title: (revision: number) => `Revizyon ${revision}`,
  body: "Altı plan sırasıyla; başlıklar, ses ve altyazılarla birlikte. İncelemek için bir klip seçin; Oynat düğmesine basın ya da oynatma imlecini sürükleyerek ileri geri sarın.",
  // Sections unmount on a tab change, so edits live only while this page is open.
  saved: "Düzenlemeler bu sayfa açıkken korunur",
  saving: "Uygulanıyor…",

  shotTitle: (code: string, title: string) => `Plan ${code} · ${title}`,
  preview: "Önizleme",
  play: "Oynat",
  pause: "Duraklat",
  toStart: "Başa dön",
  position: (now: string, total: string) => `${now} / ${total}`,
  playhead: "Oynatma imleci",
  // Spoken as aria-valuetext: "00:12, toplam 00:47".
  playheadAt: (now: string, total: string) => `${now}, toplam ${total}`,
  tracks: "Kanallar",
  // Keyed by the track keys in lib/demo-data.ts.
  trackNames: {
    video: "Video",
    titles: "Başlık + bindirme",
    narration: "Anlatım",
    music: "Müzik + Efekt",
    captions: "Altyazı",
  },
  // Turkish does not pluralise after a number.
  items: (count: number) => `${count} klip`,
  // The caption clip's name: its cue count and the language code of its captions ("EN").
  captionCues: (count: number, lang: string) => `${count} altyazı · ${lang}`,

  inspector: "Seçili klip",
  facts: {
    start: "Başlangıç",
    length: "Süre",
    end: "Bitiş",
  },
  seconds: (value: string) => `${value} sn`,
  transition: "Giriş geçişi",
  transitions: {
    cut: "Kesme",
    crossfade: "Çapraz geçiş · 8 kare",
  },
  volume: "Klip sesi",
  volumeValue: (value: number) => `%${value}`,
  mute: "Klibi sessize al",
  noSettings:
    "Bu düzenleyicide başlıklar, bindirmeler ve altyazılar yalnızca zamanlama taşır.",
} satisfies Messages["timeline"];
