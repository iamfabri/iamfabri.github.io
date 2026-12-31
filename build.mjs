// Writes the pages in site/ from src/content.mjs. Usage: node build.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { siteUrl } from "./src/content.mjs";
import { renderAbout, renderContact, renderPrivacy, renderNotFound, renderPage, renderHolyGhost, renderRedirect, renderShortcut, renderSitemap } from "./src/template.mjs";

export function renderAll() {
  return {
    "index.html": renderPage("en"),
    "pt-br/index.html": renderPage("pt"),
    "about/index.html": renderAbout("en"),
    "pt-br/about/index.html": renderAbout("pt"),
    "contact/index.html": renderContact("en"),
    "pt-br/contact/index.html": renderContact("pt"),
    "privacy/index.html": renderPrivacy("en"),
    "pt-br/privacy/index.html": renderPrivacy("pt"),
    "404.html": renderNotFound(),
    "holy-ghost/index.html": renderHolyGhost(),
    "links-un-gb.html": renderRedirect("en"),
    "links-pt-br.html": renderRedirect("pt"),
    "ccof/index.html": renderShortcut(`${siteUrl}/claudia-cordeiro/`, "Claudia Cordeiro"),
    "sitemap.xml": renderSitemap(),
    "ads.txt": "google.com, pub-5964774726830678, DIRECT, f08c47fec0942fa0\n",
    "robots.txt": `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\nSitemap: ${siteUrl}/english/sitemap.xml\nSitemap: ${siteUrl}/portugues/sitemap.xml\nSitemap: ${siteUrl}/blog/sitemap.xml\nSitemap: ${siteUrl}/monitor-test/sitemap.xml\nSitemap: ${siteUrl}/portfolio/sitemap.xml\n`,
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
