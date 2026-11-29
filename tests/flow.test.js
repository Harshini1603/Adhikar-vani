// End-to-end: the English scheme check in a real browser, with typed answers (no microphone).
// Uses Playwright if it is installed; otherwise the test is skipped (CI installs it).
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
let chromium = null;
for (const id of ["playwright", "/opt/node-tools/node_modules/playwright"]) {
  try {
    ({ chromium } = require(id));
    break;
  } catch {}
}

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const TYPES = {
  ".html": "text/html", ".js": "application/javascript", ".css": "text/css", ".json": "application/json",
  ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json",
};

function serve() {
  const server = createServer(async (req, res) => {
    const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
    const file = normalize(join(ROOT, path === "/" ? "index.html" : path));
    if (!file.startsWith(ROOT)) return res.writeHead(403).end();
    try {
      const body = await readFile(file);
      res.writeHead(200, { "content-type": TYPES[extname(file)] || "application/octet-stream" }).end(body);
    } catch {
      res.writeHead(404).end();
    }
  });
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve(server)));
}

test("English demo: Telangana widow gets Aasara pension and Aarogyasri", { skip: !chromium && "Playwright not installed", timeout: 120000 }, async () => {
  const server = await serve();
  const browser = await chromium.launch();
  const errors = [];
  try {
    const page = await browser.newPage({ viewport: { width: 412, height: 900 } });
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    // Pretend there is no speech recogniser, so the app waits for typed answers.
    await page.addInitScript(() => {
      delete window.SpeechRecognition;
      delete window.webkitSpeechRecognition;
    });
    await page.goto(`http://127.0.0.1:${server.address().port}/?mute`);
    await page.click('.lang-tile[data-lang="en"]');

    const answer = async (text) => {
      await page.waitForSelector('body[data-waiting="1"]', { timeout: 15000 });
      await page.evaluate(() => (document.querySelector("#type-form").hidden = false));
      await page.fill("#type-input", text);
      await page.click("#type-send");
    };

    await answer("check my schemes");
    await answer("yes"); // consent
    await answer("1234 5678 9010"); // demo Aadhaar: last digit 0 -> Telangana profile
    await answer("yes"); // digits read back
    await answer("123456"); // demo OTP
    await answer("yes"); // You live in Telangana?
    await answer("yes"); // Aadhaar says 72
    await answer("60000");
    await answer("yes"); // income read back
    await answer("white card");
    await answer("daily wage");
    await answer("no"); // land
    await answer("widow");

    await page.waitForSelector("#panel .scheme", { timeout: 15000 });
    const names = await page.$$eval("#panel .scheme h3", (els) => els.map((e) => e.textContent));
    assert.ok(names.includes("Aasara pension"), `got ${names}`);
    assert.ok(names.includes("Rajiv Aarogyasri"), `got ${names}`);
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
    server.close();
  }
});
