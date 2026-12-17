import { expect, test, type Page } from "@playwright/test";
import { expectNoOverflow, expectRealStills, open, signIn } from "./helpers";

const promptInput = (page: Page) =>
  page.getByRole("textbox", { name: "Describe the film you want to make" });

test("landing shows real stills and none of the drawn placeholders", async ({
  page,
}) => {
  await open(page, "/");
  expect(await page.locator("img").count()).toBeGreaterThanOrEqual(8);
  // Off-screen stills are lazy: each one loads when it scrolls near. Scrolled in the page,
  // not with a Playwright action, which would wait for the hero still's opening zoom to end.
  const broken = await page.evaluate(async () => {
    const failed: string[] = [];
    for (const image of document.images) {
      image.scrollIntoView({
        behavior: "instant",
        block: "center",
        inline: "center",
      });
      const deadline = Date.now() + 10_000;
      while (image.naturalWidth === 0 && Date.now() < deadline)
        await new Promise((resolve) => setTimeout(resolve, 50));
      if (image.naturalWidth === 0) failed.push(image.currentSrc || image.src);
    }
    return failed;
  });
  expect(broken).toEqual([]);
  await expectRealStills(page, 8);
});

test("the prompt box carries the brief and type to sign-in", async ({
  page,
}) => {
  await open(page, "/");
  await promptInput(page).fill("A ferry ghost story");
  await page
    .getByRole("group", { name: "Project type" })
    .getByRole("button", { name: "Film", exact: true })
    .click();
  await promptInput(page).press("Enter");
  await expect(page).toHaveURL(/\/sign-in$/);
  const stored = await page.evaluate(() =>
    sessionStorage.getItem("synemaze.brief"),
  );
  expect(JSON.parse(stored ?? "null")).toEqual({
    text: "A ferry ghost story",
    type: "film",
  });
});

test("the prompt note and sign-in say what the brief leads to", async ({
  page,
}) => {
  await open(page, "/");
  await expect(
    page.getByText(
      "Offline demo: your brief opens the project wizard, then the sample production. Nothing is generated.",
    ),
  ).toBeVisible();
  await open(page, "/sign-in");
  await expect(
    page.getByRole("heading", { name: "Sign in", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("Sign in to start your project.")).toHaveCount(0);
  await open(page, "/");
  await promptInput(page).fill("A ferry ghost story");
  await promptInput(page).press("Enter");
  await expect(page).toHaveURL(/\/sign-in$/);
  await expect(page.getByText("Sign in to start your project.")).toBeVisible();
});

test("a signed-in visitor goes from the landing prompt box straight to the wizard", async ({
  page,
}) => {
  await open(page, "/sign-in");
  await page.getByRole("button", { name: "Enter Film Studio" }).click();
  await expect(page).toHaveURL(/\/studio$/);
  await open(page, "/");
  await promptInput(page).fill("A ferry ghost story");
  await promptInput(page).press("Enter");
  await expect(page).toHaveURL(/\/studio\/new$/);
  await expect(
    page.getByRole("heading", { name: "What are you making?" }),
  ).toBeVisible();
  // And sign-in itself sends a signed-in visitor to the studio.
  await page.goto("/sign-in");
  await expect(page).toHaveURL(/\/studio$/);
});

test("a signed-in reviewer's prompt note says the brief opens the studio home", async ({
  page,
}) => {
  await signIn(page, "Reviewer");
  await open(page, "/");
  await expect(
    page.getByText(
      "Offline demo: reviewers cannot start a project, so this opens the studio home. Nothing is generated.",
      { exact: true },
    ),
  ).toBeVisible();
  await expect(page.getByText(/opens the project wizard/)).toHaveCount(0);
});

test("the brief counter belongs to the textarea and the limit is announced", async ({
  page,
}) => {
  await open(page, "/");
  const prompt = promptInput(page);
  const status = page.locator(".ui-prompt").getByRole("status");
  await prompt.fill("a".repeat(500));
  await expect(prompt).toHaveAccessibleDescription(/500\/600/);
  await expect(status).toHaveText("");
  await prompt.fill("a".repeat(540));
  await expect(status).toHaveText(
    "The brief is close to its 600-character limit.",
  );
  await prompt.fill("a".repeat(600));
  await expect(prompt).toHaveAccessibleDescription(/600\/600/);
  await expect(status).toHaveText(
    "The brief has reached its 600-character limit.",
  );
});

test("an empty prompt box stays on the landing page and says why", async ({
  page,
}) => {
  await open(page, "/");
  await page.getByRole("button", { name: "Start project" }).click();
  await expect(
    page.getByText("Write a sentence about your film first."),
  ).toBeVisible();
  await expect(page).toHaveURL(/\/$/);
});

test("the legacy sample opens in a viewer that Escape closes", async ({
  page,
}) => {
  await open(page, "/");
  const tile = page.getByRole("button", { name: /Legacy animatic/ }).first();
  await tile.click();
  const viewer = page.getByRole("dialog");
  await expect(viewer).toBeVisible();
  await expect(viewer).toContainText("Legacy animatic");
  await expect(viewer.locator("img")).toHaveCount(5);
  await page.keyboard.press("Escape");
  await expect(viewer).toBeHidden();
  await expect(tile).toBeFocused();
});

test("the Lantern Signal group holds mock fixtures only, and its viewer opens at the top", async ({
  page,
}) => {
  await open(page, "/");
  // Scroll another production's viewer first: a kept position or title would show below.
  await page
    .getByRole("button", { name: /Legacy animatic/ })
    .first()
    .click();
  const viewer = page.getByRole("dialog");
  const body = viewer.getByRole("region");
  await expect(viewer.locator("img")).toHaveCount(5);
  await body.evaluate((element) => element.scrollTo(0, element.scrollHeight));
  expect(await body.evaluate((element) => element.scrollTop)).toBeGreaterThan(
    0,
  );
  await page.keyboard.press("Escape");

  await page
    .getByRole("group", { name: "Filter sample productions" })
    .getByRole("button", { name: "The Lantern Signal" })
    .click();
  const tiles = page.locator("#samples .lp-tile");
  await expect(tiles).toHaveCount(3);
  for (const tile of await tiles.all())
    await expect(tile).toContainText("Mock fixture");

  await tiles.first().click();
  await expect(viewer.getByRole("heading")).toHaveText("The Lantern Signal");
  expect(await body.evaluate((element) => element.scrollTop)).toBe(0);
  await expect(viewer.getByText("Mock fixture")).toHaveCount(3);
  await expect(viewer.getByText(/Sample still|Legacy animatic/)).toHaveCount(0);
});

test("the media credits dialog lists the credited stills", async ({ page }) => {
  await open(page, "/");
  await page.getByRole("button", { name: "Media credits" }).click();
  const credits = page.getByRole("dialog");
  await expect(credits).toBeVisible();
  await expect(credits.getByRole("link")).toHaveCount(20);
  await expect(credits).toContainText("Luca Severin");

  // A drag that starts inside the dialog and ends on the backdrop is not a backdrop click.
  const box = await credits.boundingBox();
  if (!box) throw new Error("the credits dialog has no box");
  await page.mouse.move(box.x + 60, box.y + 40);
  await page.mouse.down();
  await page.mouse.move(5, 5);
  await page.mouse.up();
  await expect(credits).toBeVisible();

  await page.mouse.click(5, 5);
  await expect(credits).toBeHidden();
});

// The hero's demo recording, in the interface language. lib/i18n LOCALE_COOKIE picks it.
for (const demo of [
  {
    locale: "en",
    open: "Watch the demo",
    title: "The demo in six steps",
    video: "Screen recording of the six-step demo path",
    try: "Try it yourself",
  },
  {
    locale: "tr",
    open: "Demoyu izle",
    title: "Altı adımda demo",
    video: "Altı adımlık demo yolunun ekran kaydı",
    try: "Hemen dene",
  },
]) {
  test(`"${demo.open}" plays the ${demo.locale} recording, lists its six steps, pauses on close and gives focus back`, async ({
    page,
    request,
    baseURL,
  }) => {
    await page
      .context()
      .addCookies([
        { name: "synemaze.locale", value: demo.locale, url: baseURL! },
      ]);
    await open(page, "/");
    // Not on the page until the dialog opens, so a landing visit loads none of the recording.
    const video = page.locator("video");
    await expect(video).toHaveCount(0);
    const button = page.getByRole("button", { name: demo.open });
    await expect(button).toBeVisible();
    await button.click();
    const dialog = page.getByRole("dialog", { name: demo.title });
    await expect(dialog).toBeVisible();

    const file = `/media/demo/walkthrough-${demo.locale}`;
    await expect(video).toHaveAttribute("src", `${file}.mp4`);
    await expect(video).toHaveAttribute("poster", `${file}.jpg`);
    await expect(video).toHaveAccessibleName(demo.video);
    await expect(video).not.toHaveAttribute("autoplay");
    for (const path of [`${file}.mp4`, `${file}.jpg`])
      expect((await request.head(path)).status(), path).toBe(200);
    await expect(dialog.getByRole("listitem")).toHaveCount(6);
    // Signed out, the way in is sign-in, like the prompt box.
    await expect(dialog.getByRole("link", { name: demo.try })).toHaveAttribute(
      "href",
      "/sign-in",
    );

    // Playing when the dialog closes, it must stop rather than play on unseen.
    await video.evaluate((element: HTMLVideoElement) => {
      element.muted = true;
      return element.play();
    });
    await expect
      .poll(() => video.evaluate((element: HTMLVideoElement) => element.paused))
      .toBe(false);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(button).toBeFocused();
    // The dialog's close event, which pauses it, is dispatched after the dialog has closed.
    await expect
      .poll(() => video.evaluate((element: HTMLVideoElement) => element.paused))
      .toBe(true);
  });
}

test("the landing page makes no claim the product cannot back", async ({
  page,
}) => {
  await open(page, "/");
  const text = (await page.locator("body").innerText()).toLowerCase();
  for (const claim of ["community", "customers", "testimonial", "trusted by"])
    expect(text).not.toContain(claim);
});

test("sign-in role tabs move with the arrow keys", async ({ page }) => {
  await open(page, "/sign-in");
  // The still beside the form is a real picture, not a drawing.
  await expectRealStills(page);
  const creator = page.getByRole("tab", { name: /^Creator/ });
  const reviewer = page.getByRole("tab", { name: /^Reviewer/ });
  await creator.focus();
  await page.keyboard.press("ArrowRight");
  await expect(reviewer).toBeFocused();
  await expect(reviewer).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel").getByLabel("Email")).toHaveValue(
    "reviewer@synemaze.local",
  );
  await page.keyboard.press("ArrowLeft");
  await expect(creator).toHaveAttribute("aria-selected", "true");
});

test("the nav keeps its section links at phone width", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, "/");
  const nav = page.getByRole("navigation", { name: "Primary" });
  for (const name of ["Workflow", "Sample productions", "Provenance"])
    await expect(nav.getByRole("link", { name })).toBeInViewport();
  await nav.getByRole("link", { name: "Provenance" }).click();
  await expect(page).toHaveURL(/#provenance$/);
  await expect(page.locator("#provenance")).toBeInViewport();
});

// One test per width: twelve page loads in one test outlast its 30 s on WebKit.
for (const width of [390, 480, 600, 660, 720, 768]) {
  test(`landing and sign-in do not overflow at ${width} px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 844 });
    for (const path of ["/", "/sign-in"]) {
      await open(page, path);
      await expectNoOverflow(page, path);
    }
  });
}
