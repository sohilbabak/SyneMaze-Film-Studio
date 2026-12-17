import type { Messages } from "../..";

// Workspace overview messages. The heading `title` is asserted by the e2e suite (in English).
// The logline, shot codes and the review note come from lib/demo-data.ts and are passed in.
// Shot codes sit before "plan" ("02B planı") so a case suffix lands on "plan", never on the code.
export const overview = {
  title: "Filmin tamamı, tek bakışta.",
  // Shown once, on the first Overview after Create project in the wizard.
  createdNote:
    "Çevrim dışı demo örnek prodüksiyonu açtı. Brifiniz onu planlamak için kullanılmadı.",
  dismiss: "Kapat",
  loglineLabel: "Logline",
  facts: (scenes: number, shots: number, seconds: number, target: number) =>
    `${scenes} sahne · ${shots} plan · ${target} saniyenin ${seconds} saniyesi kurgulandı`,
  workflowTitle: "Film ne aşamada",
  progressLabel: "İş akışı ilerlemesi",
  // Turkish puts the percent sign first.
  percent: (value: number) => `%${value}`,
  approved: (approved: number, total: number) =>
    `${total} plandan ${approved} plan onaylandı`,
  milestones: [
    "Hikâye onayı",
    "Varlık Kitabı",
    "Storyboard incelemesi",
    "Kaba kurgu",
    "Son inceleme",
    "Dışa aktarım",
  ],
  milestoneState: {
    done: "Bitti",
    current: "Sürüyor",
    next: "Başlamadı",
  },
  next: (code: string) => `${code} planını düzelt`,
  nextBody: (code: string, title: string) =>
    `${code} planı (${title}), kurgu birleştirilmeden önce değişiklik gerektiriyor.`,
  sectionsTitle: "Filmin içinde",
  cards: {
    story: "Hikâye",
    storyMeta: (scenes: number, beats: number) =>
      `${scenes} sahne · ${beats} vuruş`,
    assets: "Varlık Kitabı",
    // Turkish does not pluralise after a number, so the English plural branch is dropped.
    assetsMeta: (characters: number, locations: number, props: number) =>
      `${characters} karakter · ${locations} mekân · ${props} aksesuar`,
    storyboard: "Storyboard",
    storyboardMeta: (shots: number, approved: number) =>
      `${shots} plan · ${approved} onaylı`,
    production: "Prodüksiyon",
    productionMeta: (variants: number) =>
      `Karşılaştırılacak ${variants} mock varyant`,
  },
  noteTitle: (code: string) => `${code} planı için açık inceleme notu`,
  noteBy: (author: string, role: string, time: string) =>
    `${author}, ${role} · ${time}`,
  openActivity: "Etkinlik'te aç",
} satisfies Messages["overview"];
