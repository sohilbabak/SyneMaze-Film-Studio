// Records the six-step demo path of README "Running the demo" for the landing page's
// "Watch the demo" dialog: once with the English interface, once with the Turkish one.
// Not part of the e2e suite. It drives the production build, which must already be running:
//   pnpm build
//   PORT=3200 pnpm --filter @synemaze/web start
//   pnpm record:demo [en|tr]            (both when no language is named)
// BASE_URL (default http://localhost:3200) names the server; FFMPEG (default "ffmpeg") an
// ffmpeg build with libx264; CAPTION_FONT (default Segoe UI Bold) a font with Turkish glyphs.
// Output: public/media/demo/walkthrough-<lang>.mp4 and .jpg, 1280×776: the 1280×720 page with
// a caption band under it.
// The cursor and click ripple are an overlay this script injects (addInitScript); the step
// captions are drawn by ffmpeg in the band, off the app picture. The app has none of them.
import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium, type Locator } from "@playwright/test";
import { initialShots } from "../lib/demo-data";
import { LOCALE_COOKIE, messages, type Locale } from "../lib/i18n";

const BASE = process.env.BASE_URL ?? "http://localhost:3200";
const FFMPEG = process.env.FFMPEG ?? "ffmpeg";
const FONT = process.env.CAPTION_FONT ?? "C:/Windows/Fonts/segoeuib.ttf";
const OUT = fileURLToPath(new URL("../public/media/demo/", import.meta.url));
const SIZE = { width: 1280, height: 720 };
// The caption band under the page, in the app's tokens: --bg, a rule in --line-strong over
// --bg, "Step N of 6" in --accent and the step title in --text.
const BAND = {
  height: 56,
  bg: "0x0a0a09",
  rule: "0x424240",
  gold: "0xefb93f",
  text: "0xf5f3ee",
  size: 22,
};
const MAX_BYTES = 8 * 1024 * 1024;
// The shot README step 4 opens: the one with the failed mock job that step 5 retries.
const SHOT = initialShots.find((shot) => shot.id === "shot_4")!;
const PROJECT = "/studio/projects/project_lantern_signal";

// A string, not a function: tsx adds name helpers to compiled functions, which do not exist
// in the page. Listens to the real mouse events Playwright sends, so the drawn cursor is
// wherever the mouse is.
const OVERLAY = `(() => {
  let host, cursor;
  function ensure() {
    if (host && host.isConnected) return;
    host = document.createElement("demo-overlay");
    host.style.cssText = "position:fixed;inset:0;z-index:2147483647;pointer-events:none";
    const root = host.attachShadow({ mode: "open" });
    root.innerHTML = \`<style>
      .cursor { position: absolute; left: 0; top: 0; width: 26px; height: 26px; translate: -100px -100px;
        filter: drop-shadow(0 2px 3px rgb(0 0 0 / 0.6)); transition: scale 120ms ease-out; }
      .cursor.down { scale: 0.85; }
      .ripple { position: absolute; width: 44px; height: 44px; margin: -22px 0 0 -22px; border-radius: 50%;
        border: 3px solid #ffd166; animation: ripple 520ms ease-out forwards; }
      @keyframes ripple { from { scale: 0.3; opacity: 1; } to { scale: 1.5; opacity: 0; } }
    </style><svg class="cursor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 2.5v17.2l4.6-4.4 3 6.6 3.1-1.4-3-6.5h6.4z" fill="#fff" stroke="#111" stroke-width="1.4"
        stroke-linejoin="round"/></svg>\`;
    cursor = root.querySelector(".cursor");
    document.documentElement.append(host);
  }
  addEventListener("mousemove", (event) => {
    ensure();
    cursor.style.translate = event.clientX + "px " + event.clientY + "px";
  }, true);
  addEventListener("mousedown", (event) => {
    ensure();
    cursor.classList.add("down");
    const ripple = document.createElement("div");
    ripple.className = "ripple";
    ripple.style.left = event.clientX + "px";
    ripple.style.top = event.clientY + "px";
    host.shadowRoot.append(ripple);
    setTimeout(() => ripple.remove(), 600);
  }, true);
  addEventListener("mouseup", () => cursor && cursor.classList.remove("down"), true);
})();`;

function run(args: string[], cwd?: string) {
  const result = spawnSync(
    FFMPEG,
    ["-hide_banner", "-loglevel", "error", ...args],
    { stdio: "inherit", cwd },
  );
  if (result.status !== 0) throw new Error(`ffmpeg failed: ${args.join(" ")}`);
}

// Seconds, from the "Duration:" line ffmpeg prints for an input.
function duration(file: string) {
  const probe = spawnSync(FFMPEG, ["-hide_banner", "-i", file], {
    encoding: "utf8",
  });
  const match = /Duration: (\d+):(\d+):([\d.]+)/.exec(probe.stderr);
  if (!match) throw new Error(`ffmpeg reports no duration for ${file}`);
  return Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3]);
}

// Walks the six steps and records them. Times are seconds since t0, taken just before the
// page: `steps` holds the start of each step, `end` the end of the walk, `closing` the moment
// the recording stops.
async function record(locale: Locale, dir: string) {
  const m = messages[locale];
  const browser = await chromium.launch();
  try {
    const context = await browser.newContext({
      viewport: SIZE,
      recordVideo: { dir, size: SIZE },
    });
    await context.addCookies([
      { name: LOCALE_COOKIE, value: locale, url: BASE },
    ]);
    await context.addInitScript({ content: OVERLAY });
    const t0 = Date.now();
    const page = await context.newPage();
    const now = () => (Date.now() - t0) / 1000;
    const steps: number[] = [];
    const step = () => steps.push(now());
    let mouse = { x: SIZE.width * 0.7, y: SIZE.height * 0.45 };

    const pause = (ms: number) => page.waitForTimeout(ms);
    const hydrated = () =>
      page.locator('html[data-hydrated="true"]').waitFor({ state: "attached" });
    // Glides the cursor to the middle of `target`, scrolling it into view first if it is not.
    async function point(target: Locator) {
      await target.waitFor();
      const scrolled = await target.evaluate((element) => {
        const box = element.getBoundingClientRect();
        if (box.top >= 96 && box.bottom <= innerHeight - 96) return false;
        element.scrollIntoView({ behavior: "smooth", block: "center" });
        return true;
      });
      if (scrolled) await pause(900);
      const box = await target.boundingBox();
      if (!box) throw new Error(`no box for ${target}`);
      const to = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
      const distance = Math.hypot(to.x - mouse.x, to.y - mouse.y);
      await page.mouse.move(to.x, to.y, {
        steps: Math.round(Math.min(60, Math.max(20, distance / 10))),
      });
      mouse = to;
      await pause(350);
    }
    async function click(target: Locator) {
      await point(target);
      await target.click();
    }
    const tab = (name: string) =>
      page
        .getByRole("navigation", { name: m.workspace.tabsLabel })
        .getByRole("link", { name });

    // 1. Landing: a format and a brief in the prompt box.
    await page.goto(BASE);
    await hydrated();
    await page.mouse.move(mouse.x, mouse.y);
    step();
    await pause(3000);
    // The format of the sample production the wizard opens, so its header matches.
    await click(
      page
        .getByRole("group", { name: m.common.prompt.typeLabel })
        .getByRole("button", {
          name: m.common.projectTypes.branded_content.label,
        }),
    );
    await pause(1000);
    const prompt = page.getByRole("textbox", { name: m.common.prompt.label });
    await click(prompt);
    await prompt.pressSequentially(m.common.prompt.examples[1]!.text, {
      delay: 55,
    });
    await pause(1000);
    await click(page.getByRole("button", { name: m.common.prompt.submit }));

    // 2. Sign in: the Creator account is pre-filled.
    await page.waitForURL(/\/sign-in$/);
    await hydrated();
    step();
    await pause(3500);
    await click(page.getByRole("button", { name: m.signIn.submit }));

    // 3. Wizard: the brief is waiting; four steps, the rights confirmation, Create project.
    await page.waitForURL(/\/studio\/new$/);
    await hydrated();
    step();
    await pause(3000);
    const next = page.getByRole("button", { name: m.wizard.next, exact: true });
    await click(next);
    await pause(3500);
    await click(next);
    await pause(2500);
    await click(next);
    await pause(1500);
    await click(page.getByText(m.wizard.rights.checkTitle));
    await pause(900);
    await click(page.getByRole("button", { name: m.wizard.create }));
    await page.waitForURL(/\/overview$/);
    await pause(4000);

    // 4. Storyboard: a shot card opens that shot in Production. The step starts at the click.
    const storyboard = tab(m.workspace.tabs.storyboard);
    await point(storyboard);
    step();
    await storyboard.click();
    await page.waitForURL(`**${PROJECT}/storyboard`);
    await pause(3500);
    await click(page.getByRole("link", { name: SHOT.title }));

    // 5. Production: Generate variant, then Retry.
    await page.waitForURL(/\/production\?shot=/);
    step();
    await pause(3000);
    await click(
      page.getByRole("button", { name: m.production.generate, exact: true }),
    );
    await page
      .getByText(m.production.variantLabel("D"), { exact: true })
      .first()
      .waitFor();
    await pause(3000);
    const retry = page.getByRole("button", {
      name: m.production.retry,
      exact: true,
    });
    await click(retry);
    await retry.waitFor({ state: "detached" });
    // The note that replaces the failed-job notice: "Retry succeeded on attempt 2."
    await point(page.locator("#pr-retried"));
    await pause(3000);

    // 6. Timeline: play the cut and pick a clip. Exports: a simulated export.
    const timeline = tab(m.workspace.tabs.timeline);
    await point(timeline);
    step();
    await timeline.click();
    await page.waitForURL(`**${PROJECT}/timeline`);
    await pause(1500);
    await click(
      page.getByRole("button", { name: m.timeline.play, exact: true }),
    );
    await pause(3000);
    // The poster: the cut playing, with the player, the selected clip and the video track.
    const poster = now();
    await pause(3000);
    await click(
      page.getByRole("button", {
        name: m.timeline.shotTitle(SHOT.code, SHOT.title),
      }),
    );
    await pause(3000);
    await click(tab(m.workspace.tabs.exports));
    await page.waitForURL(`**${PROJECT}/exports`);
    await pause(1500);
    await click(page.getByRole("button", { name: m.exports.newExport }));
    await page
      .getByText(m.exports.ready(m.exports.presets.film.name), { exact: true })
      .waitFor({ timeout: 15_000 });
    await pause(4500);
    const end = now();

    const video = page.video();
    const closing = now();
    await context.close();
    if (!video) throw new Error("no video was recorded");
    return { webm: await video.path(), steps, end, poster, closing };
  } finally {
    await browser.close();
  }
}

// The caption band: one "Step N of 6 · title" line per step, shown from that step's start
// to the next one's. The whole line is drawn in --text, then "Step N of 6" over it in gold;
// y is set from each text's ascent, so both share one baseline.
function band(locale: Locale, dir: string, times: number[], length: number) {
  const { demo } = messages[locale].landing;
  const font = `fontfile='${FONT.replace(":", "\\:")}'`;
  const at = `x=24:y=${SIZE.height + 36}-ascent:fontsize=${BAND.size}`;
  return [
    `pad=${SIZE.width}:${SIZE.height + BAND.height}:0:0:color=${BAND.bg}`,
    `drawbox=x=0:y=${SIZE.height}:w=${SIZE.width}:h=1:color=${BAND.rule}:t=fill`,
    ...times.flatMap((from, index) => {
      const label = demo.step(index + 1, demo.steps.length);
      // Files, not inline text: no escaping for "·", apostrophes or Turkish letters.
      writeFileSync(join(dir, `label-${index}.txt`), label);
      writeFileSync(
        join(dir, `line-${index}.txt`),
        `${label} · ${demo.steps[index]!.title}`,
      );
      const to = times[index + 1] ?? length;
      const when = `enable='gte(t,${from.toFixed(2)})*lt(t,${to.toFixed(2)})'`;
      return [
        `drawtext=${font}:textfile=line-${index}.txt:fontcolor=${BAND.text}:${at}:${when}`,
        `drawtext=${font}:textfile=label-${index}.txt:fontcolor=${BAND.gold}:${at}:${when}`,
      ];
    }),
  ].join(",");
}

async function encode(locale: Locale) {
  const dir = mkdtempSync(join(tmpdir(), "synemaze-demo-"));
  try {
    const take = await record(locale, dir);
    // The recording ends when the context closes but starts about a second after t0, once the
    // recorder is up. Shifting every time by that lag puts it on the video's own clock, so
    // the trim, the captions and the poster match what is on screen.
    const lag = take.closing - duration(take.webm);
    const start = take.steps[0]!;
    const length = take.end - start;
    const captions = band(
      locale,
      dir,
      take.steps.map((time) => time - start),
      length,
    );
    const mp4 = join(OUT, `walkthrough-${locale}.mp4`);
    // The lowest CRF (sharpest UI text) that keeps the file under MAX_BYTES.
    for (const crf of [24, 27, 30, 33]) {
      run(
        [
          "-y",
          "-ss",
          (start - lag).toFixed(2),
          "-to",
          (take.end - lag).toFixed(2),
          "-i",
          take.webm,
          "-vf",
          captions,
          "-an",
          "-c:v",
          "libx264",
          "-preset",
          "slow",
          "-tune",
          "stillimage",
          "-crf",
          String(crf),
          "-pix_fmt",
          "yuv420p",
          "-movflags",
          "+faststart",
          mp4,
        ],
        // The text files are named relative to it: a Windows path in a filter needs escaping.
        dir,
      );
      if (statSync(mp4).size <= MAX_BYTES) break;
    }
    if (statSync(mp4).size > MAX_BYTES) {
      rmSync(mp4);
      throw new Error(
        `${mp4} is over ${MAX_BYTES} bytes even at CRF 33; shorten the walk.`,
      );
    }
    run([
      "-y",
      "-ss",
      (take.poster - start).toFixed(2),
      "-i",
      mp4,
      "-frames:v",
      "1",
      "-q:v",
      "3",
      join(OUT, `walkthrough-${locale}.jpg`),
    ]);
    const megabytes = (statSync(mp4).size / 1024 / 1024).toFixed(2);
    const marks = take.steps.map((time) => (time - start).toFixed(1));
    console.log(
      `${locale}: ${mp4} · ${length.toFixed(1)} s · ${megabytes} MB · steps at ${marks.join(", ")} s · recorder lag ${lag.toFixed(2)} s`,
    );
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

async function main() {
  const asked = process.argv
    .slice(2)
    .filter((arg): arg is Locale => arg === "en" || arg === "tr");
  if (
    !(await fetch(BASE).then(
      (response) => response.ok,
      () => false,
    ))
  )
    throw new Error(
      `No server at ${BASE}. Start the production build first (see the header).`,
    );
  if (spawnSync(FFMPEG, ["-version"]).status !== 0)
    throw new Error(
      `No ffmpeg at "${FFMPEG}". Set FFMPEG to an ffmpeg with libx264.`,
    );
  if (!existsSync(FONT))
    throw new Error(
      `No font at "${FONT}". Set CAPTION_FONT to a TTF with Turkish glyphs.`,
    );
  for (const locale of asked.length ? asked : (["en", "tr"] as const))
    await encode(locale);
}

void main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
