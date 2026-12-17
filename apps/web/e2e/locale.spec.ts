import { expect, test, type Page } from "@playwright/test";
import {
  expectNoOverflow,
  open,
  signIn,
  waitForHydration,
  type Role,
} from "./helpers";

// The language switch and the Turkish UI: the choice sticks across reloads and navigation,
// <html lang> follows it, and no view scrolls sideways at phone width in Turkish.

// lib/i18n LOCALE_COOKIE.
const COOKIE = "synemaze.locale";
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

const html = (page: Page) => page.locator("html");
// The switch's accessible name is "Change language" in English, "Dili değiştir" in Turkish,
// followed by the visible code.
const localeSwitch = (page: Page) =>
  page.getByRole("button", { name: /^(Change language|Dili değiştir)/ });

// Picks Turkish the way a returning visitor has it: the cookie the switch writes.
async function useTurkish(page: Page) {
  const { hostname } = new URL(page.url());
  await page
    .context()
    .addCookies([{ name: COOKIE, value: "tr", domain: hostname, path: "/" }]);
}

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
});

test("TR on the landing page sticks across a reload and into the studio", async ({
  page,
}) => {
  // Five page loads in one test.
  test.slow();
  await page.context().clearCookies();
  await open(page, "/");
  await expect(html(page)).toHaveAttribute("lang", "en");
  await localeSwitch(page).click();
  await expect(html(page)).toHaveAttribute("lang", "tr");
  const nav = page.getByRole("navigation", { name: "Ana menü" });
  await expect(nav.getByRole("link", { name: "İş akışı" })).toBeVisible();
  await expect(nav.getByRole("link", { name: "Kaynak bilgisi" })).toBeVisible();

  await page.reload();
  await waitForHydration(page);
  await expect(html(page)).toHaveAttribute("lang", "tr");
  await expect(nav.getByRole("link", { name: "İş akışı" })).toBeVisible();

  await open(page, "/sign-in");
  await expect(html(page)).toHaveAttribute("lang", "tr");
  await page.getByRole("button", { name: "Film Studio'ya gir" }).click();
  await expect(page).toHaveURL(/\/studio/);
  await waitForHydration(page);
  await expect(html(page)).toHaveAttribute("lang", "tr");
  await expect(
    page.getByRole("heading", { name: "Kaldığınız yerden devam edin" }),
  ).toBeVisible();

  await open(page, `${SAMPLE}/overview`);
  await expect(html(page)).toHaveAttribute("lang", "tr");
  await expect(
    page.getByRole("heading", { name: "Filmin tamamı, tek bakışta." }),
  ).toBeVisible();

  // The studio top bar switches back.
  await localeSwitch(page).click();
  await expect(html(page)).toHaveAttribute("lang", "en");
  await expect(
    page.getByRole("heading", { name: "The whole film, at a glance." }),
  ).toBeVisible();
});

test("EN on the sign-in page brings back Enter Film Studio", async ({
  page,
}) => {
  await page.context().clearCookies();
  await open(page, "/sign-in");
  await useTurkish(page);
  await page.reload();
  await waitForHydration(page);
  await expect(html(page)).toHaveAttribute("lang", "tr");
  await expect(
    page.getByRole("button", { name: "Enter Film Studio" }),
  ).toHaveCount(0);
  await localeSwitch(page).click();
  await expect(html(page)).toHaveAttribute("lang", "en");
  await expect(
    page.getByRole("button", { name: "Enter Film Studio" }),
  ).toBeVisible();
});

test("a Turkish Production page names every variant in Turkish", async ({
  page,
}) => {
  await signIn(page);
  await useTurkish(page);
  await open(page, `${SAMPLE}/production`);
  await expect(html(page)).toHaveAttribute("lang", "tr");
  await page.getByRole("button", { name: "Varyant üret", exact: true }).click();
  await expect(page.getByText("Varyant D", { exact: true })).toHaveCount(1);
  await expect(page.getByRole("button", { name: /^Varyant [A-D]/ })).toHaveCount(
    4,
  );
  await expect(page.locator("main")).not.toContainText("Variant");
  await page.getByRole("tab", { name: /^İşler/ }).click();
  await expect(
    page.getByText("Video · Plan 02B", { exact: true }).first(),
  ).toBeVisible();
  await expect(page.locator("main")).not.toContainText("Shot ");
});

test("a Turkish Storyboard marks the English scene title, not the label", async ({
  page,
}) => {
  await signIn(page);
  await useTurkish(page);
  await open(page, `${SAMPLE}/storyboard`);
  const scene = page.locator(".sb-card__scene").first();
  await expect(scene).toHaveText("Sahne 1 · Static in the Rain");
  await expect(scene.locator('[lang="en"]')).toHaveText("Static in the Rain");
});

test("Turkish screens word the caption clip and mark the English scene titles", async ({
  page,
}) => {
  await signIn(page);
  await useTurkish(page);
  await open(page, "/");
  const featured = page.locator(".lp-featured__scene").first();
  await expect(featured).toHaveText("Sahne 1 · Static in the Rain");
  await expect(featured.locator('[lang="en"]')).toHaveText(
    "Static in the Rain",
  );
  // The caption clip is a count and a language code, not a name: it is worded in Turkish.
  await open(page, `${SAMPLE}/timeline`);
  const captions = page.getByRole("group", { name: "Altyazı" });
  await captions.getByRole("button", { name: "6 altyazı · EN" }).click();
  const inspector = page.locator("#tl-inspector-title");
  await expect(inspector).toHaveText("6 altyazı · EN");
  await expect(inspector).not.toHaveAttribute("lang", "en");
  // The guide's note names the scene of Shot 02B in English, marked as such.
  await page.getByRole("button", { name: "Prodüksiyon rehberi" }).click();
  const note = page
    .getByRole("dialog")
    .getByText("Plan 02B · The Lighthouse", { exact: true });
  await expect(note).toBeVisible();
  await expect(note.locator('[lang="en"]')).toHaveText("The Lighthouse");
});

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

for (const view of VIEWS) {
  test(`${view.name} in Turkish fits 390 px`, async ({ page }) => {
    test.slow();
    await page.setViewportSize({ width: 390, height: 844 });
    if (view.role) await signIn(page, view.role);
    else await open(page, "/");
    await useTurkish(page);
    await open(page, view.path);
    await expect(html(page)).toHaveAttribute("lang", "tr");
    for (let step = 1; step < (view.step ?? 1); step++)
      await page.getByRole("button", { name: "Devam", exact: true }).click();
    if (view.step)
      await expect(page.locator(`#wz-title-${view.step}`)).toBeVisible();
    await expectNoOverflow(page, `${view.name} in Turkish at 390 px`);
  });
}
