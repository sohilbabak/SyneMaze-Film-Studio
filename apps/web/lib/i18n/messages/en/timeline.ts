import type { TrackKey } from "../../../demo-data";

// Workspace timeline messages: a deliberately simple editor.
export const timeline = {
  eyebrow: "Timeline",
  title: (revision: number) => `Revision ${revision}`,
  body: "The six shots in order, with titles, sound and captions. Pick a clip to inspect it, press Play or drag the playhead to scrub.",
  // Sections unmount on a tab change, so edits live only while this page is open.
  saved: "Edits kept while this page is open",
  saving: "Applying edit…",

  shotTitle: (code: string, title: string) => `Shot ${code} · ${title}`,
  preview: "Preview",
  play: "Play",
  pause: "Pause",
  toStart: "Back to start",
  position: (now: string, total: string) => `${now} / ${total}`,
  playhead: "Playhead",
  playheadAt: (now: string, total: string) => `${now} of ${total}`,
  tracks: "Tracks",
  // Keyed by the track keys in lib/demo-data.ts.
  trackNames: {
    video: "Video",
    titles: "Titles + overlay",
    narration: "Narration",
    music: "Music + SFX",
    captions: "Captions",
  } satisfies Record<TrackKey, string>,
  items: (count: number) => (count === 1 ? "1 clip" : `${count} clips`),
  // The caption clip's name: its cue count and the language code of its captions ("EN").
  captionCues: (count: number, lang: string) =>
    `${count === 1 ? "1 cue" : `${count} cues`} · ${lang}`,

  inspector: "Selected clip",
  facts: {
    start: "Starts",
    length: "Length",
    end: "Ends",
  },
  seconds: (value: string) => `${value} s`,
  transition: "Transition in",
  transitions: {
    cut: "Cut",
    crossfade: "Crossfade · 8 frames",
  },
  volume: "Clip volume",
  volumeValue: (value: number) => `${value}%`,
  mute: "Mute this clip",
  noSettings: "Titles, overlays and captions carry timing only in this editor.",
};
