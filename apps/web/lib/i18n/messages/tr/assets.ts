import type { Messages } from "../..";

// Workspace assets messages. Asset names, roles, details and rights come from
// lib/demo-data.ts and are shown as they are.
export const assets = {
  title: "Varlık Kitabı",
  body: "Sürümlü referanslar karakterleri, mekânları, aksesuarları ve marka kurallarını plandan plana aynı tutar.",
  stillsNote:
    "Referans görseller, her tasarımın yerine geçen örnek fotoğraflardır: arkadan görülen figürler, mekânlar ve aksesuarlar.",
  listLabel: "Varlık referansları",
  // What one asset is, keyed by the group names in lib/demo-data.ts.
  kinds: {
    Characters: "Karakter",
    Locations: "Mekân",
    Props: "Aksesuar",
    "Brand Kit": "Marka kiti",
  },
  inspectorLabel: "Seçili varlık",
  close: "Ayrıntı panelini kapat",
  description: "Açıklama",
  rights: "Haklar",
  version: "Sürüm",
  versionValue: (version: number) => `Sürüm ${version} · güncel referans`,
} satisfies Messages["assets"];
