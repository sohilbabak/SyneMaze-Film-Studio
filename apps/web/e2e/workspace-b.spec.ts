import { expect, test, type Page } from "@playwright/test";
import { expectRealStills, open, overflows, signIn } from "./helpers";

const project = "/studio/projects/project_lantern_signal";
// The reason a reviewer sees beside every editing action they cannot take.
const LOCKED = "Reviewers can comment and approve.";
// Each section and the fewest stills its body shows (Activity and Settings show none).
const sections = {
  production: 4,
  timeline: 6,
  sponsor: 1,
  exports: 3,
  activity: 0,
  settings: 0,
} as const;

// A control that removes itself must hand focus on, not drop it to <body>.
async function expectFocusKept(page: Page) {
  await expect
    .poll(() => page.evaluate(() => document.activeElement?.tagName))
    .not.toBe("BODY");
}

test.beforeEach(async ({ page }) => {
  await signIn(page);
});

test("production opens the shot named in the address, and shot 02B otherwise", async ({
  page,
}) => {
  await open(page, `${project}/production?shot=shot_3`);
  await expect(
    page.getByRole("heading", { name: "Shot 02A · Lighthouse approach" }),
  ).toBeVisible();
  await open(page, `${project}/production?shot=zzz`);
  await expect(
    page.getByRole("heading", { name: "Shot 02B · Second listener" }),
  ).toBeVisible();
});

test("the Jobs tab switches the panel and the duration matches the shot", async ({
  page,
}) => {
  await open(page, `${project}/production`);
  const duration = page.getByRole("combobox", { name: "Duration" });
  await expect(duration).toHaveValue("6");
  await expect(duration.locator("option:checked")).toHaveText("6 seconds");
  await page.getByRole("tab", { name: /^Jobs/ }).click();
  await expect(
    page.getByText("Video · Shot 02B", { exact: true }),
  ).toBeVisible();
  await expect(duration).toBeHidden();
  await expect(page.getByRole("textbox", { name: "Prompt" })).toBeHidden();
});

test("generating adds Variant D once and announces it", async ({ page }) => {
  await open(page, `${project}/production`);
  await page
    .getByRole("button", { name: "Generate variant", exact: true })
    .click();
  await expect(page.getByText("Variant D", { exact: true })).toHaveCount(1);
  // The failed-job card stays, worded so it is still true next to the new success.
  const failedCard = page
    .locator(".pr-notice")
    .filter({ has: page.getByRole("button", { name: "Retry", exact: true }) });
  await expect(failedCard).toBeVisible();
  await expect(failedCard.locator(".pr-notice__title")).toHaveText(
    "An earlier video job for this shot failed at 13:51.",
  );
  await expect(failedCard).not.toContainText(
    "The last video job for this shot failed",
  );
  await expect(
    page.locator("main [aria-live]").filter({ hasText: "Variant D" }),
  ).toHaveCount(1);
  // Focus stayed on Generate (or was never moved there), so it follows the new take.
  await expectFocusKept(page);
  await expect(page.getByRole("button", { name: /Variant D/ })).toBeFocused();
});

test("generating leaves focus alone when the user has moved on", async ({
  page,
}) => {
  await open(page, `${project}/production`);
  await page
    .getByRole("button", { name: "Generate variant", exact: true })
    .click();
  const prompt = page.getByRole("textbox", { name: "Prompt" });
  await prompt.focus();
  await expect(page.getByText("Variant D", { exact: true })).toHaveCount(1);
  await expect(prompt).toBeFocused();
});

test("on a phone with motion on, Retry can be pressed right after Generate", async ({
  page,
}) => {
  // Normal motion: html scrolls smoothly, and the new take takes focus without a glide.
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, `${project}/production`);
  await page
    .getByRole("button", { name: "Generate variant", exact: true })
    .click();
  await expect(page.getByText("Variant D", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: /Variant D/ })).toBeFocused();
  await page.getByRole("button", { name: "Retry", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Retry", exact: true }),
  ).toHaveCount(0);
});

test("Retry hands focus on when it disappears", async ({ page }) => {
  await open(page, `${project}/production`);
  await page.getByRole("button", { name: "Retry", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Retry", exact: true }),
  ).toHaveCount(0);
  await expectFocusKept(page);
});

test("selecting another variant changes what the player shows", async ({
  page,
}) => {
  await open(page, `${project}/production`);
  const playerA = page.getByRole("figure", { name: /^Variant A/ });
  await expect(playerA.locator("img")).toHaveCSS("transform", "none");
  await page.getByRole("button", { name: /Variant B/ }).click();
  const playerB = page.getByRole("figure", { name: /^Variant B/ });
  await expect(playerB).toBeVisible();
  // Take b is the same still reframed, so the picture now carries a transform.
  await expect(playerB.locator("img")).not.toHaveCSS("transform", "none");
});

test("shot 02A shows four different stills as Variants A to D", async ({
  page,
}) => {
  await open(page, `${project}/production?shot=shot_3`);
  await page
    .getByRole("button", { name: "Generate variant", exact: true })
    .click();
  await expect(page.getByText("Variant D", { exact: true })).toHaveCount(1);
  const strip = page.getByRole("button", { name: /^Variant [A-D]/ });
  await expect(strip).toHaveCount(4);
  // next/image asks for each file through /_next/image?url=…: compare the files, not the sizes.
  const files = await strip
    .locator("img")
    .evaluateAll((images) =>
      images.map((image) =>
        new URL((image as HTMLImageElement).src).searchParams.get("url"),
      ),
    );
  expect(new Set(files).size, files.join(", ")).toBe(4);
});

test("a reviewer sees production and export actions disabled, and still decides", async ({
  page,
}) => {
  await signIn(page, "Reviewer");
  await open(page, `${project}/production`);
  for (const name of ["Generate variant", "Generate one variant", "Retry"])
    await expect(
      page.getByRole("button", { name, exact: true }),
      name,
    ).toBeDisabled();
  await expect(
    page.getByRole("button", { name: "Export", exact: true }),
  ).toBeDisabled();
  await expect(
    page.getByText("Reviewers can comment and approve.").first(),
  ).toBeVisible();
  await open(page, `${project}/exports`);
  await expect(page.getByRole("button", { name: "New export" })).toBeDisabled();
  await open(page, `${project}/settings`);
  await expect(
    page.getByRole("button", { name: "Apply settings" }),
  ).toBeDisabled();
  await open(page, `${project}/activity`);
  await page.getByRole("button", { name: "Approve", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Change decision" }),
  ).toBeVisible();
});

test("a reviewer sees the header Export, Story and Storyboard locked, with the reason", async ({
  page,
}) => {
  await signIn(page, "Reviewer");
  // The header Export states its reason on screen, not only in a title.
  await open(page, `${project}/overview`);
  await expect(page.locator(".ws-head__locked")).toHaveText(LOCKED);
  await open(page, `${project}/story`);
  for (const name of ["Plan story locally", "Save"])
    await expect(
      page.getByRole("button", { name, exact: true }),
      name,
    ).toBeDisabled();
  await expect(
    page.getByRole("status").filter({ hasText: LOCKED }),
  ).toBeVisible();
  await open(page, `${project}/storyboard`);
  const arrows = page.getByRole("button", {
    name: /^Move shot \w+ (earlier|later)$/,
  });
  await expect(arrows).toHaveCount(12);
  for (const arrow of await arrows.all()) await expect(arrow).toBeDisabled();
  await expect(page.locator(".sb-locked")).toHaveText(LOCKED);
});

test("a reviewer can play the cut but not change a clip or the settings", async ({
  page,
}) => {
  await signIn(page, "Reviewer");
  await open(page, `${project}/timeline`);
  for (const [role, name] of [
    ["combobox", "Transition in"],
    ["slider", "Clip volume"],
    ["checkbox", "Mute this clip"],
  ] as const)
    await expect(page.getByRole(role, { name }), name).toBeDisabled();
  await expect(page.locator(".tl-inspector").getByText(LOCKED)).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Play", exact: true }),
  ).toBeEnabled();
  await open(page, `${project}/settings`);
  for (const name of ["Title", "Logline"])
    await expect(page.getByRole("textbox", { name }), name).not.toBeEditable();
  for (const name of ["Project type", "Default aspect ratio", "Frame rate"])
    await expect(page.getByRole("combobox", { name }), name).toBeDisabled();
});

test("export presets are one radio group and a running export shows progress", async ({
  page,
}) => {
  await open(page, `${project}/exports`);
  const presets = page.getByRole("radio");
  await expect(presets).toHaveCount(3);
  await presets.nth(1).click();
  await expect(presets.nth(1)).toHaveAttribute("aria-checked", "true");
  await expect(presets.nth(0)).toHaveAttribute("aria-checked", "false");
  await page.getByRole("button", { name: "New export" }).click();
  await expect(page.getByRole("progressbar")).toBeVisible();
});

test("Cancel export stops the run and returns focus to New export", async ({
  page,
}) => {
  await open(page, `${project}/exports`);
  await page.getByRole("button", { name: "New export" }).click();
  await page.getByRole("button", { name: "Cancel export" }).click();
  await expect(page.getByRole("progressbar")).toHaveCount(0);
  await expectFocusKept(page);
  await expect(page.getByRole("button", { name: "New export" })).toBeFocused();
});

test("an export that finishes while Cancel has focus hands focus on", async ({
  page,
}) => {
  await open(page, `${project}/exports`);
  await page.getByRole("button", { name: "New export" }).click();
  await page.getByRole("button", { name: "Cancel export" }).focus();
  await expect(
    page.getByText("Film Preview is ready", { exact: true }),
  ).toBeVisible({ timeout: 7_000 });
  await expectFocusKept(page);
  await expect(page.getByRole("button", { name: "New export" })).toBeFocused();
});

test("a review decision moves focus to the decision heading", async ({
  page,
}) => {
  await signIn(page, "Reviewer");
  await open(page, `${project}/activity`);
  const heading = page.getByRole("heading", {
    name: "Shot 02B · Second listener",
  });
  await page.getByRole("button", { name: "Approve", exact: true }).click();
  await expectFocusKept(page);
  await expect(heading).toBeFocused();
  await page.getByRole("button", { name: "Change decision" }).click();
  await expect(heading).toBeFocused();
});

test("clicking each video clip puts that shot in the preview", async ({
  page,
}) => {
  await open(page, `${project}/timeline`);
  const preview = page.getByRole("region", { name: "Preview" });
  const video = page.getByRole("group", { name: "Video", exact: true });
  for (const code of ["01A", "01B", "02A", "02B", "03A", "03B"]) {
    await video
      .getByRole("button", { name: new RegExp(`^Shot ${code}`) })
      .click();
    await expect(preview, code).toContainText(`Shot ${code}`);
    await expect(
      page.getByRole("heading", { name: new RegExp(`^Shot ${code}`) }),
    ).toBeVisible();
  }
});

test("playback stops at the end and Back to start stays paused", async ({
  page,
}) => {
  await open(page, `${project}/timeline`);
  const playhead = page.getByRole("slider", { name: "Playhead" });
  const play = page.getByRole("button", { name: "Play", exact: true });
  await playhead.fill("41.5");
  await play.click();
  await expect(playhead).toHaveValue("42");
  await expect(play).toBeVisible();
  await page.getByRole("button", { name: "Back to start" }).click();
  await expect(playhead).toHaveValue("0");
  // Long enough for several playback ticks: the playhead must not move on its own.
  await page.waitForTimeout(600);
  await expect(playhead).toHaveValue("0");
  await expect(play).toBeVisible();
});

test("the timeline inspector follows the clip, thumbnails fill the video track, Play moves the playhead", async ({
  page,
}) => {
  await open(page, `${project}/timeline`);
  await expect(
    page.getByRole("group", { name: "Video", exact: true }).locator("img"),
  ).toHaveCount(6);
  await page.getByRole("button", { name: "Coastal pulse" }).click();
  await expect(
    page.getByRole("heading", { name: "Coastal pulse", exact: true }),
  ).toBeVisible();
  const playhead = page.getByRole("slider", { name: "Playhead" });
  await expect(playhead).toHaveValue("0"); // the clip starts at 0 s
  await page.getByRole("button", { name: "Play", exact: true }).click();
  await expect
    .poll(async () => Number(await playhead.inputValue()))
    .toBeGreaterThan(0);
});

test("Sponsor Lab draws the overlay over a still and lists what is not measured", async ({
  page,
}) => {
  await open(page, `${project}/sponsor`);
  await expect(page.getByRole("figure").locator("img")).toHaveCount(1);
  await expect(page.getByText("Not measured").first()).toBeVisible();
});

test("the six sections fit 390 px and show real stills, not placeholder frames", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const [section, stills] of Object.entries(sections)) {
    await open(page, `${project}/${section}`);
    await expect(page.locator("main h2").first()).toBeVisible();
    expect(await overflows(page), section).toBe(false);
    await expectRealStills(page.locator(".ws-body"), stills);
  }
});
