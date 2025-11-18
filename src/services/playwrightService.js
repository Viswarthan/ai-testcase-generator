
import { chromium } from "playwright";

export async function analyzePage(url) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });

  const html = await page.content();
  const title = await page.title();

  await browser.close();
  return { html, title };
}
