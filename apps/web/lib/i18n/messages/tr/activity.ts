import type { Messages } from "../..";

// Workspace activity messages: project history, the review thread and the reviewer's decision.
export const activity = {
  eyebrow: "Denetim ve inceleme",
  title: "Etkinlik",
  body: "Düzenlemeler, üretim sonuçları, inceleme kararları ve dışa aktarımlar sırasıyla listelenir.",

  historyTitle: "Proje geçmişi",
  filter: "Göster",
  filters: {
    all: "Tüm olaylar",
    review: "İnceleme",
    generation: "Üretim",
    edit: "Düzenlemeler",
  },
  empty: "Bu türde henüz olay yok.",
  // The history's events, keyed in lib/demo-data.ts; names and shot codes are passed in.
  // A name is followed by a comma and a code by "plan", so neither takes a case suffix.
  events: {
    timelineSaved: {
      label: (revision: number) => `Kurgu revizyonu ${revision} kaydedildi`,
      detail: (name: string, moved: string, before: string) =>
        `${name}, ${moved} planını ${before} planının önüne aldı`,
    },
    variantApproved: {
      label: (letter: string) => `Varyant ${letter} onaylandı`,
      detail: (code: string) => `Plan ${code} · yerel mock video verisi`,
    },
    generationFailed: {
      label: "Üretim başarısız oldu",
      detail: (code: string) =>
        `Plan ${code} · tekrar denenebilir · harici maliyet yok`,
    },
    changesRequested: {
      label: "İncelemede değişiklik istendi",
      detail: (name: string, code: string) =>
        `${name}, ${code} planına yorum yaptı`,
    },
  },

  threadTitle: "İnceleme yorumları",
  open: (count: number) => `${count} açık`,
  // The suffix goes on "plan", never on the code; the screen name takes an apostrophe.
  openTarget: (code: string) => `${code} planını Prodüksiyon'da aç`,
  you: "Siz",
  justNow: "Az önce",
  commentMeta: (role: string, time: string) => `${role} · ${time}`,
  commentLabel: "Yorum ekle",
  commentPlaceholder:
    "Belirli ve uygulanabilir bir prodüksiyon değişikliğini anlatın…",
  post: "Yorumu gönder",
  posted: "Yorum, bu sayfadaki yorumlara eklendi.",
  // Sections unmount on a tab change, so nothing added here outlives the page.
  pageOnly: "Çevrim dışı demoda bu, yalnızca bu sayfa açıkken korunur.",

  // Shown as written (uppercase), so the dotted capital İ is spelled out here.
  decisionEyebrow: "İNCELEME KARARI",
  decisionTitle: (code: string, title: string) => `Plan ${code} · ${title}`,
  decisionBody:
    "Bir durumu ancak seçili varyantı ve kaynak bilgisini inceledikten sonra seçin.",
  approve: "Onayla",
  requestChanges: "Değişiklik iste",
  reject: "Reddet",
  decided: {
    approved: "Onaylandı",
    changes: "Değişiklik istendi",
    rejected: "Reddedildi",
  },
  decisionResult: (decision: string) => `Kararınız: ${decision}`,
  decisionSet: (decision: string) => `Karar verildi: ${decision}.`,
  changeDecision: "Kararı değiştir",
} satisfies Messages["activity"];
