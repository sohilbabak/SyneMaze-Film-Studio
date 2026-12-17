// "4, 6 or 8": a list whose last two items are joined by a word.
const list = (items: readonly (string | number)[], word: string) =>
  items.length < 2
    ? items.join("")
    : `${items.slice(0, -1).join(", ")} ${word} ${items.at(-1)}`;

// Workspace production messages: the focused shot editor.
export const production = {
  eyebrow: (scene: number) => `Scene ${scene} · Shot editor`,
  title: (code: string, title: string) => `Shot ${code} · ${title}`,
  shotNav: "Shots",
  previousShot: (code: string, title: string) =>
    `Previous shot: ${code} · ${title}`,
  nextShot: (code: string, title: string) => `Next shot: ${code} · ${title}`,
  shotPosition: (index: number, total: number) => `${index} of ${total}`,

  filmstrip: "Variants",
  variantLabel: (letter: string) => `Variant ${letter}`,
  // The component follows it with the variant's note, in English (demo content).
  variantTitle: (label: string) => `${label} ·`,
  approved: "Approved",
  ready: "Ready",
  approve: "Approve variant",
  generateOne: "Generate one variant",
  generatingTile: "Adding fixture",
  newBadge: "New",
  limitHint: "The offline demo keeps four takes per shot.",
  facts: {
    model: "Model",
    resolution: "Resolution",
    duration: "Duration",
    cost: "Cost",
  },
  seconds: (value: number) => `${value} s`,
  // A variant's duration, written as the seeded variants always showed it: "6s".
  variantSeconds: (value: number) => `${value}s`,
  freeCost: "$0.00 · local",

  plan: "Shot plan",
  planFacts: {
    camera: "Camera",
    size: "Framing",
    duration: "Planned length",
    location: "Location",
    characters: "Characters",
  },

  panel: "Shot panel",
  tabGenerate: "Generate",
  tabJobs: "Jobs",
  adapterTitle: "Local mock fixtures",
  adapterBody:
    "Generating adds a prepared take of this shot, labelled Mock fixture. It runs offline and sends nothing to an external model.",
  // The adapter's declared capabilities, as packages/providers reports them.
  adapterCaps: (
    inputs: readonly string[],
    durations: readonly number[],
    canExtend: boolean,
  ) =>
    `Declared by the mock video adapter: ${list(inputs, "and")} input · ${list(durations, "or")} seconds · ${canExtend ? "can extend" : "no extend"}`,
  inputs: { text: "text", image: "image", video: "video", audio: "audio" },
  prompt: "Prompt",
  duration: "Duration",
  durationOption: (value: number) => `${value} seconds`,
  durationHint: (value: number) => `The shot is planned at ${value} s.`,
  ratio: "Aspect ratio",
  generate: "Generate variant",
  generating: "Adding fixture…",

  // Stays true after later jobs succeed; the time is the failed job's, from the demo data.
  failedTitle: (time: string) =>
    `An earlier video job for this shot failed at ${time}.`,
  retry: "Retry",
  retried: (attempt: number) => `Retry succeeded on attempt ${attempt}.`,

  jobsTitle: "Job history",
  jobMeta: (provider: string, attempt: number, time: string) =>
    `${provider} · attempt ${attempt} · ${time}`,
  // kind is a jobKinds value: "Video · Shot 02B".
  jobLabel: (kind: string, code: string) => `${kind} · Shot ${code}`,
  jobKinds: { video: "Video", image: "Image" },
  jobErrors: {
    interrupted: "Fixture interruption inserted to demonstrate retry.",
  },
  jobNow: "Now",
  states: {
    Succeeded: "Succeeded",
    Failed: "Failed",
    Running: "Running",
  },

  announce: {
    generating: "Adding a local mock fixture as the next take.",
    generated: (label: string) =>
      `${label} is ready and showing in the player.`,
    approved: (label: string) => `${label} approved for this shot.`,
  },
};
