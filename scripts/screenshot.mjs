// Usage: node scripts/screenshot.mjs <path> [name] [--hover=<selector>]
// Saves full-page screenshots at 1440×900 and 390×844 to .verification/.
import { chromium } from "playwright";

const path = process.argv[2] ?? "/";
const name = process.argv[3] ?? (path.replace(/\W+/g, "-").replace(/^-|-$/g, "") || "home");
const base = process.env.BASE_URL ?? "http://localhost:3000";

const viewports = [
  { label: "desktop", width: 1440, height: 900 },
  { label: "mobile", width: 390, height: 844 },
];

const browser = await chromium.launch();
for (const vp of viewports) {
  const page = await browser.newPage({
    viewport: { width: vp.width, height: vp.height },
    reducedMotion: "reduce",
  });
  await page.goto(base + path, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  // Scroll through the page so lazy images load, then go back to the top.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(300);
  const file = `.verification/${name}-${vp.label}.png`;
  await page.screenshot({ path: file, fullPage: true });
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  console.log(`${file}  horizontal overflow: ${overflow}px`);
  await page.close();
}
await browser.close();
