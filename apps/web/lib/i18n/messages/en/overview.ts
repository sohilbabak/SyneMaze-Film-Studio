// Workspace overview messages. The heading `title` is asserted by the e2e suite.
// The logline, shot codes and the review note come from lib/demo-data.ts and are passed in.
export const overview = {
  title: "The whole film, at a glance.",
  // Shown once, on the first Overview after Create project in the wizard.
  createdNote:
    "The offline demo opened the sample production. Your brief was not used to plan it.",
  dismiss: "Dismiss",
  loglineLabel: "Logline",
  facts: (scenes: number, shots: number, seconds: number, target: number) =>
    `${scenes} scenes · ${shots} shots · ${seconds} of ${target} seconds cut`,
  workflowTitle: "Where the film stands",
  progressLabel: "Workflow progress",
  percent: (value: number) => `${value}%`,
  approved: (approved: number, total: number) =>
    `${approved} of ${total} shots approved`,
  milestones: [
    "Story approved",
    "Asset Bible ready",
    "Storyboard review",
    "Timeline assembled",
    "Final review",
    "Export",
  ],
  milestoneState: {
    done: "Done",
    current: "In progress",
    next: "Not started",
  },
  next: (code: string) => `Resolve Shot ${code}`,
  nextBody: (code: string, title: string) =>
    `Shot ${code}, ${title}, needs changes before the timeline can be assembled.`,
  sectionsTitle: "Inside the film",
  cards: {
    story: "Story",
    storyMeta: (scenes: number, beats: number) =>
      `${scenes} scenes · ${beats} beats`,
    assets: "Asset Bible",
    assetsMeta: (characters: number, locations: number, props: number) =>
      `${characters} characters · ${locations} locations · ${props} prop${props === 1 ? "" : "s"}`,
    storyboard: "Storyboard",
    storyboardMeta: (shots: number, approved: number) =>
      `${shots} shots · ${approved} approved`,
    production: "Production",
    productionMeta: (variants: number) =>
      `${variants} mock variants to compare`,
  },
  noteTitle: (code: string) => `Open review note on Shot ${code}`,
  noteBy: (author: string, role: string, time: string) =>
    `${author}, ${role} · ${time}`,
  openActivity: "Open in Activity",
};
