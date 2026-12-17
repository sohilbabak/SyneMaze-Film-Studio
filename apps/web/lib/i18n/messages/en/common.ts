import type { AdapterId } from "../../../demo-data";
import type { MediaSlot } from "../../../media";

// Shared strings: provenance labels, the prompt box, project types, language switch,
// and the alt text of every media still.
export const common = {
  provenance: {
    mock: "Mock fixture",
    legacy: "Legacy animatic",
    sample: "Sample still",
  },
  // What each still shows, not what it stands in for. MediaFrame reads it.
  mediaAlt: {
    "shot-01a":
      "An empty, wet city street at night in fog, lit by amber streetlights and a red traffic light.",
    "shot-01b":
      "Rain-streaked window glass at night, with blurred amber, white and red city lights behind the drops.",
    "shot-02a":
      "A white lighthouse on a dark hill at night, its beams fanning out across a starry sky.",
    "shot-02b":
      "A hand pressing a button on the front panel of an old audio player, in warm low light.",
    "shot-03a":
      "A misty stone path between wooden posts hung with glowing lanterns, at dusk.",
    "shot-03b":
      "The Milky Way over a calm, dark sea, with a tiny figure standing on a rock arch.",
    "variant-b":
      "A red lighthouse on a grassy spit at blue hour, its beams mirrored in still water.",
    "variant-c":
      "A distant lighthouse on a dark headland sending one thin beam through the night fog.",
    "variant-d":
      "Looking up a white lighthouse tower against a violet starry sky, its lantern lit.",
    "char-elif":
      "A person in a wet yellow hooded raincoat, seen from behind on a narrow street under a grey sky.",
    "char-cem":
      "A grey-haired man in a dark coat, seen from behind at a railing, looking across a dark sea.",
    "loc-coast":
      "A misty shoreline of dark, rounded boulders and smooth blue-grey water.",
    "loc-observatory":
      "A grey observatory dome on a banded building under a deep blue, starry sky.",
    "prop-recorder":
      "A man seen from behind wearing headphones beside a boom microphone, with autumn trees behind.",
    "project-salt-air":
      "A stormy grey-green sea with waves breaking on the shore under heavy clouds.",
    "project-echo-room":
      "A dim, empty stone attic lit by one small window, with a lone wooden stool.",
    "usecase-film":
      "A camera operator in silhouette at a cinema camera rig, under blue and red stage light.",
    "usecase-drama":
      "Black-and-white silhouettes of two men standing at a bright window.",
    "usecase-social":
      "A raised hand filming a crowded city street at night on a phone.",
    "hero-wide":
      "A dark teal sea and sky at dusk, with one small lit ship on the horizon.",
    "legacy-01":
      "A dark blue concept car seen from behind on a wet city plaza at blue hour.",
    "legacy-02":
      "A hand holding a tablet that shows film stills and charts, inside a car at night.",
    "legacy-03":
      "Two people on camp chairs by a campfire beside a silver caravan, at sunset by a lake.",
    "legacy-04":
      "A film crew in silhouette on the wet terrace of a lit modern villa at dusk.",
    "legacy-05":
      "A person at a control desk facing monitors with a storyboard grid and a large screen.",
  } satisfies Record<MediaSlot, string>,
  // The reason, on screen and in the title, on every editing action a reviewer sees disabled.
  reviewerLocked: "Reviewers can comment and approve.",
  changeLanguage: "Change language",
  // A time from today in the demo data: "Today · 13:58".
  today: (time: string) => `Today · ${time}`,
  // The local adapters' names, keyed by adapter id (packages/providers): Admin lists them and
  // Production names the one that ran a job.
  adapters: {
    "mock-planner": "Local story planner",
    "mock-image": "Local storyboard fixtures",
    "mock-video": "Local motion fixture",
    "mock-speech": "Local tone fixture",
  } satisfies Record<AdapterId, string>,
  skipToContent: "Skip to content",
  // The Brand lockup: the mark, the name, and the link's accessible name.
  brand: {
    mark: "SM",
    name: "SyneMaze",
    product: "Film Studio",
    home: "SyneMaze Film Studio home",
  },
  projectTypes: {
    film: {
      label: "Film",
      desc: "A cinematic story told in scenes and shots.",
    },
    short_drama: {
      label: "Short Drama",
      desc: "A character-led episode, vertical or wide.",
    },
    branded_content: {
      label: "Branded Content",
      desc: "A story with a brand placed in it, openly labelled.",
    },
    social_video: {
      label: "Social Video",
      desc: "A fast cut for feeds, in several formats.",
    },
  },
  prompt: {
    label: "Describe the film you want to make",
    typeLabel: "Project type",
    placeholder: "Describe the film you want to make…",
    submit: "Start project",
    hint: "Enter to start · Shift + Enter for a new line",
    emptyHint: "Write a sentence about your film first.",
    // The counter under the brief, shown from 100 characters before the limit.
    count: (count: number, max: number) => `${count}/${max}`,
    // Announced to screen readers at 90% of the limit and at the limit.
    limitNear: (max: number) =>
      `The brief is close to its ${max}-character limit.`,
    limitReached: (max: number) =>
      `The brief has reached its ${max}-character limit.`,
    demoNote:
      "Offline demo: your brief opens the project wizard, then the sample production. Nothing is generated.",
    // The note for a signed-in reviewer, whose brief goes to the studio home instead.
    studioNote:
      "Offline demo: reviewers cannot start a project, so this opens the studio home. Nothing is generated.",
    examplesLabel: "Try an example",
    // Each example matches the sample production, The Lantern Signal.
    examples: [
      {
        label: "A signal on the coast",
        text: "A young sound recordist follows a mysterious lantern signal across a rain-soaked coast and finds the people who protect the night sky.",
      },
      {
        label: "The second listener",
        text: "Two strangers meet at an abandoned lighthouse and trace a repeating tone hidden inside a storm.",
      },
      {
        label: "Lanterns before dawn",
        text: "Volunteers line up warm lanterns toward a hill observatory before dawn, and the dark coast comes back into view.",
      },
    ],
  },
};
