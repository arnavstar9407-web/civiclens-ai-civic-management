import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";

const port = 3001;
const base = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--port", String(port)], { stdio: "ignore" });
let browser;
try {
  let ready = false;
  for (let i = 0; i < 60; i++) {
    try { const response = await fetch(base); if (response.ok) { ready = true; break; } } catch {}
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  if (!ready) throw new Error("Production server did not start. Run npm run build first.");
  await mkdir("docs/screenshots", { recursive: true });
  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  for (const [name, path, heading] of [
    ["landing", "/", "Better cities start"],
    ["citizen-overview", "/workspace", "Citizen overview"],
    ["report-form", "/workspace/report", "Report an issue"],
    ["management", "/workspace/manage", "Complaint management"],
    ["analytics", "/workspace/analytics", "Civic analytics"]
  ]) {
    await page.goto(base + path);
    await page.getByRole("heading", { name: new RegExp(heading) }).first().waitFor();
    await page.screenshot({ path: `docs/screenshots/${name}.png`, fullPage: name === "landing" });
  }
  console.log("Captured five screenshots in docs/screenshots.");
} finally {
  await browser?.close();
  server.kill();
}
