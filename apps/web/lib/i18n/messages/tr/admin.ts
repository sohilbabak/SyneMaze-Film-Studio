import type { Messages } from "../..";

// Admin health messages. The page shows only what it reads; anything else is "Ölçülmedi".
export const admin = {
  pageTitle: "Sistem sağlığı",
  eyebrow: "Yönetim",
  title: "Sistem sağlığı",
  body: "Yerel servisler, kuyruklar, sağlayıcılar, depolama ve kullanım için güvenli işletim meta verileri. Gizli bilgiler burada hiçbir zaman gösterilmez.",
  notMeasured: "Ölçülmedi",
  // "Kuyruk derinliği: Ölçülmedi"
  detail: (label: string, value: string) => `${label}: ${value}`,
  db: {
    label: "PostgreSQL",
    healthy: "Sağlıklı",
    unavailable: "Erişilemiyor",
    fixture: "Mock veri modu",
    // Why, under the value: the health check's own wording, picked by the same state.
    notes: {
      healthy: "PostgreSQL sağlıklı",
      unavailable: "PostgreSQL yapılandırılmış ama erişilemiyor",
      fixture: "PostgreSQL yapılandırılmamış; yerel mock veri deposu etkin.",
    },
  },
  queue: {
    label: "Üretim kuyruğu",
    configured: "Yapılandırıldı",
    local: "Doğrudan yerel",
    depth: "Kuyruk derinliği",
  },
  storage: {
    label: "Özel depolama",
    configured: "Yapılandırıldı",
    fixture: "Mock veri modu",
    size: "Depolanan boyut",
  },
  external: {
    label: "Harici sağlayıcılar",
    value: "Devre dışı",
    none: "Hiçbir sağlayıcı kimlik bilgisi yapılandırılmamış.",
    unused:
      "Sağlayıcı kimlik bilgileri tanımlı, ancak bu sürümde harici sağlayıcı desteği yok.",
  },
  providers: {
    title: "Yerel mock sağlayıcılar",
    body: "Çevrim dışı demonun deterministik sağlayıcıları için yetenek keşfi.",
    ready: "Hazır · mock",
    kinds: {
      text: "Metin",
      image: "Görsel",
      video: "Video",
      speech: "Konuşma",
    },
  },
  usage: {
    title: "Yerel örnek veri",
    projects: "Demo projeleri",
    // "projesindeki" follows the name as its own word, so the name takes no suffix.
    shots: (project: string) => `${project} projesindeki planlar`,
    jobs: (project: string) => `${project} projesindeki mock işler`,
    failedJobs: (project: string) =>
      `${project} projesindeki başarısız mock işler`,
    exports: "Dışa aktarım kayıtları",
    cost: "Harici sağlayıcı maliyeti",
    note: "Çevrim dışı demonun örnek verisinden sayıldı. Bunlar müşteri ya da ticari kullanım rakamları değildir.",
  },
} satisfies Messages["admin"];
