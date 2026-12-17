import type { Messages } from "../..";

// Workspace Sponsor Lab messages: measured overlay geometry and the research boundary.
export const sponsor = {
  eyebrow: "Sponsor kanıtı",
  title: "Sponsor Lab",
  body: "Bindirme geometrisi, 7 numaralı kurgu revizyonundaki logo yerleşimlerinden hesaplanır; böylece herkes aynı sonucu yeniden elde edebilir. Doğrulanmış bir yöntemi olmayan araştırma metrikleri Ölçülmedi olarak gösterilir.",

  figureCaption: (width: number, height: number, seconds: number) =>
    `Kapanış planında logo bindirmesi · ${width} × ${height} kare · ${seconds} saniyelik film`,
  safeTag: "Güvenli alan · %5",
  logoTag: (width: number, height: number) => `Logo · ${width} × ${height}`,
  onScreen: "Ekranda",
  interval: (from: string, to: string) => `${from} – ${to} arası`,

  measuredTitle: "Ölçülen geometri",
  reproducible: (version: string) => `Tekrarlanabilir · ${version}`,
  metrics: {
    exposure: {
      label: "Görünme süresi",
      detail: "Bindirme aralıklarının toplamı",
    },
    share: {
      label: "Filmdeki payı",
      detail: "Görünme süresinin film süresine oranı",
    },
    area: {
      label: "Ortalama kare alanı",
      detail: "Bindirme alanının kare alanına oranı",
    },
    distance: {
      label: "Merkeze uzaklık",
      detail: "0 merkez, 1 köşe demektir",
    },
    appearances: { label: "Görünme sayısı", detail: "Ayrı bindirme aralıkları" },
    violations: {
      label: "Güvenli alan ihlalleri",
      detail: "%5 kenar payının dışındaki yerleşimler",
    },
  },
  seconds: (value: string) => `${value} sn`,
  percent: (value: string) => `%${value}`,

  brandTitle: "Marka kiti",
  // Follows the brand kit's description, which the component shows in English (demo content).
  brandMeta: (version: number) => `· sürüm ${version}`,

  notMeasuredTitle: "Ölçülmedi",
  notMeasuredBody:
    "Bunlar için doğrulanmış bir yöntem ya da kanıt yapılandırılmadığından ürün bunları raporlamaz.",
  notMeasured: "Ölçülmedi",
  research: [
    "İzleyici dikkati",
    "Duygu analizi",
    "Satış artışı ve ROI",
    "Bağlamsal marka güvenliği",
    "Bilgisayarlı görüyle görünürlük",
  ],

  inputs: "Formül girdileri (JSON)",
} satisfies Messages["sponsor"];
