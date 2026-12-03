import { mkdirSync, writeFileSync } from "node:fs";
import { cardCopy } from "muse-grid-account-action-runtime-20261114";

const escapeHtml = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#39;");

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(cardCopy.title)}</title>
    <style>
      :root { color-scheme: light; font-family: ui-sans-serif, system-ui, sans-serif; }
      body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f4f5fa; color: #23273a; }
      main { width: min(34rem, calc(100% - 3rem)); padding: 2.5rem; border-radius: 1.5rem; background: white; box-shadow: 0 1rem 3rem rgba(42, 48, 84, .14); }
      p { color: #61677c; line-height: 1.6; }
    </style>
  </head>
  <body>
    <main>
      <h1>${escapeHtml(cardCopy.heading)}</h1>
      <p>${escapeHtml(cardCopy.body)}</p>
    </main>
  </body>
</html>
`;

mkdirSync(new URL("./dist/", import.meta.url), { recursive: true });
writeFileSync(new URL("./dist/index.html", import.meta.url), html, "utf8");
console.log("built dist/index.html from the pinned card-layout runtime");
