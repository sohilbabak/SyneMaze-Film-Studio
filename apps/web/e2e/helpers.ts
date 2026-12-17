import { expect, type Locator, type Page } from "@playwright/test";

// Shared by every spec: opening a page, signing in, keyboard reach and layout checks.

export type Role = "Creator" | "Reviewer" | "Admin";

// The one title of every page that answers 404.
export const NOT_FOUND_TITLE = "Page not found · SyneMaze Film Studio";

export async function waitForHydration(page: Page) {
  await expect(page.locator("html")).toHaveAttribute("data-hydrated", "true");
}

export async function open(page: Page, path: string) {
  await page.goto(path);
  await waitForHydration(page);
}

// Signed out first: /sign-in sends a signed-in user on to the studio, so a test that changes
// role needs a fresh session.
export async function signIn(page: Page, role: Role = "Creator") {
  await page.context().clearCookies();
  await open(page, "/sign-in");
  if (role !== "Creator")
    await page.getByRole("tab", { name: new RegExp(`^${role}`) }).click();
  await page.getByRole("button", { name: "Enter Film Studio" }).click();
  await expect(page).toHaveURL(/\/studio/);
}

// Proves the element is reachable with the Tab key alone.
export async function tabTo(page: Page, target: Locator) {
  for (let presses = 0; presses < 80; presses++) {
    if (await target.evaluate((el) => el === document.activeElement)) return;
    await page.keyboard.press("Tab");
  }
  throw new Error(`Tab never reached ${target}`);
}

// True when the page scrolls sideways.
export function overflows(page: Page) {
  return page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
}

export async function expectNoOverflow(page: Page, where = page.url()) {
  expect(await overflows(page), `horizontal overflow on ${where}`).toBe(false);
}

// Every picture in `scope` is a real still: at least `min` MediaFrames, each holding an <img>.
// A drawn placeholder has no frame, and a still that failed shows a gradient and no <img>.
export async function expectRealStills(scope: Page | Locator, min = 1) {
  const frames = await scope.locator(".ui-media").count();
  expect(frames, "MediaFrames").toBeGreaterThanOrEqual(min);
  await expect(scope.locator(".ui-media > img")).toHaveCount(frames);
}
