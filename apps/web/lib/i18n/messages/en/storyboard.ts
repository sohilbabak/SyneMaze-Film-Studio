// Workspace storyboard messages. Shot codes, titles, actions, cameras and scene titles come
// from lib/demo-data.ts and are passed in.
export const storyboard = {
  title: "Storyboard",
  body: (shots: number, seconds: number, approved: number) =>
    `${shots} shots · ${seconds} seconds · ${approved} approved. Open a shot to compare its variants in Production.`,
  layoutLabel: "Layout",
  grid: "Grid",
  list: "List",
  listLabel: "Shots",
  listProvenance: "Stills in this list",
  frameMeta: (code: string, seconds: number) => `${code} · ${seconds} s`,
  // Stops before the scene title: the component adds the English title in a lang="en" span.
  scene: (index: number) => `Scene ${index} ·`,
  details: (size: string, camera: string, location: string) =>
    `${size} · ${camera} · ${location}`,
  // Keyed by the shot status values in lib/demo-data.ts.
  status: {
    Approved: "Approved",
    Review: "In review",
    "Needs changes": "Needs changes",
  } as Record<string, string>,
  moveEarlier: (code: string) => `Move shot ${code} earlier`,
  moveLater: (code: string) => `Move shot ${code} later`,
  moved: (code: string, position: number, total: number) =>
    `Shot ${code} is now ${position} of ${total}`,
};
