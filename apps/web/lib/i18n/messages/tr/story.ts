import type { Messages } from "../..";

// Workspace story messages. The logline, synopsis, outline, scenes, beats, tone and audience
// are demo content and come from lib/demo-data.ts.
// "Plan" means a shot in this product, so the planner's result is called an "öneri" (proposal).
export const story = {
  title: "Hikâye",
  body: "Her planın dayandığı logline, sinopsis ve sahneler.",
  plan: "Hikâyeyi yerel olarak planla",
  save: "Kaydet",
  saved: "Bu sayfadan ayrılana kadar yerel olarak kaydedildi",
  planReady: "Mock öneri hazır",
  planReadyBody:
    "Yerel mock planlayıcı, bu sayfada zaten bulunan sahneleri ve vuruşları önerir. Onaylamak başka hiçbir şeyi değiştirmez.",
  planApproved: "Mock öneri onaylandı",
  planApprovedBody:
    "Yalnızca bu ziyaret için onaylı olarak işaretlendi. Hiçbir sahne, vuruş veya plan değiştirilmedi ve hiçbir yere hiçbir şey gönderilmedi.",
  discard: "Vazgeç",
  approve: "Öneriyi onayla",
  documentTitle: "Temel",
  logline: "Logline",
  loglineHint: "Bir ya da iki cümle, en fazla 240 karakter.",
  synopsis: "Sinopsis",
  outline: "Ana hatlar",
  outlinePoint: (index: number) => `Ana hat maddesi ${index}`,
  settingsTitle: "Hikâye ayarları",
  language: "Dil",
  languages: { en: "İngilizce", tr: "Türkçe" },
  tone: "Ton",
  duration: "Hedef süre (saniye)",
  audience: "Hedef kitle",
  approvalTitle: "İnsan onayı gerekli",
  approvalBody:
    "Mock planlama sabit yerel kuralları izler. Kaliteyi, kültürel duyarlılığı ya da hak izinlerini değerlendirmez.",
  scenesTitle: "Sahneler ve vuruşlar",
  scenesMeta: (scenes: number, beats: number) =>
    `${scenes} sahne · ${beats} vuruş`,
  sceneLabel: (index: number, location: string) =>
    `Sahne ${index} · ${location}`,
  sceneFacts: (seconds: number, shots: number) =>
    `Yaklaşık ${seconds} saniye · ${shots} plan`,
  beat: (index: number) => `Vuruş ${index}`,
  sceneShots: (index: number) => `Sahne ${index} içindeki planlar`,
} satisfies Messages["story"];
