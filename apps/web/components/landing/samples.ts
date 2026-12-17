import { demoProject, initialShots, projectList } from "@/lib/demo-data";
import type { Messages } from "@/lib/i18n";
import { projectSlot, shotSlot, type MediaSlot } from "@/lib/media";

export type SampleFilter = "all" | "lantern" | "threshold" | "more";
export type SampleStill = { slot: MediaSlot; caption: string };
export type SampleProduction = {
  id: string;
  filter: SampleFilter;
  title: string;
  meta: string;
  note: string;
  stills: SampleStill[];
};
export type SampleGalleryData = {
  filters: { id: SampleFilter; label: string }[];
  productions: SampleProduction[];
};

// The sample production's group holds mock stills only (shot-* and variant-* slots): two of
// its shots and the alternate still of a third. Its note calls every still in it a fixture.
const LANTERN_SHOTS = ["shot_6", "shot_5"];
const LANTERN_ALTERNATE = { slot: "variant-d", shotId: "shot_3" } as const;
const LEGACY: MediaSlot[] = [
  "legacy-01",
  "legacy-02",
  "legacy-03",
  "legacy-04",
  "legacy-05",
];
const POSTER_PROJECTS = ["project_salt_air", "project_echo_room"];

// Everything the sample gallery shows: only what the offline demo really holds. Names, ratios
// and shot titles are read from the demo data; the messages add the UI wording and the type
// names (by typeKey). Built on the server, so the client gallery does not bundle the demo data.
export function sampleGallery(
  t: Messages["landing"]["samples"],
  types: Messages["common"]["projectTypes"],
): SampleGalleryData {
  const shots = new Map(initialShots.map((shot) => [shot.id, shot]));
  const alternateOf = shots.get(LANTERN_ALTERNATE.shotId);

  const lantern: SampleProduction = {
    id: demoProject.id,
    filter: "lantern",
    title: demoProject.title,
    meta: t.meta(types[demoProject.typeKey].label, demoProject.aspectRatio),
    note: t.notes.lantern,
    stills: [
      ...LANTERN_SHOTS.flatMap((id) => {
        const shot = shots.get(id);
        return shot
          ? [
              {
                slot: shotSlot(id),
                caption: t.stills.shot(shot.code, shot.title),
              },
            ]
          : [];
      }),
      ...(alternateOf
        ? [
            {
              slot: LANTERN_ALTERNATE.slot,
              caption: t.stills.alternate(alternateOf.code, alternateOf.title),
            },
          ]
        : []),
    ],
  };

  const threshold: SampleProduction = {
    id: "threshold",
    filter: "threshold",
    title: t.thresholdTitle,
    meta: t.keyframes(LEGACY.length),
    note: t.notes.threshold,
    stills: LEGACY.map((slot, index) => ({
      slot,
      caption: t.stills.keyframe(index + 1, LEGACY.length),
    })),
  };

  const posters = projectList
    .filter((project) => POSTER_PROJECTS.includes(project.id))
    .map((project): SampleProduction => ({
      id: project.id,
      filter: "more",
      title: project.title,
      meta: t.meta(types[project.typeKey].label, project.aspectRatio),
      note: t.notes.poster,
      stills: [{ slot: projectSlot(project.id), caption: t.stills.poster }],
    }));

  return {
    filters: [
      { id: "all", label: t.filters.all },
      { id: "lantern", label: lantern.title },
      { id: "threshold", label: threshold.title },
      { id: "more", label: t.filters.more },
    ],
    productions: [lantern, threshold, ...posters],
  };
}
