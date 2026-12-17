import { expect, test, type Page } from "@playwright/test";
import {
  expectNoOverflow,
  expectRealStills,
  NOT_FOUND_TITLE,
  open,
  signIn,
  tabTo,
  waitForHydration,
} from "./helpers";

const SAMPLE = "/studio/projects/project_lantern_signal/overview";
// The sidebar is an off-screen drawer at phone width, so it is found by CSS, not by role.
const STUDIO_NAV = 'nav[aria-label="Studio"]';
// The page content while a drawer or panel is open over it: inert, so it cannot be reached.
const BLOCKED_MAIN = "[inert] #main";

// Exactly one <title>, and it is the not-found one.
async function expectNotFoundTitle(page: Page) {
  await expect(page).toHaveTitle(NOT_FOUND_TITLE);
  await expect(page.locator("title")).toHaveCount(1);
}

// The inline overflow of <html>: "hidden" while the shell locks the page behind a layer.
function rootOverflow(page: Page) {
  return page.evaluate(() => document.documentElement.style.overflow);
}

test("the sidebar marks exactly one destination as current", async ({
  page,
}) => {
  await signIn(page);
  // "page" on the page itself; "true" on the section that holds a deeper page.
  for (const [url, name, value] of [
    ["/studio", "Home", "page"],
    ["/studio/projects", "Projects", "page"],
    [SAMPLE, "Projects", "true"],
  ] as const) {
    await open(page, url);
    const current = page.locator(`${STUDIO_NAV} [aria-current]`);
    await expect(current).toHaveCount(1);
    await expect(current).toHaveText(name);
    await expect(current).toHaveAttribute("aria-current", value);
  }
  await open(page, "/studio/new");
  await expect(page.locator(STUDIO_NAV)).toHaveCount(1);
  await expect(page.locator(`${STUDIO_NAV} [aria-current]`)).toHaveCount(0);
});

test("every nav landmark of a project page marks exactly one current item", async ({
  page,
}) => {
  await signIn(page);
  await open(page, SAMPLE);
  const navs = page.locator("nav");
  expect(await navs.count()).toBe(3); // the sidebar, the breadcrumb, the workspace tabs
  for (const nav of await navs.all())
    await expect(
      nav.locator("[aria-current]"),
      (await nav.getAttribute("aria-label")) ?? "nav",
    ).toHaveCount(1);
  // The sidebar's Projects is the section, not the page: two "current page" markers, not three.
  await expect(page.locator('[aria-current="page"]')).toHaveCount(2);
  await expect(page.locator(`${STUDIO_NAV} [aria-current]`)).toHaveAttribute(
    "aria-current",
    "true",
  );
});

test("the studio home's server HTML has a heading and a date", async ({
  page,
}) => {
  await signIn(page);
  // The page as sent, before any JavaScript: the session cookie rides along.
  const html = await (await page.request.get("/studio")).text();
  const text = (pattern: RegExp) =>
    (html.match(pattern)?.[1] ?? "").replace(/<[^>]*>/g, "").trim();
  const heading = text(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  expect(heading).toMatch(/^Good (morning|afternoon|evening), Mira\.$/);
  expect(text(/<p class="hm-hero__date">([\s\S]*?)<\/p>/)).not.toBe("");
  // The greeting keeps its words once the page hydrates: nothing changes after load.
  await open(page, "/studio");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
});

test("the Overview says once that the brief did not plan the sample", async ({
  page,
}) => {
  const note =
    "The offline demo opened the sample production. Your brief was not used to plan it.";
  await signIn(page);
  // The live region is in the server's HTML, empty, before any note is put into it.
  const html = await (await page.request.get(SAMPLE)).text();
  expect(html).toMatch(
    /<div class="ov-head">[\s\S]*?<p class="ov-ack__text" role="status"><\/p>/,
  );
  await open(page, "/studio/new");
  for (let step = 1; step <= 3; step++)
    await page.getByRole("button", { name: "Continue", exact: true }).click();
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Create project" }).click();
  await expect(page).toHaveURL(/project_lantern_signal\/overview/);
  const status = page.getByRole("status").filter({ hasText: note });
  await expect(status).toBeVisible();
  // The live region holds the words only: its Dismiss button is not announced with them.
  await expect(status).toHaveText(note);
  await expect(status.getByRole("button")).toHaveCount(0);
  // Dismissing it hands focus on to the next step.
  await page.getByRole("button", { name: "Dismiss" }).click();
  await expect(page.getByText(note)).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: /^Resolve Shot/ }),
  ).toBeFocused();
  await open(page, SAMPLE);
  await expect(
    page.getByRole("heading", { name: "The whole film, at a glance." }),
  ).toBeVisible();
  await expect(page.getByText(note)).toHaveCount(0);
});

test("a stored brief carries through sign-in into the wizard", async ({
  page,
}) => {
  const brief = {
    text: "A lighthouse keeper records the last storm of the season.",
    type: "short_drama",
  };
  await page.addInitScript((value) => {
    sessionStorage.setItem("synemaze.brief", value);
  }, JSON.stringify(brief));
  await signIn(page);
  await expect(page).toHaveURL(/\/studio\/new$/);
  await waitForHydration(page);
  await expect(
    page
      .getByRole("group", { name: "Project type" })
      .getByRole("button", { name: /Short Drama/, pressed: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  // The new step's title takes focus, so a screen reader announces the step.
  await expect(
    page.getByRole("heading", {
      name: "Give the story a clear starting point.",
    }),
  ).toBeFocused();
  await expect(
    page.getByRole("textbox", { name: "Brief or script" }),
  ).toHaveValue(brief.text);
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await expect(
    page.getByText("Offline demo: this opens the sample production."),
  ).toBeVisible();

  // Submitting past the disabled button opens nothing while the rights box is unticked.
  await page
    .locator("form")
    .evaluate((form: HTMLFormElement) => form.requestSubmit());
  await page.waitForLoadState("networkidle");
  await expect(page).toHaveURL(/\/studio\/new$/);
  await expect(
    page.getByRole("button", { name: "Create project" }),
  ).toBeDisabled();
});

test("a reviewer sees only the shared project", async ({ page }) => {
  await signIn(page, "Reviewer");
  for (const url of ["/studio", "/studio/projects"]) {
    await open(page, url);
    const main = page.getByRole("main");
    await expect(
      main.getByRole("link", { name: /The Lantern Signal/ }),
    ).toBeVisible();
    await expect(page.getByText("Salt Air / 30")).toHaveCount(0);
    await expect(page.getByText("Echo Room")).toHaveCount(0);
  }
  // The one project a reviewer is offered must open, not 404.
  await open(page, "/studio");
  await page
    .getByRole("main")
    .getByRole("link", { name: /The Lantern Signal/ })
    .click();
  await expect(page).toHaveURL(/project_lantern_signal\/activity/);
  await expect(
    page.getByText("REVIEW DECISION", { exact: true }),
  ).toBeVisible();
});

test("a project that is not shared answers 404 for a reviewer", async ({
  page,
}) => {
  await signIn(page, "Reviewer");
  const denied = await page.goto("/studio/projects/project_salt_air/overview");
  expect(denied?.status()).toBe(404);
  // In the shell, under the not-found title, and without the project's name.
  await expect(page.getByText("This page could not be found.")).toBeVisible();
  await expect(page.locator(STUDIO_NAV)).toHaveCount(1);
  await expectNotFoundTitle(page);
  await expect(page.getByText("Salt Air / 30")).toHaveCount(0);
});

test("a reviewer cannot start a project", async ({ page }) => {
  // A brief left by the landing page must not carry a reviewer into the wizard.
  await page.addInitScript(() => {
    sessionStorage.setItem(
      "synemaze.brief",
      JSON.stringify({
        text: "A film a reviewer may not start.",
        type: "film",
      }),
    );
  });
  await signIn(page, "Reviewer");
  await waitForHydration(page);
  await expect(
    page.getByRole("heading", { name: "Your review queue" }),
  ).toBeVisible();
  // A redirect would be a request in flight: once the network is quiet the page has stayed.
  await page.waitForLoadState("networkidle");
  await expect(page).toHaveURL(/\/studio$/);
  // No way in from the home: sidebar button, prompt box and format tiles all lead there.
  await expect(page.locator('a[href="/studio/new"]')).toHaveCount(0);
  await expect(
    page.getByRole("textbox", { name: "Describe the film you want to make" }),
  ).toHaveCount(0);

  const wizard = await page.goto("/studio/new");
  expect(wizard?.status()).toBe(404);
  await expect(page.getByText("This page could not be found.")).toBeVisible();
  await expectNotFoundTitle(page);
  await expect(page.getByRole("button", { name: "Continue" })).toHaveCount(0);
});

test("the projects page shows three project cards with loaded stills", async ({
  page,
}) => {
  await signIn(page);
  await open(page, "/studio/projects");
  const cards = page
    .getByRole("list", { name: "Projects" })
    .getByRole("listitem");
  await expect(cards).toHaveCount(3);
  for (const card of await cards.all()) {
    const still = card.locator("img");
    await expect(still).toHaveCount(1);
    await still.scrollIntoViewIfNeeded();
    await expect
      .poll(() => still.evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
  }
});

test("the studio home shows real stills and the other projects as cards", async ({
  page,
}) => {
  await signIn(page);
  await open(page, "/studio");
  await expect(
    page.getByRole("textbox", { name: "Describe the film you want to make" }),
  ).toBeVisible();
  await expectRealStills(page);
  // The two other projects are media cards under the Continue card.
  await expect(
    page.getByRole("list", { name: "Projects" }).getByRole("listitem"),
  ).toHaveCount(2);
});

test("an unknown studio URL shows the not-found screen inside the shell", async ({
  page,
}) => {
  await signIn(page);
  const response = await page.goto("/studio/does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByText("This page could not be found.")).toBeVisible();
  await expect(page.locator(STUDIO_NAV)).toHaveCount(1);
  await expectNotFoundTitle(page);

  // A page a creator may not see is a 404 as well, not a 200 with a not-found body.
  const admin = await page.goto("/studio/admin");
  expect(admin?.status()).toBe(404);
  await expectNotFoundTitle(page);

  // So is a project that does not exist.
  const project = await page.goto("/studio/projects/no-such-project/overview");
  expect(project?.status()).toBe(404);
  await expectNotFoundTitle(page);
});

test("at 390 px the drawer closes on Escape and no studio screen overflows", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await signIn(page, "Admin");
  await waitForHydration(page);
  const menu = page.getByRole("button", { name: "Open navigation" });
  const nav = page.getByRole("navigation", { name: "Studio" });
  await expect(nav).toBeHidden();
  await menu.click();
  await expect(nav).toBeVisible();
  // Focus moves into the drawer and the page behind it is out of reach.
  await expect(
    page.getByRole("button", { name: "Close navigation" }),
  ).toBeFocused();
  await expect(page.locator(BLOCKED_MAIN)).toHaveCount(1);
  expect(await rootOverflow(page)).toBe("hidden");
  // Every control in the open drawer is a 44 px touch target.
  const controls = page.locator("aside a, aside button");
  expect(await controls.count()).toBeGreaterThan(4);
  for (const control of await controls.all()) {
    const box = await control.boundingBox();
    expect(
      Math.min(box?.width ?? 0, box?.height ?? 0),
      `drawer control "${await control.innerText()}"`,
    ).toBeGreaterThanOrEqual(44);
  }
  await page.keyboard.press("Escape");
  await expect(nav).toBeHidden();
  await expect(menu).toBeFocused();
  await expect(page.locator(BLOCKED_MAIN)).toHaveCount(0);
  expect(await rootOverflow(page)).toBe("");

  // Growing past 64rem turns the drawer back into the sidebar: nothing stays blocked or
  // locked, and focus lands on a control that is still on screen.
  await menu.click();
  await expect(page.locator(BLOCKED_MAIN)).toHaveCount(1);
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator(BLOCKED_MAIN)).toHaveCount(0);
  expect(await rootOverflow(page)).toBe("");
  await expect(
    page.getByRole("link", { name: "SyneMaze Film Studio home" }),
  ).toBeFocused();
  await page.setViewportSize({ width: 390, height: 844 });

  for (const url of ["/studio", "/studio/projects", "/studio/admin"]) {
    await open(page, url);
    await expectNoOverflow(page);
  }
  await open(page, "/studio/new");
  await expectNoOverflow(page);
  for (let step = 2; step <= 4; step++) {
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await expectNoOverflow(page);
  }
});

test("the production guide closes on Escape and returns focus", async ({
  page,
  isMobile,
}) => {
  await signIn(page);
  await waitForHydration(page);
  const toggle = page.getByRole("button", { name: "Production guide" });
  const guide = page.getByRole("dialog", { name: "Production guide" });
  await toggle.click();
  await expect(guide).toBeVisible();
  await expect(page.getByRole("button", { name: "Close guide" })).toBeFocused();
  await expect(page.locator(BLOCKED_MAIN)).toHaveCount(1);
  expect(await rootOverflow(page)).toBe("hidden");
  // The root skip link sits before the panel in the page; it is out of reach too.
  const skipLink = page.locator(".ui-skip-link");
  for (let presses = 0; presses < 4; presses++) {
    await page.keyboard.press("Shift+Tab");
    expect(
      await skipLink.evaluate((link) => link === document.activeElement),
      "focus on the skip link behind the guide",
    ).toBe(false);
  }
  // Playwright has no mouse wheel for mobile WebKit; the lock itself is checked above.
  if (!isMobile) {
    await page.mouse.move(300, 400);
    await page.mouse.wheel(0, 800);
    await page.waitForTimeout(300);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  }
  await page.keyboard.press("Escape");
  await expect(guide).toHaveCount(0);
  await expect(toggle).toBeFocused();
  expect(await rootOverflow(page)).toBe("");

  // On a phone the panel covers the whole screen, so there is no backdrop to press.
  if ((page.viewportSize()?.width ?? 0) > 640) {
    await toggle.click();
    await expect(guide).toBeVisible();
    await page.mouse.click(40, 400);
    await expect(guide).toHaveCount(0);
  }
});

test("the prompt box and the wizard complete with the keyboard alone", async ({
  page,
}) => {
  await signIn(page);
  await waitForHydration(page);
  await tabTo(
    page,
    page.getByRole("textbox", { name: "Describe the film you want to make" }),
  );
  await page.keyboard.type("Two strangers trace a tone inside a storm.");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/studio\/new$/);

  const film = page
    .getByRole("group", { name: "Project type" })
    .getByRole("button", { name: /^Film/ });
  await expect(film).toHaveAttribute("aria-pressed", "true");
  const social = page
    .getByRole("group", { name: "Project type" })
    .getByRole("button", { name: /Social Video/ });
  await tabTo(page, social);
  await page.keyboard.press("Space");
  await expect(social).toHaveAttribute("aria-pressed", "true");

  const next = page.getByRole("button", { name: "Continue", exact: true });
  for (let step = 1; step <= 3; step++) {
    await tabTo(page, next);
    await page.keyboard.press("Enter");
  }
  await tabTo(page, page.getByRole("checkbox"));
  await page.keyboard.press("Space");
  await tabTo(page, page.getByRole("button", { name: "Create project" }));
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/project_lantern_signal\/overview/);
});
