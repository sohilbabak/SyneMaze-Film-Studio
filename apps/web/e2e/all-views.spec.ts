import { expect, test, type Page } from "@playwright/test";
import {
  expectNoOverflow,
  NOT_FOUND_TITLE,
  open,
  signIn,
  tabTo,
  waitForHydration,
  type Role,
} from "./helpers";

// Every view, at a phone and a desktop size, against the rules every screen must meet
// (app/styles/README.md), plus the flows that cross areas.

const SAMPLE = "/studio/projects/project_lantern_signal";
const SECTIONS = [
  "overview",
  "story",
  "assets",
  "storyboard",
  "production",
  "timeline",
  "sponsor",
  "exports",
  "activity",
  "settings",
] as const;
const SIZES = [
  { width: 390, height: 844 },
  { width: 1440, height: 900 },
];

type View = { name: string; path: string; role?: Role; step?: number };
const VIEWS: View[] = [
  { name: "landing", path: "/" },
  { name: "sign-in", path: "/sign-in" },
  { name: "home", path: "/studio", role: "Creator" },
  { name: "projects", path: "/studio/projects", role: "Creator" },
  ...[1, 2, 3, 4].map((step) => ({
    name: `wizard step ${step}`,
    path: "/studio/new",
    role: "Creator" as const,
    step,
  })),
  { name: "admin", path: "/studio/admin", role: "Admin" },
  ...SECTIONS.map((section) => ({
    name: section,
    path: `${SAMPLE}/${section}`,
    role: "Creator" as const,
  })),
];

const continueButton = (page: Page) =>
  page.getByRole("button", { name: "Continue", exact: true });

// Every console error and uncaught exception of the page, in order.
function consoleErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

// The landing hero plays a one-time 8 s push-in; with reduced motion it starts at rest.
test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
});

for (const view of VIEWS) {
  test(`${view.name}: fits 390 and 1440, loads every still, keeps text at 13 px or more`, async ({
    page,
  }) => {
    // The dev server resizes each still on its first request.
    test.slow();
    const errors = consoleErrors(page);
    if (view.role) await signIn(page, view.role);
    await open(page, view.path);
    for (let step = 1; step < (view.step ?? 1); step++)
      await continueButton(page).click();
    if (view.step)
      await expect(page.locator(`#wz-title-${view.step}`)).toBeVisible();

    for (const size of SIZES) {
      await page.setViewportSize(size);
      const where = `${view.name} at ${size.width} px`;

      await expectNoOverflow(page, where);

      // Off-screen stills load lazily, some in sideways scrollers that never scroll here:
      // ask for all of them now, then wait for each to load or fail.
      const broken = await page.evaluate(async () => {
        const images = [...document.images];
        for (const image of images) image.loading = "eager";
        await Promise.all(
          images.map((image) =>
            image.complete
              ? null
              : new Promise((done) => {
                  image.addEventListener("load", done, { once: true });
                  image.addEventListener("error", done, { once: true });
                }),
          ),
        );
        return images
          .filter((image) => image.naturalWidth === 0)
          .map((image) => image.currentSrc || image.src);
      });
      expect(broken, `stills that did not load on ${where}`).toEqual([]);
      // A still that failed is replaced by MediaFrame's gradient, so it has no <img> to check.
      await expect(page.locator(".ui-media--fallback")).toHaveCount(0);

      const tiny = await page.evaluate(() =>
        [...document.body.querySelectorAll("*")]
          .filter((element) =>
            [...element.childNodes].some(
              (node) =>
                node.nodeType === Node.TEXT_NODE && node.textContent?.trim(),
            ),
          )
          .filter((element) => {
            const style = getComputedStyle(element);
            return (
              parseFloat(style.fontSize) < 13 &&
              style.visibility !== "hidden" &&
              element.getClientRects().length > 0
            );
          })
          .map(
            (element) =>
              `<${element.tagName.toLowerCase()} class="${element.getAttribute("class") ?? ""}"> ${getComputedStyle(element).fontSize} "${element.textContent?.trim().slice(0, 40)}"`,
          ),
      );
      expect(tiny, `text under 13 px on ${where}`).toEqual([]);
    }
    expect(errors, `console errors on ${view.name}`).toEqual([]);
  });
}

test("every studio page has a title of its own, and none is the not-found one", async ({
  page,
}) => {
  // An admin can open every one of them.
  await signIn(page, "Admin");
  const titles: string[] = [];
  for (const path of [
    "/studio",
    "/studio/projects",
    "/studio/new",
    "/studio/admin",
    ...SECTIONS.map((section) => `${SAMPLE}/${section}`),
  ]) {
    await open(page, path);
    titles.push(await page.title());
  }
  expect(new Set(titles).size, titles.join("\n")).toBe(titles.length);
  // A page that answered 404 would still have a title of its own: rule that out.
  expect(titles, titles.join("\n")).not.toContain(NOT_FOUND_TITLE);
});

test("from the landing page to the sample production with the keyboard alone", async ({
  page,
}) => {
  await open(page, "/");
  const prompt = page.getByRole("textbox", {
    name: "Describe the film you want to make",
  });
  await tabTo(page, prompt);
  await page.keyboard.type("A recordist follows a lantern signal home.");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/sign-in$/);
  await waitForHydration(page);
  await tabTo(page, page.getByRole("button", { name: "Enter Film Studio" }));
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/studio\/new$/);
  await waitForHydration(page);
  for (let step = 1; step <= 3; step++) {
    await tabTo(page, continueButton(page));
    await page.keyboard.press("Enter");
  }
  await tabTo(page, page.getByRole("checkbox"));
  await page.keyboard.press("Space");
  await tabTo(page, page.getByRole("button", { name: "Create project" }));
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/project_lantern_signal\/overview/);
});

test("a brief typed on the landing page is waiting in the wizard after sign-in", async ({
  page,
}) => {
  const brief = "Two keepers trade one last signal across a dark bay.";
  await open(page, "/");
  await page
    .getByRole("textbox", { name: "Describe the film you want to make" })
    .fill(brief);
  await page
    .getByRole("group", { name: "Project type" })
    .getByRole("button", { name: "Short Drama", exact: true })
    .click();
  await page.getByRole("button", { name: "Start project" }).click();
  await expect(page).toHaveURL(/\/sign-in$/);
  await waitForHydration(page);
  await page.getByRole("button", { name: "Enter Film Studio" }).click();
  await expect(page).toHaveURL(/\/studio\/new$/);
  await waitForHydration(page);

  await expect(
    page
      .getByRole("group", { name: "Project type" })
      .getByRole("button", { name: /Short Drama/, pressed: true }),
  ).toBeVisible();
  await continueButton(page).click();
  await expect(
    page.getByRole("textbox", { name: "Brief or script" }),
  ).toHaveValue(brief);
  await continueButton(page).click();
  await continueButton(page).click();
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Create project" }).click();
  await expect(page).toHaveURL(/project_lantern_signal\/overview/);
  await expect(
    page.getByRole("heading", { name: "The whole film, at a glance." }),
  ).toBeVisible();
});

test("a format tile on the landing page opens the wizard on that format", async ({
  page,
}) => {
  await open(page, "/");
  // The tiles' list has no name of its own; each tile is one link named by its format.
  await page
    .locator(".ui-formats")
    .getByRole("link", { name: /^Social Video/ })
    .click();
  await expect(page).toHaveURL(/\/sign-in$/);
  await waitForHydration(page);
  await page.getByRole("button", { name: "Enter Film Studio" }).click();
  await expect(page).toHaveURL(/\/studio\/new$/);
  await waitForHydration(page);
  await expect(
    page
      .getByRole("group", { name: "Project type" })
      .getByRole("button", { name: /Social Video/, pressed: true }),
  ).toBeVisible();
});

test("a storyboard card opens its shot in Production", async ({ page }) => {
  await signIn(page);
  await open(page, `${SAMPLE}/storyboard`);
  await page.getByRole("link", { name: "Lighthouse approach" }).click();
  await expect(page).toHaveURL(/production\?shot=shot_3/);
  await expect(
    page.getByRole("heading", { name: "Shot 02A · Lighthouse approach" }),
  ).toBeVisible();
});
