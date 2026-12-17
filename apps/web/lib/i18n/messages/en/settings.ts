// Workspace settings messages: project details, team access and local mode.
export const settings = {
  eyebrow: "Project settings",
  title: "Settings",
  body: "Production details, who can open this project, and how it runs in the offline demo.",

  detailsTitle: "Project details",
  projectTitle: "Title",
  logline: "Logline",
  type: "Project type",
  ratio: "Default aspect ratio",
  frameRate: "Frame rate",
  fps: (value: number) => `${value} fps`,
  save: "Apply settings",
  // Sections unmount on a tab change, so applied values do not outlive the page.
  saved:
    "Applied. The offline demo keeps these values only while this page is open.",

  teamTitle: "Team access",
  // Names come from lib/demo-data.ts (team); this is the wording per member.
  members: {
    owner: { role: "Creator · owner", access: "Full access" },
    reviewer: { role: "Reviewer", access: "This shared project only" },
  },

  localTitle: "Local mode",
  localStatus: "Ready",
  localName: "Deterministic providers",
  localBody: "Planner, image, video and speech run on this machine.",
  localNote:
    "External adapters stay off: no verified provider contract or credential is configured.",
};
