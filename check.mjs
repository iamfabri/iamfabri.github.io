// Checks the built site. Usage: node check.mjs [--external]
import { existsSync, readFileSync, realpathSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { renderAll } from "./build.mjs";

const site = new URL("./site/", import.meta.url);
const errors = [];
const external = new Set();
const pages = renderAll();

const idsOf = (html) => [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);

for (const [name, expected] of Object.entries(pages)) {
  const file = new URL(name, site);
  if (!existsSync(file) || readFileSync(file, "utf8").replaceAll("\r\n", "\n") !== expected) {
    errors.push(`${name}: out of date, run node build.mjs`);
  }
  if (!name.endsWith(".html")) continue;

  const ids = idsOf(expected);
  if (new Set(ids).size !== ids.length) errors.push(`${name}: repeated id`);

  for (const [, address] of expected.matchAll(/<(?:a|img|script|link)\b[^>]*?\s(?:href|src)="([^"]+)"/g)) {
    if (address.startsWith("https://") || address.startsWith("mailto:")) continue;
    // An address starting with "/" is relative to the site folder, as on the published domain.
    const target = address.startsWith("/") ? new URL(`.${address}`, site) : new URL(address, file);
    const path = target.pathname.endsWith("/") ? "index.html" : "";
    const targetFile = new URL(path || target.pathname, target);
    if (!existsSync(targetFile) || !statSync(targetFile).isFile()) {
      errors.push(`${name}: broken link ${address}`);
    } else if (realpathSync.native(targetFile) !== fileURLToPath(targetFile)) {
      // Windows ignores upper and lower case in file names. GitHub Pages does not.
      errors.push(`${name}: check upper and lower case in ${address}`);
    } else if (target.hash && !idsOf(readFileSync(targetFile, "utf8")).includes(target.hash.slice(1))) {
      errors.push(`${name}: missing anchor ${address}`);
    }
  }
  for (const [, address] of expected.matchAll(/<a\b[^>]*?\shref="(https:[^"]+)"/g)) external.add(address);
}

// Fonts and images used by the styles.
const styles = new URL("assets/styles.css", site);
for (const [, address] of readFileSync(styles, "utf8").matchAll(/url\("([^"]+)"\)/g)) {
  if (!existsSync(new URL(address, styles))) errors.push(`styles.css: missing file ${address}`);
}

if (process.argv.includes("--external")) {
  await Promise.all(
    [...external].map(async (address) => {
      try {
        const response = await fetch(address, { signal: AbortSignal.timeout(20000) });
        // LinkedIn refuses automated visits, so its answer proves nothing.
        if (address.includes("linkedin.com")) console.log(`check by hand: ${address} (${response.status})`);
        else if (!response.ok) errors.push(`${address}: ${response.status}`);
        else console.log(`${response.status} ${address}`);
      } catch (error) {
        errors.push(`${address}: ${error.message}`);
      }
    }),
  );
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`OK: ${Object.keys(pages).length} files, ${external.size} external links listed`);
}
