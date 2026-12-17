// New-project wizard messages.
export const wizard = {
  pageTitle: "New project",
  progressLabel: "Project creation progress",
  stepDone: "Completed",
  steps: ["Format", "Brief", "Settings", "Rights"],
  back: "Back",
  next: "Continue",
  create: "Create project",
  demoNote: "Offline demo: this opens the sample production.",
  type: {
    eyebrow: "Start a production",
    title: "What are you making?",
    body: "Pick the closest fit. You can change it later.",
    groupLabel: "Project type",
  },
  brief: {
    eyebrow: "Creative foundation",
    title: "Give the story a clear starting point.",
    body: "A title and a few sentences are enough. In the offline demo nothing you write here is planned or generated: the wizard opens the sample production.",
    briefLabel: "Brief or script",
    carriedHint: "Carried over from your prompt.",
    titleLabel: "Project title",
    audienceLabel: "Target audience",
    audienceSample: "Curious adults and families, 18–45",
    styleLabel: "Visual style",
    styleSample: "Coastal mystery, blue-hour practical light",
  },
  settings: {
    eyebrow: "Delivery frame",
    title: "Set the first production target.",
    body: "Exports can create more aspect ratios from the approved timeline.",
    language: "Language",
    english: "English",
    turkish: "Turkish",
    duration: "Duration target, in seconds",
    ratio: "Aspect ratio",
    fps: "Frame rate",
    fpsOption: (rate: number) => `${rate} fps`,
    rating: "Content rating",
    ratings: {
      family: "Family",
      general: "General",
      mature: "Mature",
    },
    mode: "Start mode",
    modeMock: "Deterministic local providers",
    noticeTitle: "Offline mock mode",
    // `label` is the provenance label of a mock fixture (common.provenance.mock).
    noticeBody: (label: string) =>
      `In this mode story plans, stills and clips are fixed local fixtures, each labelled ${label}. No external AI provider is called.`,
  },
  rights: {
    eyebrow: "Rights and responsibility",
    title: "Confirm your production inputs.",
    body: "Every input gets a declaration and a provenance record.",
    panelTitle: "Media rights confirmation",
    panelBody:
      "Confirm that you own or are authorised to use the media you bring in, and that identifiable face or voice references have appropriate consent.",
    checkTitle: "I have the rights to use these inputs.",
    checkBody:
      "I understand the project keeps this declaration with the asset record.",
    rules: [
      {
        title: "Images and video",
        body: "No unauthorised copyrighted uploads and no face replacement without consent.",
      },
      {
        title: "Voice and identity",
        body: "Consent records are required for identifiable face or voice references.",
      },
      {
        title: "Provenance",
        body: "Transforms, providers, prompts and known source details go into the manifest.",
      },
    ],
  },
};
