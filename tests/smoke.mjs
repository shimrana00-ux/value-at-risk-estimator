import { chromium } from "playwright";
import assert from "node:assert/strict";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
try {
  await page.goto("http://127.0.0.1:4173/", { waitUntil: "networkidle" });
  assert.equal(await page.title(), "Value at Risk Estimator — Eleanor Ridge");
  assert.equal(await page.locator("#var").innerText(), "$1,980.00");
  assert.equal(await page.locator("#var-percent").innerText(), "1.98%");

  await page.locator("#days").fill("4");
  assert.equal(await page.locator("#var").innerText(), "$3,960.00");
  await page.locator("#z").fill("2.33");
  assert.equal(await page.locator("#var-percent").innerText(), "2.80%");

  await page.locator("#days").fill("0");
  assert.equal(await page.locator("#var").innerText(), "Check inputs");
  await page.locator("#days").fill("253");
  assert.equal(await page.locator("#var").innerText(), "Check inputs");
  await page.locator("#days").fill("1");
  await page.locator("#port").fill("");
  assert.equal(await page.locator("#var").innerText(), "Check inputs");

  await page.locator("#reset").click();
  assert.equal(await page.locator("#var").innerText(), "$1,980.00");
  await page.setViewportSize({ width: 390, height: 844 });
  assert.ok(await page.locator("#var").isVisible());
  console.log("VaR smoke test passed: baseline, horizon scaling, z-score sensitivity, invalid horizon, blank input, reset, and mobile visibility.");
} finally {
  await browser.close();
}
