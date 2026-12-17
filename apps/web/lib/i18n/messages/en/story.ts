// Workspace story messages. The logline, synopsis, outline, scenes, beats, tone and audience
// are demo content and come from lib/demo-data.ts.
export const story = {
  title: "Story",
  body: "The logline, synopsis and scenes that every shot is planned from.",
  plan: "Plan story locally",
  save: "Save",
  saved: "Saved locally until you leave this page",
  planReady: "Mock plan ready",
  planReadyBody:
    "The local mock planner proposes the scenes and beats already on this page. Approving it changes nothing else.",
  planApproved: "Mock plan approved",
  planApprovedBody:
    "Marked approved for this visit only. No scene, beat or shot was changed, and nothing was sent anywhere.",
  discard: "Discard",
  approve: "Approve plan",
  documentTitle: "Foundation",
  logline: "Logline",
  loglineHint: "One or two sentences, up to 240 characters.",
  synopsis: "Synopsis",
  outline: "Outline",
  outlinePoint: (index: number) => `Outline point ${index}`,
  settingsTitle: "Story settings",
  language: "Language",
  languages: { en: "English", tr: "Turkish" },
  tone: "Tone",
  duration: "Target duration in seconds",
  audience: "Audience",
  approvalTitle: "Human approval required",
  approvalBody:
    "Mock planning follows fixed local rules. It does not judge quality, cultural sensitivity or rights clearance.",
  scenesTitle: "Scenes and beats",
  scenesMeta: (scenes: number, beats: number) =>
    `${scenes} scenes · ${beats} beats`,
  sceneLabel: (index: number, location: string) =>
    `Scene ${index} · ${location}`,
  sceneFacts: (seconds: number, shots: number) =>
    `About ${seconds} seconds · ${shots} shots`,
  beat: (index: number) => `Beat ${index}`,
  sceneShots: (index: number) => `Shots in scene ${index}`,
};
