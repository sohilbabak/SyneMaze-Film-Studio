// Workspace exports messages: presets, a running export, and the manifest as evidence.
// Not named `exports`: that is the module binding in CommonJS. The key in the messages
// object is still `exports`, so read it as `t.exports`.
export const exportsMessages = {
  eyebrow: "Delivery and provenance",
  title: "Export center",
  body: "Choose a delivery frame and options. In the offline demo the export is simulated: no file is written, and the manifest with its checksum is the record.",
  newExport: "New export",
  exporting: "Simulating…",

  presetsTitle: "Delivery frame",
  presets: {
    film: { name: "Film Preview", note: "H.264 and AAC · review master" },
    vertical: {
      name: "Reels / Shorts",
      note: "H.264 and AAC · vertical reframe",
    },
    square: { name: "Square Social", note: "H.264 and AAC · social square" },
  },
  size: (width: number, height: number, ratio: string) =>
    `${width} × ${height} · ${ratio}`,

  optionsTitle: "Options",
  frameRate: "Frame rate",
  frameRates: { "24": "24 fps · source", "25": "25 fps", "30": "30 fps" },
  captions: "Captions",
  captionModes: {
    sidecar: "Sidecar WebVTT",
    burned: "Burned into the picture",
    none: "None",
  },
  audio: "Loudness target",
  audioTargets: {
    preview: "−16 LUFS · preview",
    social: "−14 LUFS · social",
  },

  progressLabel: "Export progress",
  rendering: (name: string) => `Simulated export: ${name}`,
  percent: (value: number) => `${value}%`,
  stages: {
    video: "Simulated video pass",
    audio: "Simulated audio and caption pass",
    manifest: "Attaching the manifest and its checksum",
  },
  runningMeta: (revision: number) =>
    `Offline demo · no file is written · timeline revision ${revision}`,
  cancel: "Cancel export",

  ready: (name: string) => `${name} is ready`,
  readySummary: (
    size: string,
    rate: string,
    captions: string,
    loudness: string,
  ) => `${size} · ${rate} · captions: ${captions} · ${loudness}`,
  readyNote:
    "Local demonstration from mock source media. The offline demo writes no file; the manifest and its checksum are the record.",

  announce: {
    started: (name: string) => `Simulated export started: ${name}.`,
    done: (name: string) =>
      `Simulated export finished. ${name} is ready with its manifest and checksum.`,
    cancelled: "Export cancelled. Nothing was written.",
  },

  manifestTitle: "Production manifest",
  manifestBody:
    "What every export carries: the clips, their provenance and each transformation, sealed by a checksum.",
  manifest: {
    schema: "Schema",
    project: "Project",
    revision: "Timeline revision",
    clips: "Clips",
    transformations: "Transformations",
    checksum: (algorithm: string) => `Checksum · ${algorithm}`,
  },
  showJson: "Full manifest as JSON",
};
