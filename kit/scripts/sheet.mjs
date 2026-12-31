// node scripts/sheet.mjs <CompositionId> [from] [to] [count] [name]  -> out/<name>.jpg (default: sheet)
// Bundles once and renders the stills in parallel tabs, so a sheet takes seconds.
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync } from "node:fs";
import path from "node:path";
const [id = "Pluck", a = "0", b, n = "30", name = "sheet"] = process.argv.slice(2);
const root = path.resolve(import.meta.dirname, ".."), dir = path.join(root, "out", "_" + name);
rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.join(root, "src/index.ts"), publicDir: path.join(root, "public") });
const browser = await openBrowser("chrome");
const composition = await selectComposition({ serveUrl, id, puppeteerInstance: browser });
const { fps, durationInFrames, width, height } = composition, end = b ? +b : durationInFrames / fps, count = +n;
let next = 0;
await Promise.all([...Array(5)].map(async () => {
  while (next < count) {
    const i = next++, t = +a + ((end - +a) * (i + (b ? 0 : 0.5))) / count;
    await renderStill({ serveUrl, composition, puppeteerInstance: browser, frame: Math.min(durationInFrames - 1, Math.round(t * fps)), output: path.join(dir, String(i).padStart(3, "0") + ".jpeg"), imageFormat: "jpeg", scale: 0.35 });
  }
}));
await browser.close({ silent: true });
const cols = width > height ? 5 : 8;
execFileSync("ffmpeg", ["-v", "error", "-y", "-framerate", "1", "-i", path.join(dir, "%03d.jpeg"), "-vf", `scale=480:-1,tile=${cols}x${Math.ceil(count / cols)}:padding=6:color=gray`, "-frames:v", "1", path.join(root, "out", name + ".jpg")]);
console.log(path.join(root, "out", name + ".jpg"));
