// Studio home and projects page messages.
export const home = {
  pageTitle: "Home",
  // By the hour on the server's clock (app/studio/page.tsx).
  greeting: {
    morning: "Good morning",
    afternoon: "Good afternoon",
    evening: "Good evening",
  },
  greetingFor: (greeting: string, name: string) => `${greeting}, ${name}.`,
  greetingPlain: (greeting: string) => `${greeting}.`,
  promptTitle: "What are you making today?",
  reviewTitle: "Your review queue",
  reviewBody: (title: string, notes: number) =>
    `${title} is shared with you. ${notes === 1 ? "One review note is" : `${notes} review notes are`} open.`,
  continueTitle: "Continue where you left off",
  sharedTitle: "Shared with you",
  continueAction: "Continue editing",
  reviewAction: "Open review",
  moreTitle: "More projects",
  allProjects: "All projects",
  formatsTitle: "Start from a format",
  progressLabel: "Workflow progress",
  progress: (percent: number) => `${percent}% complete`,
  meta: (type: string, ratio: string) => `${type} · ${ratio}`,
  status: {
    editing: "Editing",
    storyboard: "Storyboard",
    review: "In review",
  },
  stats: {
    // Every count in the strip belongs to one project, so the title names it.
    title: (project: string) => `Local fixture data · ${project}`,
    note: "Counts from this project's sample data in the offline demo, not usage figures.",
    approvedShots: "Approved shots",
    ratio: (part: number, whole: number) => `${part} / ${whole}`,
    openNotes: "Open review notes",
    failedJobs: "Failed mock jobs",
  },
  projects: {
    pageTitle: "Projects",
    title: "Projects",
    body: "Every production in this offline workspace.",
    reviewerBody: "Productions shared with you for review.",
    listLabel: "Projects",
  },
};
