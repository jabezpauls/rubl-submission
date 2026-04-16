import { chromium, type Browser } from "playwright-core";

const CHROMIUM_PATH = process.env.CHROMIUM_PATH || "/usr/bin/chromium";

// Singleton browser instance — reused across requests
let browserPromise: Promise<Browser> | null = null;

function getBrowser(): Promise<Browser> {
  if (!browserPromise) {
    browserPromise = chromium
      .launch({
        executablePath: CHROMIUM_PATH,
        args: [
          "--no-sandbox",
          "--disable-setuid-sandbox",
          "--disable-dev-shm-usage",
          "--disable-gpu",
        ],
      })
      .catch((err) => {
        browserPromise = null;
        throw err;
      });
  }
  return browserPromise;
}

export interface PageScreenshots {
  /** Full-page screenshot as base64 JPEG */
  fullPage: string;
  /** Above-the-fold screenshot as base64 JPEG */
  aboveTheFold: string;
}

/**
 * Renders a URL in a headless browser and takes screenshots
 * for AI visual analysis of brand colors.
 */
export async function capturePageScreenshots(
  url: string,
  options: { timeout?: number } = {}
): Promise<PageScreenshots | null> {
  const { timeout = 15_000 } = options;

  let browser: Browser;
  try {
    browser = await getBrowser();
  } catch (err) {
    console.error("[playwright] Failed to launch browser:", err);
    return null;
  }

  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    userAgent:
      "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  });

  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout });
    // Give JS frameworks time to render
    await page.waitForTimeout(3000);

    // Take above-the-fold screenshot (what users see first)
    const aboveTheFoldBuffer = await page.screenshot({
      type: "jpeg",
      quality: 70,
    });

    // Scroll down to load more content, then take full-page screenshot
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(1000);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);

    const fullPageBuffer = await page.screenshot({
      type: "jpeg",
      quality: 50,
      fullPage: true,
    });

    console.log(
      `[playwright] Screenshots captured: above-fold=${(aboveTheFoldBuffer.length / 1024).toFixed(0)}KB, full=${(fullPageBuffer.length / 1024).toFixed(0)}KB`
    );

    return {
      fullPage: fullPageBuffer.toString("base64"),
      aboveTheFold: aboveTheFoldBuffer.toString("base64"),
    };
  } catch (err) {
    console.error("[playwright] Error capturing screenshots:", err);
    return null;
  } finally {
    await context.close();
  }
}
