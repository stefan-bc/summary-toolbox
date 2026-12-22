// Puts the finished HTML into the built pages, so they show at once and can be read without JavaScript.
import fs from "node:fs";
import { render } from "./.ssr/prerender.js";

for (const [file, page] of [["index", "home"], ["help", "help"], ["privacy", "privacy"]]) {
  const path = `../site/${file}.html`, html = fs.readFileSync(path, "utf8"), empty = `<div id="root" data-page="${page}"></div>`;
  if (!html.includes(empty)) throw new Error(`${path} has no empty root`);
  fs.writeFileSync(path, html.replace(empty, () => empty.replace("></div>", `>${render(page)}</div>`)));
}
