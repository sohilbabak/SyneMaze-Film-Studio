// Types only: neither import reaches the browser.
import type { DemoAccount } from "./auth";
import type { ProjectType } from "./brief";

// Plain records only: client components import this file, so it must not import a package.
// Values computed from these records (manifest, sponsor geometry) live in lib/demo-server.ts.

// The language the demo content is written in. An element that shows a passage of it (logline,
// story, notes, shot design, prompts) carries lang={DEMO_LANG}, so on a Turkish page a screen
// reader reads it in English and CSS uppercase keeps English letters (WCAG 3.1.2).
export const DEMO_LANG = "en";

export const demoProject = {
  id: "project_lantern_signal",
  ownerId: "user_creator_demo",
  title: "The Lantern Signal",
  type: "Branded Content",
  // The type's id: look the type up by this, never by its wording.
  typeKey: "branded_content" as ProjectType,
  status: "editing",
  aspectRatio: "16:9",
  fps: 24,
  durationTarget: 42,
  updatedAt: "18 Aug · 14:32",
  progress: 74,
  language: "English",
  contentRating: "Family",
  // The rating's id (wizard.settings.ratings): look it up by this, never by its wording.
  ratingKey: "family" as const,
  logline: "A young sound recordist follows a mysterious lantern signal across a rain-soaked coast and discovers a community protecting the night sky.",
  synopsis: "When Elif records a repeating tone hidden inside a storm, she leaves the city with her field recorder and meets Cem at an abandoned lighthouse. Together they trace the signal to a volunteer observatory where one final lantern alignment brings the coast back into view.",
  outline: ["The storm carries a signal", "The lighthouse reveals a second listener", "A shared decision restores the horizon"],
};

// Story: the tone and audience shown beside the outline, and two beats per scene.
export const storySettings = { tone: "Intimate coastal mystery", audience: "Families and curious adults" };
export const sceneBeats: Record<string, string[]> = {
  scene_1: ["The storm masks a repeating tonal pulse.", "Elif chooses to follow the visual marker."],
  scene_2: ["Elif reaches the lighthouse as the beam turns inland.", "Cem matches the pulse on a handmade receiver."],
  scene_3: ["Volunteers carry lanterns along the ridge.", "The final alignment reveals the protected horizon."],
};

// Overview: milestones before this index are done, this one is in progress, the rest have not started.
export const currentMilestone = 3;

export const scenes = [
  { id: "scene_1", number: 1, title: "Static in the Rain", location: "Night bus terminal", summary: "Elif isolates a tonal pulse inside the city storm.", beats: 2 },
  { id: "scene_2", number: 2, title: "The Lighthouse", location: "Koru Coast", summary: "Cem recognizes the rhythm and points toward the dark observatory.", beats: 2 },
  { id: "scene_3", number: 3, title: "A Clear Horizon", location: "Hill observatory", summary: "They align the lanterns and the hidden community appears.", beats: 2 },
];

export const initialShots = [
  { id: "shot_1", scene: 1, code: "01A", title: "Rain frequency", duration: 5, size: "Wide", camera: "Low angle · push-in", location: "Bus terminal", characters: ["Elif"], action: "Elif lifts the recorder as buses dissolve into rain.", prompt: "Cinematic wet terminal at blue hour, practical sodium light, sound recordist in yellow rain shell, restrained film grain", status: "Approved", tone: "violet" },
  { id: "shot_2", scene: 1, code: "01B", title: "Signal on glass", duration: 4, size: "Insert", camera: "Macro · rack focus", location: "Bus terminal", characters: ["Elif"], action: "The waveform repeats in the reflection of a lantern sticker.", prompt: "Macro recorder waveform reflected in rain glass, amber marker, physically plausible optics", status: "Approved", tone: "amber" },
  { id: "shot_3", scene: 2, code: "02A", title: "Lighthouse approach", duration: 7, size: "Extreme wide", camera: "Crane rise", location: "Koru Coast", characters: ["Elif", "Cem"], action: "Two figures cross the black rocks under the rotating beam.", prompt: "Original coastal lighthouse in heavy mist, two small silhouettes, slow crane reveal, no real brands", status: "Review", tone: "blue" },
  { id: "shot_4", scene: 2, code: "02B", title: "Second listener", duration: 6, size: "Medium", camera: "Shoulder · gentle orbit", location: "Lighthouse", characters: ["Cem"], action: "Cem tunes a handmade receiver to the same pulse.", prompt: "Warm lighthouse workshop, handmade radio receiver, practical lantern, grounded human performance", status: "Needs changes", tone: "gold" },
  { id: "shot_5", scene: 3, code: "03A", title: "Lantern alignment", duration: 8, size: "Tracking wide", camera: "Lateral track", location: "Observatory", characters: ["Elif", "Cem"], action: "Lanterns ignite in a deliberate line toward the dome.", prompt: "Hill observatory before dawn, volunteers align warm lanterns, lateral cinema track, natural haze", status: "Approved", tone: "green" },
  { id: "shot_6", scene: 3, code: "03B", title: "The horizon returns", duration: 7, size: "Hero wide", camera: "Dolly out · crane", location: "Observatory", characters: ["Elif", "Cem"], action: "The city lights dim and a field of stars resolves above them.", prompt: "Pre-dawn coast with protected dark sky, authentic star field, quiet human scale, premium final frame", status: "Approved", tone: "rose" },
];

export const assetGroups = {
  Characters: [
    { name: "Elif Kaya", meta: "Lead · field sound recordist", detail: "Yellow shell, compact recorder, observant physicality", rights: "Original character · approved", version: 3, initials: "EK" },
    { name: "Cem Arın", meta: "Supporting · lighthouse keeper", detail: "Wool layers, handmade receiver, calm speaking voice", rights: "Original character · approved", version: 2, initials: "CA" },
  ],
  Locations: [
    { name: "Koru Coast", meta: "Rock coast · predawn", detail: "No identifiable real property; mist, black basalt and directional beacon", rights: "Original location design", version: 2, initials: "KC" },
    { name: "Hill Observatory", meta: "Community site · night", detail: "Copper dome, dark-sky rules, warm path lanterns", rights: "Original location design", version: 4, initials: "HO" },
  ],
  Props: [{ name: "Field Recorder", meta: "Hero prop · narrative signal", detail: "Unbranded, graphite body, amber waveform UI", rights: "Original prop design", version: 2, initials: "FR" }],
  "Brand Kit": [{ name: "SyneMaze Studio", meta: "Sponsor overlay · approved", detail: "Warm gold on plum; 5% safe margin; never over faces", rights: "Usage approved for demo", version: 3, initials: "SM" }],
};

// A variant's label comes from its take letter (production.variantLabel); duration is in seconds.
export const variants = [
  { id: "variant_a", source: "Mock", model: "synemaze-motion-fixture-v1", resolution: "1280×720", duration: 6, state: "Approved", note: "Stronger silhouette continuity", tone: "blue" },
  { id: "variant_b", source: "Mock", model: "synemaze-motion-fixture-v1", resolution: "1280×720", duration: 6, state: "Ready", note: "More visible practical light", tone: "gold" },
  { id: "variant_c", source: "Mock", model: "synemaze-motion-fixture-v1", resolution: "1280×720", duration: 6, state: "Ready", note: "Off-centre framing, cooler and dimmer light", tone: "violet" },
];
// The note on a variant that Production generates in the offline demo.
export const generatedVariantNote = "Deterministic retry with locked prop silhouette";

// The ids of the local adapters (packages/providers); common.adapters names each one.
export type AdapterId = "mock-planner" | "mock-image" | "mock-video" | "mock-speech";

// kind: production.jobKinds. provider: the adapter's id (common.adapters). error: production.jobErrors.
export const jobs: { id: string; shotId: string; kind: "video" | "image"; provider: AdapterId; state: string; attempts: number; cost: string; time: string; error?: "interrupted" }[] = [
  { id: "job_104", shotId: "shot_3", kind: "video", provider: "mock-video", state: "Succeeded", attempts: 1, cost: "$0.00 fixture", time: "14:22" },
  { id: "job_103", shotId: "shot_6", kind: "image", provider: "mock-image", state: "Succeeded", attempts: 1, cost: "$0.00 fixture", time: "14:08" },
  { id: "job_102", shotId: "shot_4", kind: "video", provider: "mock-video", state: "Failed", attempts: 1, cost: "$0.00 fixture", time: "13:51", error: "interrupted" },
];

// key: the track's name (timeline.trackNames). label: the clip's id, and its name on screen;
// clip names are content and stay as they are. The caption clip has no name, only a count of
// cues and a language code, so its label is an id and the screen words it (timeline.captionCues).
export const timelineTracks = [
  { key: "video", kind: "video", items: [{ label: "01A", start: 0, width: 13, tone: "violet" }, { label: "01B", start: 13, width: 11, tone: "amber" }, { label: "02A", start: 24, width: 17, tone: "blue" }, { label: "02B", start: 41, width: 15, tone: "gold" }, { label: "03A", start: 56, width: 20, tone: "green" }, { label: "03B", start: 76, width: 18, tone: "rose" }] },
  { key: "titles", kind: "overlay", items: [{ label: "The Lantern Signal", start: 1, width: 15, tone: "neutral" }, { label: "SyneMaze logo", start: 69, width: 24, tone: "amber" }] },
  { key: "narration", kind: "audio", items: [{ label: "Elif VO · take 2", start: 8, width: 35, tone: "wave" }, { label: "Cem dialogue", start: 48, width: 22, tone: "wave" }] },
  { key: "music", kind: "audio", items: [{ label: "Coastal pulse", start: 0, width: 94, tone: "wave" }] },
  { key: "captions", kind: "caption", items: [{ label: "captions-en", cues: 6, lang: "EN", start: 8, width: 62, tone: "caption" }] },
] as const;
export type TrackKey = (typeof timelineTracks)[number]["key"];

// Sponsor Lab: the logo placements on the cut, the frame, the cut's length and the safe area.
// Sponsor Lab draws these and shows the geometry computed from them (lib/demo-server.ts).
export const sponsorPlacements = [{ startSeconds: 30, endSeconds: 36, x: 1450, y: 842, width: 320, height: 108 }, { startSeconds: 37, endSeconds: 42, x: 1450, y: 842, width: 320, height: 108 }];
export const sponsorFrame = { width: 1920, height: 1080 };
export const sponsorDuration = demoProject.durationTarget;
export const sponsorSafeArea = { x: 96, y: 54, width: 1728, height: 972 };

// The saved timeline revision: the Timeline shows it and the export manifest records it.
export const timelineRevision = 7;

// role: shell.roles. time: today's, shown with common.today. state: activity.decided.
export const comments = [{ author: "Deniz Aral", role: "reviewer" as const, shotId: "shot_4", body: "The receiver silhouette changes after the orbit. Please hold the prop shape and keep the warm practical below Cem’s eye line.", time: "13:58", state: "changes" as const }];
// key: the event's wording (activity.events), filled with the names and shot codes here.
// kind: the Activity filter it falls under. status: the outcome its icon shows, if any.
export type ActivityEvent = { time: string; kind: "review" | "generation" | "edit"; status?: "ok" | "warn" | "err" } & (
  | { key: "timelineSaved"; revision: number; by: string; moved: string; before: string }
  | { key: "variantApproved"; letter: string; code: string }
  | { key: "generationFailed"; code: string }
  | { key: "changesRequested"; by: string; code: string }
);
export const activity: ActivityEvent[] = [
  { key: "timelineSaved", revision: 7, by: "Mira", moved: "02A", before: "02B", time: "14:32", kind: "edit" },
  { key: "variantApproved", letter: "A", code: "02A", time: "14:24", kind: "review", status: "ok" },
  { key: "generationFailed", code: "02B", time: "13:51", kind: "generation", status: "err" },
  { key: "changesRequested", by: "Deniz", code: "02B", time: "13:48", kind: "review", status: "warn" },
];

// Who can open The Lantern Signal, as Settings lists them: the owner, and the reviewer who
// wrote the demo comment. The key picks the role, access wording and icon (settings.members).
export const team = [
  { key: "owner", name: "Mira Demir" },
  { key: "reviewer", name: comments[0]!.author },
] as const;

// progress: null for a project with no production data in the offline demo, so lists show its
// status alone and never a percentage nothing backs.
export const projectList = [
  demoProject,
  { ...demoProject, id: "project_salt_air", title: "Salt Air / 30", type: "Social Video", typeKey: "social_video" as ProjectType, status: "storyboard", aspectRatio: "9:16", progress: null, updatedAt: "17 Aug · 17:10" },
  { ...demoProject, id: "project_echo_room", title: "Echo Room", type: "Short Drama", typeKey: "short_drama" as ProjectType, status: "review", aspectRatio: "1:1", progress: null, updatedAt: "15 Aug · 09:46" },
];

// The projects a list shows to a role: a reviewer sees the shared sample only. For lists and
// labels only; each project page enforces access on the server itself.
export function visibleProjects(role: DemoAccount["role"]) {
  return role === "reviewer" ? projectList.filter((project) => project.id === demoProject.id) : projectList;
}
