import type { Messages } from "../..";

// Workspace storyboard messages. Shot codes, titles, actions, cameras and scene titles come
// from lib/demo-data.ts and are passed in.
// Shot codes sit before "plan" ("01A planını") so a case suffix lands on "plan", never on the code.
export const storyboard = {
  title: "Storyboard",
  body: (shots: number, seconds: number, approved: number) =>
    `${shots} plan · ${seconds} saniye · ${approved} onaylı. Varyantları karşılaştırmak için bir planı Prodüksiyon ekranında açın.`,
  layoutLabel: "Düzen",
  grid: "Izgara",
  list: "Liste",
  listLabel: "Planlar",
  // Followed by the provenance badge; the colon makes the pair read as one phrase when spoken.
  listProvenance: "Bu listedeki görseller:",
  frameMeta: (code: string, seconds: number) => `${code} · ${seconds} sn`,
  // Stops before the scene title: the component adds the English title in a lang="en" span.
  scene: (index: number) => `Sahne ${index} ·`,
  details: (size: string, camera: string, location: string) =>
    `${size} · ${camera} · ${location}`,
  // Keyed by the shot status values in lib/demo-data.ts.
  status: {
    Approved: "Onaylandı",
    Review: "İncelemede",
    "Needs changes": "Değişiklik gerekli",
  } as Record<string, string>,
  moveEarlier: (code: string) => `${code} planını daha öne taşı`,
  moveLater: (code: string) => `${code} planını daha sonraya taşı`,
  moved: (code: string, position: number, total: number) =>
    `${code} planı artık ${total} plan içinde ${position}. sırada`,
} satisfies Messages["storyboard"];
