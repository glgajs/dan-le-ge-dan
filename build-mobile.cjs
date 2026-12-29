"use strict";

const fs = require("node:fs");
const path = require("node:path");
const read = file => fs.readFileSync(path.join(__dirname, file), "utf8");

const html = read("index.html")
  .replace('<link rel="stylesheet" href="style.css">', () => '<style>' + read("style.css") + '</style>')
  .replace('<link rel="stylesheet" href="home.css">', () => '<style>' + read("home.css") + '</style>')
  .replace('<link rel="stylesheet" href="brocade.css">', () => '<style>' + read("brocade.css") + '</style>')
  .replace(/^[ \t]*<script src="brocade\.js" defer><\/script>\r?\n/m, "")
  .replace('<script src="game.js" defer></script>', "")
  .replace("</body>", () => '<script>' + read("brocade.js") + '\n' + read("game.js") + '</script></body>')
  .replace(/assets\/[a-z0-9-]+\.svg/g, file => "data:image/svg+xml;base64," + Buffer.from(read(file)).toString("base64"));

if (html.includes("assets/")) throw new Error("Unresolved mobile asset");
fs.writeFileSync(path.join(__dirname, "eggs-mobile.html"), html);

// The service worker caches eggs-mobile.html as the offline fallback.
// Bump its cache version whenever the offline file is rebuilt so browsers
// install the new shell on the next online visit.
const swPath = path.join(__dirname, "sw.js");
if (fs.existsSync(swPath)) {
  const sw = fs.readFileSync(swPath, "utf8");
  const updated = sw.replace(/const CACHE = "eggs-shell-v(\d+)";/, (match, version) => {
    const next = Number(version) + 1;
    console.log(`Service Worker cache -> eggs-shell-v${next}`);
    return `const CACHE = "eggs-shell-v${next}";`;
  });
  if (updated !== sw) fs.writeFileSync(swPath, updated);
}
