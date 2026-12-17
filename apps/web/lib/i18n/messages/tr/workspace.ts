import type { Messages } from "../..";

// Workspace frame messages: the project header, the section tabs, page titles and the
// empty state shown for projects that have no data in the offline demo.
// Project titles, types and formats come from lib/demo-data.ts and are passed in.
export const workspace = {
  metaTitle: (section: string, project: string) => `${section} · ${project}`,
  tabsLabel: "Proje çalışma alanı",
  // Key order is the tab order.
  tabs: {
    overview: "Genel Bakış",
    story: "Hikâye",
    assets: "Varlık Kitabı",
    storyboard: "Storyboard",
    production: "Prodüksiyon",
    timeline: "Kurgu",
    sponsor: "Sponsor Lab",
    exports: "Dışa Aktarım",
    activity: "Etkinlik",
    settings: "Ayarlar",
  },
  format: (aspectRatio: string, fps: number, rating: string) =>
    `${aspectRatio} · ${fps} fps · ${rating}`,
  statusLabel: "Durum",
  status: {
    editing: "Kurguda",
    storyboard: "Storyboard'da",
    review: "İncelemede",
  } as Record<string, string>,
  // Opens the Activity section, where comments and review decisions are.
  openReview: "İncelemeyi aç",
  export: "Dışa aktar",
  emptyTitle: "Çevrim dışı demoda prodüksiyon verisi yok",
  // The project name stays in the nominative, so no case suffix is attached to it.
  emptyBody: (project: string) =>
    `${project}, formatını ve durumunu göstermek için proje listenizde yer alıyor. Hikâyesi, planları ve dışa aktarımları çevrim dışı demoya dahil değil.`,
  openSample: "Örnek prodüksiyonu aç",
} satisfies Messages["workspace"];
