// Studio shell messages: sidebar, top bar, Production guide panel.
export const shell = {
  navLabel: "Studio",
  breadcrumb: "Breadcrumb",
  studio: "Film Studio",
  home: "Home",
  projects: "Projects",
  admin: "System health",
  newProject: "New project",
  assistant: "Production guide",
  signOut: "Sign out",
  openNav: "Open navigation",
  closeNav: "Close navigation",
  closeGuide: "Close guide",
  roles: {
    creator: "Creator",
    reviewer: "Reviewer",
    admin: "Admin",
  },
  offline: {
    title: "Offline demo",
    body: "Local mock adapters only",
  },
  // The guide describes the sample production, The Lantern Signal.
  guide: {
    // The shell follows it with the sample production's title, marked as English.
    eyebrow: "Next step ·",
    title: "Resolve Shot 02B before final review.",
    body: "The reviewer flagged prop continuity. Compare the current variants, hold the receiver silhouette, then retry the failed local fixture.",
    notes: (count: number) =>
      count === 1 ? "1 open review note" : `${count} open review notes`,
    // Stops before the scene title: the shell adds the English title in a lang="en" span.
    notesMeta: "Shot 02B ·",
    open: "Open production",
    boundaryTitle: "Structured data stays primary",
    boundaryBody:
      "This guide suggests actions. Story, assets, approvals and jobs stay in their own workspaces.",
  },
};
