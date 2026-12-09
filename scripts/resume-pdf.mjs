// Renders /resume to public/resume.pdf with headless Chrome.
//
//   npm run build && npm run resume:pdf
//
// Starts `next start` on a free port, prints the page to A4, then stops the
// server. Set CHROME_PATH if Chrome or Edge isn't in a standard location.
import { spawn, execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { createServer } from "node:net";
import { resolve } from "node:path";

const OUT = resolve("public/resume.pdf");

const CANDIDATES = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);

const chrome = CANDIDATES.find((p) => existsSync(p));
if (!chrome) {
  console.error("Chrome not found. Set CHROME_PATH.");
  process.exit(1);
}

const port = await new Promise((done) => {
  const s = createServer().listen(0, "127.0.0.1", () => {
    const { port } = s.address();
    s.close(() => done(port));
  });
});

const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(port), "-H", "127.0.0.1"], {
  stdio: "ignore",
});

try {
  const url = `http://127.0.0.1:${port}/resume`;
  for (let i = 0; ; i++) {
    try {
      if ((await fetch(url)).ok) break;
    } catch {}
    if (i > 60) throw new Error("next start did not come up");
    await new Promise((r) => setTimeout(r, 500));
  }
  execFileSync(chrome, [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--virtual-time-budget=3000",
    `--print-to-pdf=${OUT}`,
    url,
  ], { stdio: "ignore" });
  console.log(`Wrote ${OUT}`);
} finally {
  server.kill();
}
