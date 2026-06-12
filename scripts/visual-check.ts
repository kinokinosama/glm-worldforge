import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";
import { PNG } from "pngjs";

const appUrl = process.env.APP_URL ?? "http://localhost:5173";
const outputDir = path.resolve(process.cwd(), "submission");
const screenshotPath = path.join(outputDir, "visual-check.png");

await mkdir(outputDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 980 } });
await page.goto(appUrl, { waitUntil: "domcontentloaded" });
await page.getByRole("button", { name: /run replay showcase/i }).waitFor({ timeout: 20_000 });
await page.getByRole("button", { name: /run replay showcase/i }).click();
await page.waitForSelector("text=Delivery / 最终交付", { timeout: 20_000 });
await page.waitForSelector("text=First-person World", { timeout: 10_000 });
await page.waitForSelector("text=Space jump", { timeout: 10_000 });
await page.waitForSelector(".crosshair", { timeout: 10_000 });
await page.waitForSelector("canvas", { timeout: 10_000 });
await page.locator("canvas").click();
await page.keyboard.press("KeyW");
await page.keyboard.press("KeyD");
await page.keyboard.press("Space");
await page.keyboard.press("ShiftLeft");

const canvasInfo = await page.locator("canvas").evaluate((canvas: HTMLCanvasElement) => {
  const context = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
  return {
    width: canvas.width,
    height: canvas.height,
    hasWebGl: Boolean(context)
  };
});

if (!canvasInfo.hasWebGl || canvasInfo.width < 200 || canvasInfo.height < 200) {
  throw new Error(`Canvas did not initialize correctly: ${JSON.stringify(canvasInfo)}`);
}

const screenshot = await page.screenshot({ path: screenshotPath, fullPage: true });
await browser.close();

const png = PNG.sync.read(screenshot);
let brightPixels = 0;
let variedPixels = 0;

for (let index = 0; index < png.data.length; index += 4) {
  const red = png.data[index];
  const green = png.data[index + 1];
  const blue = png.data[index + 2];
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  if (max > 40) brightPixels += 1;
  if (max - min > 12) variedPixels += 1;
}

const totalPixels = png.width * png.height;
const brightRatio = brightPixels / totalPixels;
const variedRatio = variedPixels / totalPixels;

if (brightRatio < 0.08 || variedRatio < 0.03) {
  throw new Error(`Screenshot appears blank or visually flat: brightRatio=${brightRatio}, variedRatio=${variedRatio}`);
}

console.log(`Visual check passed for ${appUrl}`);
console.log(`Canvas ${canvasInfo.width}x${canvasInfo.height}, brightRatio=${brightRatio.toFixed(3)}, variedRatio=${variedRatio.toFixed(3)}`);
console.log(`Screenshot written to ${screenshotPath}`);
