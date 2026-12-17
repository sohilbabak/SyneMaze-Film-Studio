// Workspace frame messages: the project header, the section tabs, page titles and the
// empty state shown for projects that have no data in the offline demo.
// Project titles, types and formats come from lib/demo-data.ts and are passed in.
export const workspace = {
  metaTitle: (section: string, project: string) => `${section} · ${project}`,
  tabsLabel: "Project workspace",
  // Key order is the tab order.
  tabs: {
    overview: "Overview",
    story: "Story",
    assets: "Assets",
    storyboard: "Storyboard",
    production: "Production",
    timeline: "Timeline",
    sponsor: "Sponsor Lab",
    exports: "Exports",
    activity: "Activity",
    settings: "Settings",
  },
  format: (aspectRatio: string, fps: number, rating: string) =>
    `${aspectRatio} · ${fps} fps · ${rating}`,
  statusLabel: "Status",
  status: {
    editing: "Editing",
    storyboard: "Storyboarding",
    review: "In review",
  } as Record<string, string>,
  // Opens the Activity section, where comments and review decisions are.
  openReview: "Open review",
  export: "Export",
  emptyTitle: "No production data in the offline demo",
  emptyBody: (project: string) =>
    `${project} is in your project list to show its format and status. Its story, shots and exports are not part of the offline demo.`,
  openSample: "Open the sample production",
};
