import type { ProjectType } from "./brief";

export type Provenance = "mock" | "legacy" | "sample";
export type MediaSlot =
  | "shot-01a" | "shot-01b" | "shot-02a" | "shot-02b" | "shot-03a" | "shot-03b"
  | "variant-b" | "variant-c" | "variant-d"
  | "char-elif" | "char-cem" | "loc-coast" | "loc-observatory" | "prop-recorder"
  | "project-salt-air" | "project-echo-room"
  | "usecase-film" | "usecase-drama" | "usecase-social" | "hero-wide"
  | "legacy-01" | "legacy-02" | "legacy-03" | "legacy-04" | "legacy-05";
export type MediaItem = {
  src: string; provenance: Provenance; width: number; height: number;   // alt text lives in messages.common.mediaAlt[slot]
  credit?: { author: string; source: "Unsplash" | "Pexels"; url: string };
  // Focal point as "x% y%", each 10 to 90: the crop keeps it in frame and takes zoom around it.
  // Default "50% 50%".
  focus?: string;
  // Brightness factor for a still too dark to read as a thumbnail (MediaFrame, media.css).
  // Default 1. Never edit the file instead.
  exposure?: number;
};

// Slots with no shipped file (MediaFrame shows its fallback); each entry still points at the path the file would have.
export const missingSlots: readonly MediaSlot[] = [];

export const media: Record<MediaSlot, MediaItem> = {
  "shot-01a": { src: "/media/stock/shot-01a.jpg", provenance: "mock", width: 1920, height: 1280, credit: { author: "Aleksandrs Zeltisevs", source: "Unsplash", url: "https://unsplash.com/photos/L1R7Mg_69O0" } },
  "shot-01b": { src: "/media/stock/shot-01b.jpg", provenance: "mock", width: 1920, height: 1280, credit: { author: "Mourad Saadi", source: "Unsplash", url: "https://unsplash.com/photos/TdHkY97lxsg" } },
  "shot-02a": { src: "/media/stock/shot-02a.jpg", provenance: "mock", width: 1920, height: 1278, credit: { author: "Luca Severin", source: "Unsplash", url: "https://unsplash.com/photos/29TzUQFI39o" } },
  "shot-02b": { src: "/media/stock/shot-02b.jpg", provenance: "mock", width: 1920, height: 1080, credit: { author: "Steph Quernemoen", source: "Pexels", url: "https://www.pexels.com/photo/vintage-audio-player-with-warm-sunset-lighting-35582258/" }, focus: "40% 62%" },
  "shot-03a": { src: "/media/stock/shot-03a.jpg", provenance: "mock", width: 1920, height: 1244, credit: { author: "Nguyen Ngoc Tien", source: "Pexels", url: "https://www.pexels.com/photo/misty-outdoor-lantern-pathway-at-night-30567896/" } },
  "shot-03b": { src: "/media/stock/shot-03b.jpg", provenance: "mock", width: 1920, height: 1279, credit: { author: "Evgeni Tcherkasski", source: "Unsplash", url: "https://unsplash.com/photos/ZQYIGGbM110" }, focus: "40% 50%" },
  "variant-b": { src: "/media/stock/variant-b.jpg", provenance: "mock", width: 1920, height: 1281, credit: { author: "Evgeni Tcherkasski", source: "Unsplash", url: "https://unsplash.com/photos/SHA85I0G8K4" } },
  "variant-c": { src: "/media/stock/variant-c.jpg", provenance: "mock", width: 1920, height: 1280, credit: { author: "Ethan Grey", source: "Unsplash", url: "https://unsplash.com/photos/pt95lOn1NS8" }, focus: "70% 48%", exposure: 1.4 },
  "variant-d": { src: "/media/stock/variant-d.jpg", provenance: "mock", width: 1920, height: 1280, credit: { author: "Nathan Jennings", source: "Unsplash", url: "https://unsplash.com/photos/239aSpUemPY" } },
  "char-elif": { src: "/media/stock/char-elif.jpg", provenance: "sample", width: 1920, height: 2876, credit: { author: "Dadee Aissa", source: "Unsplash", url: "https://unsplash.com/photos/12kKVMGAuH0" }, focus: "60% 38%" },
  "char-cem": { src: "/media/stock/char-cem.jpg", provenance: "sample", width: 1920, height: 1280, credit: { author: "Beyza Yurtkuran", source: "Unsplash", url: "https://unsplash.com/photos/6rHoet4NZ0I" } },
  "loc-coast": { src: "/media/stock/loc-coast.jpg", provenance: "sample", width: 1920, height: 1371, credit: { author: "Sasha Matic", source: "Unsplash", url: "https://unsplash.com/photos/TEpJdLB8j8U" }, focus: "65% 55%" },
  "loc-observatory": { src: "/media/stock/loc-observatory.jpg", provenance: "sample", width: 1920, height: 1440, credit: { author: "Ahmed Atef", source: "Unsplash", url: "https://unsplash.com/photos/hjFxqfQyuxo" }, focus: "50% 62%" },
  "prop-recorder": { src: "/media/stock/prop-recorder.jpg", provenance: "sample", width: 1920, height: 1441, credit: { author: "William Gevorg Urban", source: "Pexels", url: "https://www.pexels.com/photo/a-man-with-headphones-and-a-microphone-in-the-fall-27533476/" }, focus: "35% 30%" },
  "project-salt-air": { src: "/media/stock/project-salt-air.jpg", provenance: "sample", width: 1920, height: 2881, credit: { author: "Daria Shepeleva", source: "Unsplash", url: "https://unsplash.com/photos/Eddw3RItv14" }, focus: "50% 40%" },
  "project-echo-room": { src: "/media/stock/project-echo-room.jpg", provenance: "sample", width: 1920, height: 1277, credit: { author: "Peter Herrmann", source: "Unsplash", url: "https://unsplash.com/photos/rFlds8vzil0" } },
  "usecase-film": { src: "/media/stock/usecase-film.jpg", provenance: "sample", width: 1920, height: 1280, credit: { author: "Caleb Oquendo", source: "Pexels", url: "https://www.pexels.com/photo/silhouette-of-cameraman-filming-at-night-event-34611369/" } },
  "usecase-drama": { src: "/media/stock/usecase-drama.jpg", provenance: "sample", width: 1920, height: 1280, credit: { author: "Radin Damandan", source: "Unsplash", url: "https://unsplash.com/photos/qJV-4gsVVrM" } },
  "usecase-social": { src: "/media/stock/usecase-social.jpg", provenance: "sample", width: 1920, height: 1080, credit: { author: "Kenneth Schipper", source: "Unsplash", url: "https://unsplash.com/photos/laK7LFWDMnQ" } },
  "hero-wide": { src: "/media/stock/hero-wide.jpg", provenance: "sample", width: 1920, height: 1280, credit: { author: "Al Butler", source: "Unsplash", url: "https://unsplash.com/photos/NBOGKyDRk8c" } },
  "legacy-01": { src: "/media/legacy/keyframe-01.png", provenance: "legacy", width: 1672, height: 941, focus: "35% 55%" },
  "legacy-02": { src: "/media/legacy/keyframe-02.png", provenance: "legacy", width: 1672, height: 941 },
  "legacy-03": { src: "/media/legacy/keyframe-03.png", provenance: "legacy", width: 1672, height: 941 },
  "legacy-04": { src: "/media/legacy/keyframe-04.png", provenance: "legacy", width: 1672, height: 941 },
  "legacy-05": { src: "/media/legacy/keyframe-05.png", provenance: "legacy", width: 1672, height: 941 },
};

// Maps, not object literals, so ids like "constructor" fall through to the default.
const shotSlots = new Map<string, MediaSlot>([
  ["shot_1", "shot-01a"], ["shot_2", "shot-01b"], ["shot_3", "shot-02a"],
  ["shot_4", "shot-02b"], ["shot_5", "shot-03a"], ["shot_6", "shot-03b"],
]);
const projectSlots = new Map<string, MediaSlot>([
  ["project_salt_air", "project-salt-air"], ["project_echo_room", "project-echo-room"],
]);
const assetSlots = new Map<string, MediaSlot>([
  ["Elif Kaya", "char-elif"], ["Cem Arın", "char-cem"], ["Koru Coast", "loc-coast"],
  ["Hill Observatory", "loc-observatory"], ["Field Recorder", "prop-recorder"],
]);

export function shotSlot(shotId: string): MediaSlot {
  return shotSlots.get(shotId) ?? "shot-02a";
}

// The Lantern Signal (project_lantern_signal) and any unknown project use the lighthouse still.
export function projectSlot(projectId: string): MediaSlot {
  return projectSlots.get(projectId) ?? "shot-02a";
}

// Brand Kit entries (and anything unknown) have no photo.
export function assetSlot(assetName: string): MediaSlot | null {
  return assetSlots.get(assetName) ?? null;
}

// The still of a project type: the format tiles and the wizard's type picker.
const typeSlots: Record<ProjectType, MediaSlot> = {
  film: "usecase-film",
  short_drama: "usecase-drama",
  branded_content: "legacy-01",
  social_video: "usecase-social",
};

export function typeSlot(type: ProjectType): MediaSlot {
  return typeSlots[type];
}

export type Take = "a" | "b" | "c" | "d";

// The picture of one mock variant. Shot 02A has three alternate lighthouse stills, so its
// Variants B to D are those; every other shot shows its own still in another framing.
const ALTERNATE_SHOT = "shot_3";
const ALTERNATES: Record<Exclude<Take, "a">, MediaSlot> = {
  b: "variant-b",
  c: "variant-c",
  d: "variant-d",
};

export function variantMedia(
  shotId: string,
  take: Take,
): { slot: MediaSlot; take: Take } {
  if (shotId === ALTERNATE_SHOT && take !== "a")
    return { slot: ALTERNATES[take], take: "a" };
  return { slot: shotSlot(shotId), take };
}

// How takes b to d frame the still, each zoomed `scale` times, so the four read as different
// set-ups of one shot even as small thumbnails (media.test.ts holds them apart). b: tighter, on
// the middle of the frame. c: tight on the bottom-left corner. d: tight along the top, across
// from the focal point. `at` places the window across and down the room the zoom leaves: 0 at
// the left or top edge, 1 at the right or bottom edge, "focus" centred on the focal point.
type Anchor = number | "focus";
const FRAMINGS: Record<
  Exclude<Take, "a">,
  { scale: number; at: [Anchor, Anchor] }
> = {
  b: { scale: 1.8, at: [0.5, 0.5] },
  c: { scale: 2.4, at: [0, 1] },
  d: { scale: 2.2, at: ["focus", 0] },
};

const clamp = (value: number, max: number) => Math.min(Math.max(value, 0), max);

// The part of the frame a take shows, as fractions of the frame: `left` and `top` of a window
// 1 / scale wide and high. The window never leaves the still, so no edge shows.
export function takeWindow(slot: MediaSlot, take: Take) {
  if (take === "a") return { scale: 1, left: 0, top: 0 };
  const { scale, at } = FRAMINGS[take];
  const size = 1 / scale;
  const focus = focusOf(slot);
  const place = (anchor: Anchor, axis: 0 | 1) =>
    anchor === "focus"
      ? clamp(focus[axis] - size / 2, 1 - size)
      : anchor * (1 - size);
  return { scale, left: place(at[0], 0), top: place(at[1], 1) };
}

// The focal point as fractions. object-position puts it at the same fraction of the frame.
function focusOf(slot: MediaSlot): [number, number] {
  const [x = 50, y = 50] = (media[slot].focus ?? "50% 50%")
    .split(" ")
    .map((part) => parseFloat(part));
  return [x / 100, y / 100];
}

// The CSS transform that crops a frame to the take, for an image whose transform-origin is
// the slot's focal point (media.css). Undefined for take a, the still as shot.
export function takeTransform(slot: MediaSlot, take: Take): string | undefined {
  if (take === "a") return undefined;
  const { scale, left, top } = takeWindow(slot, take);
  const [x, y] = focusOf(slot);
  const shift = (focus: number, start: number) =>
    `${((scale * (focus - start) - focus) * 100).toFixed(2)}%`;
  return `translate(${shift(x, left)}, ${shift(y, top)}) scale(${scale})`;
}
