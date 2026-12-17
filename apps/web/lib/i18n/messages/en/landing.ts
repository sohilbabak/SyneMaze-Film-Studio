// Landing page messages. Nothing here may claim customers, usage, prices or generated media:
// see "Explicit non-claims" in docs/PRODUCT_SPEC.md.
// Only UI wording lives here. Names of the demo productions, their types, ratios, shot codes
// and shot titles come from lib/demo-data.ts and are passed in, so they are never translated.
export const landing = {
  nav: {
    label: "Primary",
    workflow: "Workflow",
    samples: "Sample productions",
    provenance: "Provenance",
    signIn: "Sign in",
  },
  hero: {
    title: "From first spark to final frame.",
    body: "Plan the story, direct every shot and export with provenance attached.",
    caption: (film: string) => `${film} · sample production`,
  },
  // The "Watch the demo" dialog: a silent screen recording of the six-step demo path.
  // scripts/record-demo.ts reads `step` and the step titles for the captions it burns in.
  demo: {
    open: "Watch the demo",
    title: "The demo in six steps",
    note: "A screen recording of the offline demo, driven by a script and without sound. The cursor and the step captions were added for viewing. Every image in it is a labelled stand-in: nothing in it was generated.",
    video: "Screen recording of the six-step demo path",
    stepsTitle: "What the recording shows",
    step: (number: number, total: number) => `Step ${number} of ${total}`,
    steps: [
      {
        title: "Write a brief",
        body: "Type a sentence in the prompt box and press Start project. The box carries the brief to the next step; it generates nothing.",
      },
      {
        title: "Sign in",
        body: "The Creator account is pre-filled. Press Enter Film Studio.",
      },
      {
        title: "Set up the project",
        body: "The wizard brings the brief along. After its four steps, Create project opens the sample production.",
      },
      {
        title: "Open a shot",
        body: "In Storyboard, a shot card opens that shot in Production.",
      },
      {
        title: "Generate a variant",
        body: "Generate variant adds a mock fixture to the shot. Retry marks the failed mock job as succeeded; nothing runs again.",
      },
      {
        title: "Play and export",
        body: "Timeline plays the cut. In Exports, New export runs a simulated export: no file is written, the manifest is the record.",
      },
    ],
    try: "Try it yourself",
    close: "Close the demo",
  },
  featured: {
    eyebrow: "Sample production",
    title: (film: string) => `${film}, shot by shot.`,
    body: (shots: number, scenes: number) =>
      `${shots} shots across ${scenes} scenes, ready to open in the offline demo. Every still is a labelled stand-in, not footage.`,
    region: (film: string) => `Shots of ${film}`,
    previous: "Previous shots",
    next: "Next shots",
    shot: (code: string) => `Shot ${code}`,
    // Stops before the scene title: the row adds the English title in a lang="en" span.
    scene: (number: number) => `Scene ${number} ·`,
  },
  formats: {
    title: "What are you making?",
    body: "Pick a format. The project wizard opens on it once you are signed in.",
  },
  samples: {
    title: "Sample productions",
    body: "What ships with the offline demo. Every still carries its label.",
    filterLabel: "Filter sample productions",
    filters: {
      all: "All",
      more: "More samples",
    },
    // A proper noun: the name of the legacy sample. It is not translated, and it is kept here
    // because lib/demo-data.ts has no entry for this production.
    thresholdTitle: "Eşik / The Threshold",
    meta: (type: string, ratio: string) => `${type} · ${ratio}`,
    keyframes: (count: number) => `${count} keyframes`,
    notes: {
      lantern:
        "Stand-in stills for shots of the sample production. They are fixtures, not rendered shots.",
      threshold:
        "Still keyframes from an earlier animatic. They do not move, and no motion is claimed for them.",
      poster: "A demo project. Only its poster ships with the offline demo.",
    },
    // What one still is within its production.
    stills: {
      shot: (code: string, title: string) => `Shot ${code} · ${title}`,
      alternate: (code: string, title: string) =>
        `Shot ${code} · ${title} · alternate still`,
      keyframe: (index: number, total: number) =>
        `Keyframe ${index} of ${total}`,
      poster: "Project poster",
    },
    close: "Close viewer",
  },
  workflow: {
    eyebrow: "Workflow",
    title: "Start with a sentence. Finish with a production.",
    body: "Story data, asset versions, shot intent, review decisions and export evidence stay in one production model, where your team can find them.",
    // Keyed, not listed: landing.tsx pairs each step with its picture by this key.
    steps: {
      story: {
        title: "Shape the story",
        body: "Turn an idea or a script into scenes, beats and shots, with reusable characters, locations, props and brand rules.",
      },
      variants: {
        title: "Direct every variant",
        body: "Request takes through replaceable providers, compare their settings and provenance side by side, then approve the one that earns its place.",
      },
      assembly: {
        title: "Assemble with evidence",
        body: "Cut a focused timeline, add captions and overlays, measure known sponsor geometry and export with a production manifest.",
      },
    },
    takesLabel: (code: string, alternates: number) =>
      `Shot ${code} with ${alternates} alternate stills`,
    timelineLabel: (shots: number) => `The ${shots} shots in timeline order`,
  },
  provenance: {
    eyebrow: "Truthful by design",
    title: "Mock means mock. Unknown means unknown.",
    body: "Every still says where it comes from. External providers stay off without credentials. Even the picture behind this text carries its label.",
    legendLabel: "What each label means",
    labels: {
      mock: "A local stand-in for media a provider would return. Never passed off as real output.",
      legacy:
        "Still keyframes from an earlier animatic. No motion is claimed for them.",
      sample:
        "Licensed stock used as sample media, credited at the foot of this page.",
    },
    notMeasured: {
      label: "Not measured",
      body: "Attention, sentiment, ROI and brand safety stay unmeasured until a real method and evidence exist.",
    },
    caption: "The still behind this panel",
    cta: "Inspect the demo",
  },
  footer: {
    line: "Original SyneMaze product interface · Local development milestone",
    languages: "The interface is available in English and Turkish.",
    navLabel: "Footer",
  },
  credits: {
    open: "Media credits",
    title: "Media credits",
    body: (legacy: string) =>
      `Stock stills are used under the Unsplash and Pexels licences. The keyframes of ${legacy} are SyneMaze's own material.`,
    by: (author: string, source: string) => `${author} on ${source}`,
    newTab: "(opens in a new tab)",
    close: "Close media credits",
  },
};
