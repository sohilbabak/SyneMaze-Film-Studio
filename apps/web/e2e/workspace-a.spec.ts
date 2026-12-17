import { expect, test, type Page } from "@playwright/test";
import { expectRealStills, open, overflows, signIn } from "./helpers";

const SAMPLE = "/studio/projects/project_lantern_signal";
const SECTIONS = ["overview", "story", "assets", "storyboard"] as const;

const tabs = (page: Page) =>
  page.getByRole("navigation", { name: "Project workspace" });

test.beforeEach(async ({ page }) => {
  await signIn(page);
});

test("another project shows its own frame and an honest empty state", async ({
  page,
}) => {
  await open(page, "/studio/projects/project_salt_air/overview");
  const main = page.locator("main");
  await expect(
    main.getByRole("heading", { name: "Salt Air / 30", level: 1 }),
  ).toBeVisible();
  await expect(main).not.toContainText("The Lantern Signal");
  await expect(
    main.getByRole("link", { name: "Open the sample production" }),
  ).toHaveAttribute("href", `${SAMPLE}/overview`);
  const hrefs = await tabs(page)
    .getByRole("link")
    .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
  expect(hrefs).toHaveLength(10);
  for (const href of hrefs)
    expect(href).toMatch(/^\/studio\/projects\/project_salt_air\//);
});

test("storyboard cards carry a real still and open their shot in Production", async ({
  page,
}) => {
  await open(page, `${SAMPLE}/storyboard`);
  const cards = page.getByRole("list", { name: "Shots" }).getByRole("listitem");
  await expect(cards).toHaveCount(6);
  await expect(cards.first().locator(".sb-card__scene")).toHaveText(
    "Scene 1 · Static in the Rain",
  );
  for (const card of await cards.all()) {
    await expect(card).toContainText("Mock fixture");
    const image = card.locator("img");
    await expect(image).toHaveCount(1);
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
  }
  await page.getByRole("link", { name: "Lighthouse approach" }).click();
  await expect(page).toHaveURL(/production\?shot=shot_3/);
});

test("header Export opens Exports and Open review opens Activity", async ({
  page,
}) => {
  await open(page, `${SAMPLE}/overview`);
  await page.getByRole("link", { name: "Export", exact: true }).click();
  await expect(page).toHaveURL(/\/exports$/);
  await page.getByRole("link", { name: "Open review", exact: true }).click();
  await expect(page).toHaveURL(/\/activity$/);
});

test("choosing an asset card updates the inspector", async ({ page }) => {
  await open(page, `${SAMPLE}/assets`);
  const inspector = page.getByRole("complementary", { name: "Selected asset" });
  await page.getByRole("button", { name: /Cem Arın/ }).click();
  await expect(inspector.getByRole("heading", { level: 3 })).toHaveText(
    "Cem Arın",
  );
});

test("storyboard list view keeps every row compact", async ({ page }) => {
  await open(page, `${SAMPLE}/storyboard`);
  await page.getByRole("button", { name: "List", exact: true }).click();
  const rows = page.getByRole("list", { name: "Shots" }).getByRole("listitem");
  await expect(rows).toHaveCount(6);
  for (const row of await rows.all()) {
    const box = await row.boundingBox();
    expect(box?.height ?? Infinity).toBeLessThan(160);
  }
});

test("reordering by keyboard keeps focus on the moved shot's arrow", async ({
  page,
}) => {
  await open(page, `${SAMPLE}/storyboard`);
  const rows = page.getByRole("list", { name: "Shots" }).getByRole("listitem");
  const later = page.getByRole("button", { name: "Move shot 01A later" });
  await later.focus();
  for (const position of [2, 3]) {
    await page.keyboard.press("Enter");
    await expect(rows.nth(position - 1)).toContainText("Rain frequency");
    await expect(later).toBeFocused();
  }
});

test("another project's poster and empty state fit every width", async ({
  page,
}) => {
  await open(page, "/studio/projects/project_echo_room/overview");
  for (const width of [390, 660, 700, 768, 1024, 1100, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    expect(await overflows(page), `${width} px`).toBe(false);
  }
});

test("the four sections fit a phone and the last tab scrolls into view", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const section of SECTIONS) {
    await open(page, `${SAMPLE}/${section}`);
    expect(await overflows(page), section).toBe(false);
  }
  const settings = tabs(page).getByRole("link", { name: "Settings" });
  await settings.scrollIntoViewIfNeeded();
  await expect(settings).toBeInViewport();
});

test("the four sections show real stills, not drawn placeholder frames", async ({
  page,
}) => {
  for (const section of SECTIONS) {
    await open(page, `${SAMPLE}/${section}`);
    // The section body, not the header poster every section shares.
    await expectRealStills(page.locator(".ws-body"));
  }
});
