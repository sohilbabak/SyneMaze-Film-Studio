import type { Messages } from "../..";

// Studio shell messages: sidebar, top bar, Production guide panel.
export const shell = {
  navLabel: "Stüdyo",
  breadcrumb: "Sayfa yolu",
  studio: "Film Studio",
  home: "Ana sayfa",
  projects: "Projeler",
  admin: "Sistem sağlığı",
  newProject: "Yeni proje",
  assistant: "Prodüksiyon rehberi",
  signOut: "Çıkış yap",
  openNav: "Menüyü aç",
  closeNav: "Menüyü kapat",
  closeGuide: "Rehberi kapat",
  roles: {
    creator: "Yapımcı",
    reviewer: "İnceleyici",
    admin: "Yönetici",
  },
  offline: {
    title: "Çevrim dışı demo",
    body: "Yalnızca yerel mock sağlayıcılar",
  },
  // The guide describes the sample production, The Lantern Signal.
  guide: {
    // The shell follows it with the sample production's title, marked as English.
    eyebrow: "Sonraki adım ·",
    title: "Son incelemeden önce 02B planındaki sorunu çözün.",
    body: "İnceleyici bir aksesuar devamlılığı sorunu işaretledi. Mevcut varyantları karşılaştırın, alıcının siluetini sabit tutun, ardından başarısız yerel mock işini tekrar deneyin.",
    // Turkish does not pluralise after a number.
    notes: (count: number) => `${count} açık inceleme notu`,
    // Stops before the scene title: the shell adds the English title in a lang="en" span.
    notesMeta: "Plan 02B ·",
    open: "Prodüksiyonu aç",
    boundaryTitle: "Yapılandırılmış veri esas kalır",
    boundaryBody:
      "Bu rehber yapılacakları önerir. Hikâye, varlıklar, onaylar ve işler kendi çalışma alanlarında kalır.",
  },
} satisfies Messages["shell"];
