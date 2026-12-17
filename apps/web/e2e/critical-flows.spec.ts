import { expect, test } from "@playwright/test";
import { signIn, waitForHydration } from "./helpers";

test("creator signs in, completes project wizard, and reaches structured workspace", async ({ page }) => {
  await signIn(page);
  await page.goto("/studio/new");
  await waitForHydration(page);
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Give the story a clear starting point." })).toBeVisible();
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Create project" }).click();
  await expect(page).toHaveURL(/project_lantern_signal\/overview/);
  await expect(page.getByRole("heading", { name: "The whole film, at a glance." })).toBeVisible();
});

test("mock generation, retry, approval context, and export lifecycle are explicit", async ({ page }) => {
  // Generating moves focus to the new take. On a phone that scrolls the page smoothly, and a
  // click on Retry during the scroll can land beside it; reduced motion makes the scroll instant.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await signIn(page);
  await page.goto("/studio/projects/project_lantern_signal/production");
  await waitForHydration(page);
  await page.getByRole("button", { name: "Generate variant", exact: true }).click();
  await expect(page.getByText("Variant D", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Retry", exact: true }).click();
  await expect(page.getByRole("button", { name: "Retry", exact: true })).toHaveCount(0);
  await page.goto("/studio/projects/project_lantern_signal/exports");
  await waitForHydration(page);
  await page.getByRole("button", { name: "New export" }).click();
  await expect(page.getByText("Film Preview is ready", { exact: true })).toBeVisible({ timeout: 7_000 });
});

test("reviewer can access shared project but not a creator-private project", async ({ page }) => {
  await signIn(page, "Reviewer");
  await page.goto("/studio/projects/project_lantern_signal/activity");
  await waitForHydration(page);
  await expect(page.getByText("REVIEW DECISION", { exact: true })).toBeVisible();
  await page.goto("/studio/projects/project_salt_air/overview");
  await expect(page.getByText("This page could not be found.")).toBeVisible();
});

test("mobile production and review surfaces do not overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await signIn(page);
  await page.goto("/studio/projects/project_lantern_signal/production");
  await waitForHydration(page);
  await expect(page.getByRole("heading", { name: "Shot 02B · Second listener" })).toBeVisible();
  const overflows = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(overflows).toBe(false);
});
