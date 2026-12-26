// Writes the pages in site/ from src/content.mjs. Usage: node build.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { siteUrl } from "./src/content.mjs";
import { renderAbout, renderNotFound, renderPage, renderHolyGhost, renderRedirect, renderShortcut, renderSitemap } from "./src/template.mjs";

export function renderAll() {
  return {
    "index.html": renderPage("en"),
    "pt-br/index.html": renderPage("pt"),
    "about/index.html": renderAbout("en"),
    "pt-br/about/index.html": renderAbout("pt"),
    "404.html": renderNotFound(),
    "holy-ghost/index.html": renderHolyGhost(),
    "links-un-gb.html": renderRedirect("en"),
    "links-pt-br.html": renderRedirect("pt"),
    "ccof/index.html": renderShortcut(`${siteUrl}/claudia-cordeiro/`, "Claudia Cordeiro"),
    "sitemap.xml": renderSitemap(),
    "robots.txt": `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\nSitemap: ${siteUrl}/english/sitemap.xml\n`,
  };
}

const thisFile = fileURLToPath(import.meta.url);

if (process.argv[1] === thisFile) {
  // Render everything first, so a mistake in the content never leaves half a site.
  const pages = renderAll();
  for (const [name, text] of Object.entries(pages)) {
    const file = fileURLToPath(new URL(`./site/${name}`, import.meta.url));
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, text);
    console.log(`site/${name}`);
  }
}
