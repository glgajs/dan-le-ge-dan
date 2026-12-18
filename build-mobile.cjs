"use strict";

const fs = require("node:fs");
const path = require("node:path");
const read = file => fs.readFileSync(path.join(__dirname, file), "utf8");

const html = read("index.html")
  .replace('<link rel="stylesheet" href="style.css">', () => '<style>' + read("style.css") + '</style>')
  .replace('<script src="game.js" defer></script>', "")
  .replace("</body>", () => '<script>' + read("game.js") + '</script></body>')
  .replace(/assets\/[a-z0-9-]+\.svg/g, file => "data:image/svg+xml;base64," + Buffer.from(read(file)).toString("base64"));

if (html.includes("assets/")) throw new Error("Unresolved mobile asset");
fs.writeFileSync(path.join(__dirname, "eggs-mobile.html"), html);
