import type { Messages } from "../..";

// Workspace settings messages: project details, team access and local mode.
export const settings = {
  eyebrow: "Proje ayarları",
  title: "Ayarlar",
  body: "Prodüksiyon bilgileri, bu projeyi kimlerin açabileceği ve projenin çevrim dışı demoda nasıl çalıştığı.",

  detailsTitle: "Proje bilgileri",
  projectTitle: "Başlık",
  logline: "Logline",
  type: "Proje türü",
  ratio: "Varsayılan en-boy oranı",
  frameRate: "Kare hızı",
  fps: (value: number) => `${value} fps`,
  save: "Ayarları uygula",
  // Sections unmount on a tab change, so applied values do not outlive the page.
  saved:
    "Uygulandı. Çevrim dışı demo bu değerleri yalnızca bu sayfa açıkken tutar.",

  teamTitle: "Ekip erişimi",
  // Names come from lib/demo-data.ts (team); this is the wording per member.
  members: {
    owner: { role: "Yapımcı · sahip", access: "Tam erişim" },
    reviewer: { role: "İnceleyici", access: "Yalnızca bu paylaşılan proje" },
  },

  localTitle: "Yerel mod",
  localStatus: "Hazır",
  localName: "Deterministik sağlayıcılar",
  localBody:
    "Planlayıcı, görsel, video ve konuşma sağlayıcıları bu bilgisayarda çalışır.",
  localNote:
    "Harici sağlayıcılar kapalı kalır: doğrulanmış bir sağlayıcı sözleşmesi ya da kimlik bilgisi yapılandırılmamıştır.",
} satisfies Messages["settings"];
