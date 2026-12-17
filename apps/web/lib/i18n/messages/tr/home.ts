import type { Messages } from "../..";

// Studio home and projects page messages.
export const home = {
  pageTitle: "Ana sayfa",
  // By the hour on the server's clock (app/studio/page.tsx).
  greeting: {
    morning: "Günaydın",
    afternoon: "İyi günler",
    evening: "İyi akşamlar",
  },
  greetingFor: (greeting: string, name: string) => `${greeting}, ${name}.`,
  greetingPlain: (greeting: string) => `${greeting}.`,
  promptTitle: "Bugün ne hazırlıyorsunuz?",
  reviewTitle: "İnceleme sıranız",
  // No case suffix on the title; Turkish does not pluralise after a number.
  reviewBody: (title: string, notes: number) =>
    `${title} sizinle paylaşıldı. ${notes} inceleme notu açık.`,
  continueTitle: "Kaldığınız yerden devam edin",
  sharedTitle: "Sizinle paylaşılanlar",
  continueAction: "Düzenlemeye devam et",
  reviewAction: "İncelemeyi aç",
  moreTitle: "Diğer projeler",
  allProjects: "Tüm projeler",
  formatsTitle: "Bir formatla başlayın",
  progressLabel: "İş akışı ilerlemesi",
  progress: (percent: number) => `%${percent} tamamlandı`,
  meta: (type: string, ratio: string) => `${type} · ${ratio}`,
  status: {
    editing: "Kurguda",
    storyboard: "Storyboard'da",
    review: "İncelemede",
  },
  stats: {
    // Every count in the strip belongs to one project, so the title names it.
    title: (project: string) => `Yerel mock veri · ${project}`,
    note: "Sayılar, çevrim dışı demodaki bu projenin örnek verisinden gelir; kullanım rakamı değildir.",
    approvedShots: "Onaylı planlar",
    ratio: (part: number, whole: number) => `${part} / ${whole}`,
    openNotes: "Açık inceleme notları",
    failedJobs: "Başarısız mock işler",
  },
  projects: {
    pageTitle: "Projeler",
    title: "Projeler",
    body: "Bu çevrim dışı çalışma alanındaki tüm prodüksiyonlar.",
    reviewerBody: "İnceleme için sizinle paylaşılan prodüksiyonlar.",
    listLabel: "Projeler",
  },
} satisfies Messages["home"];
