// Turns the content into HTML. Both languages share this one structure.
import * as content from "./content.mjs";

const { ui, siteUrl } = content;
const paths = { en: "", pt: "pt-br/" };
const htmlLang = { en: "en", pt: "pt-BR" };

// The year changes on Fabri's clock, not on the clock of the computer that builds the site.
const currentYear = new Intl.DateTimeFormat("en", { year: "numeric", timeZone: "America/Sao_Paulo" }).format(new Date());

// Original drawing and the reference for assets/lantern.svg and assets/favicon.svg.
const lantern = `<svg viewBox="2 0 112 64" aria-hidden="true">
            <path class="metal" d="M18 22H9l-5 5v10l5 5h9M18 20h56v24H18zM74 20l16-10h15v44H90L74 44zM90 10v44"/>
            <path class="detail" d="M33 38l8-12M45 38l8-12M56 15h13"/>
            <path class="lens" d="M105 13q12 19 0 38z"/>
          </svg>`;

// Cloudflare Web Analytics: counts visits without cookies.
const visitCounter = `<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "0e0088aa34c24d6bae50ff8787f3a145"}'></script>`;

export function escapeHtml(value) {
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
  return String(value).replace(/[&<>"]/g, (char) => entities[char]);
}

// Reads one language and stops the build when a translation or address is missing.
function translate(value, lang) {
  const text = typeof value === "string" ? value : value?.[lang];
  if (!text) throw new Error(`Missing "${lang}" text in ${JSON.stringify(value)}`);
  return escapeHtml(text);
}

// An address may be one for both languages or one for each.
function link(item, lang) {
  const url = typeof item.url === "string" ? item.url : item.url?.[lang];
  if (!url?.startsWith("https://")) {
    throw new Error(`"${JSON.stringify(item.title)}" needs a full https:// address`);
  }
  return escapeHtml(url);
}

// Contact and privacy, at the foot of every page. "up" leads from the page to the home of its language.
function footerLinks(lang, up = "") {
  const pageLink = (slug, page) => `<a href="${up}${slug}/">${translate(page.title, lang)}</a>`;
  const profiles = content.profiles
    .map((item) => `<a href="${link(item)}" target="_blank" rel="noopener">${translate(item.title, lang)}</a>`)
    .join("\n        ");
  return `<nav class="footer-links" aria-label="${translate(ui.footerLinks, lang)}">
        ${profiles}
        ${pageLink("contact", content.contactPage)}
        ${pageLink("privacy", content.privacyPage)}
      </nav>`;
}

function card(item, lang, heading, root) {
  const tag = item.tag ? `\n            <p class="tag">${translate(item.tag, lang)}</p>` : "";
  // Decorative: the title right below already names the game.
  const shot = item.image
    ? `\n            <img class="shot" src="${root}${escapeHtml(item.image)}" alt="" width="640" height="320" loading="lazy">`
    : "";
  return `          <li class="card">${shot}
            <${heading}><a href="${link(item, lang)}" target="_blank" rel="noopener">${translate(item.title, lang)}</a></${heading}>
            <p>${translate(item.text, lang)}</p>${tag}
          </li>`;
}

function cardList(items, lang, heading, className = "", root = "") {
  return `<ul class="cards ${className}">
${items.map((item) => card(item, lang, heading, root)).join("\n")}
        </ul>`;
}

// Shown by assets/theme.js, so it starts hidden.
function themeButton(t) {
  return `<button type="button" class="theme-toggle" aria-pressed="false" aria-label="${t("lightTheme")}" title="${t("lightTheme")}" hidden>
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"></circle><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"></path></svg>
      </button>`;
}

// The same two square controls on every page: the other language, then the theme.
function controls(t, lang, href, attribute = "") {
  const other = lang === "en" ? "pt" : "en";
  return `<div class="controls">
        <a class="control" href="${href(other)}" lang="${htmlLang[other]}" hreflang="${htmlLang[other]}"${attribute}>${other === "pt" ? "PT-BR" : "EN"}</a>
        ${themeButton(t)}
      </div>`;
}

export function renderPage(lang) {
  const t = (key) => translate(ui[key], lang);
  const root = lang === "en" ? "" : "../";
  const sections = ["home", "games", "projects", "channels", "about"];
  const featured = content.featuredGame;

  const menu = [
    ...sections.map((id) => `<li><a href="#${id}">${t(id)}</a></li>`),
    // A line sets the other sites apart from the sections of this page.
    `<li class="menu-split" aria-hidden="true"></li>`,
    ...content.externalMenu.map(
      (item) => `<li><a href="${link(item, lang)}" target="_blank" rel="noopener">${translate(item.title, lang)}<span aria-hidden="true"> ↗</span></a></li>`,
    ),
    `<li><a href="${siteUrl}/blog/${lang === "pt" ? "pt-br/" : ""}" target="_blank" rel="noopener">Blog<span aria-hidden="true"> ↗</span></a></li>`,
    `<li><a href="${siteUrl}/latitudes/" target="_blank" rel="noopener">${t("poetry")}<span aria-hidden="true"> ↗</span></a></li>`,
  ].join("\n          ");

  const languageHref = (target) => `${root}${paths[target]}` || "./";

  const profileLinks = content.profiles
    .map((item) => `<li><a href="${link(item)}" target="_blank" rel="noopener">${translate(item.title, lang)}</a></li>`)
    .join("\n          ");

  // Shown only where the menu is folded behind its button (see .quick-links in styles.css).
  const quickLinks = content.externalMenu
    .map((item) => `<li><a href="${link(item, lang)}" target="_blank" rel="noopener">${translate(item.title, lang)}</a></li>`)
    .concat(`<li><a href="${siteUrl}/blog/${lang === "pt" ? "pt-br/" : ""}" target="_blank" rel="noopener">Blog</a></li>`)
    .concat(`<li><a href="${siteUrl}/latitudes/" target="_blank" rel="noopener">${t("poetry")}</a></li>`)
    .join("\n        ");

  return `<!DOCTYPE html>
<html lang="${htmlLang[lang]}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${t("tabTitle")}</title>
  <meta name="description" content="${t("description")}">
  <meta name="theme-color" content="#07070a">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${t("tabTitle")}">
  <meta property="og:description" content="${t("shareText")}">
  <meta property="og:image" content="${siteUrl}/assets/share.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta property="og:url" content="${siteUrl}/${paths[lang]}">
  <meta name="google-adsense-account" content="ca-pub-5964774726830678">
  <link rel="canonical" href="${siteUrl}/${paths[lang]}">
  <link rel="alternate" hreflang="en" href="${siteUrl}/">
  <link rel="alternate" hreflang="pt-BR" href="${siteUrl}/pt-br/">
  <link rel="alternate" hreflang="x-default" href="${siteUrl}/">
  <link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${root}assets/styles.css">
  <script src="${root}assets/theme.js"></script>
  <script src="${root}assets/hub.js" defer></script>
  <script src="${root}assets/year.js" defer></script>
</head>
<body>
  <a class="skip" href="#content">${t("skip")}</a>
  <canvas id="matrix" aria-hidden="true"></canvas>

  <header class="site-header">
    <div class="wrap">
      <a class="brand" href="#home"><img src="${root}assets/lantern.svg" alt="" width="42" height="26">FABRI <span aria-hidden="true">//_</span></a>
      <button type="button" class="menu-button" aria-expanded="false" aria-controls="menu">${t("menuButton")}</button>
      <nav id="menu" class="menu" aria-label="${t("menu")}">
        <ul>
          ${menu}
        </ul>
      </nav>
      ${controls(t, lang, languageHref, " data-language")}
    </div>
  </header>

  <main id="content" tabindex="-1">
    <section id="home" class="hero wrap">
      <img class="portrait" src="${root}assets/fabri.webp" alt="${lang === "pt" ? "Fabri na neve, no Chile" : "Fabri in the snow, in Chile"}" width="500" height="500">
      <div class="title">
        <button type="button" class="lantern" aria-pressed="false" aria-label="${t("lantern")}" title="${t("lantern")}" disabled>
          ${lantern}
        </button>
        <h1>FABRI <span aria-hidden="true">//_</span></h1>
      </div>
      <p>${t("tagline")}</p>
      <div class="actions">
        <a class="button primary" href="#games">${t("seeGames")}</a>
        <a class="button" href="#channels">${t("seeChannels")}</a>
      </div>
      <ul class="quick-links">
        ${quickLinks}
      </ul>
    </section>

    <section id="games" class="wrap" aria-labelledby="games-title">
      <h2 id="games-title">${t("games")}</h2>
      <article class="featured">
        <img src="${root}${escapeHtml(featured.image)}" alt="${translate(featured.imageAlt, lang)}" width="824" height="800">
        <div class="featured-text">
          <p class="tag">${translate(featured.tag, lang)}</p>
          <h3>${translate(featured.title, lang)}</h3>
          <p class="subtitle" lang="en">${translate(featured.subtitle, lang)}</p>
          <p>${translate(featured.text, lang)}</p>
          <div class="actions">
            <a class="button" href="${link(featured)}" target="_blank" rel="noopener">${t("visitGame")}</a>
          </div>
        </div>
      </article>
        ${cardList(content.games, lang, "h3", "two-columns", root)}
    </section>

    <section id="projects" class="wrap" aria-labelledby="projects-title">
      <h2 id="projects-title">${t("projects")}</h2>
      <div class="project-groups">
        <div>
          <h3>${t("software")}</h3>
        ${cardList(content.projects, lang, "h4", "two-columns", root)}
        </div>
        <div>
          <h3>${t("collaborations")}</h3>
        ${cardList(content.collaborations, lang, "h4", "", root)}
        </div>
      </div>
    </section>

    <section id="channels" class="wrap" aria-labelledby="channels-title">
      <h2 id="channels-title">${t("channels")}</h2>
        ${cardList(content.channels, lang, "h3", "compact")}
    </section>

    <section id="about" class="wrap" aria-labelledby="about-title">
      <h2 id="about-title">${t("about")}</h2>
      <div class="about">
${ui.aboutText[lang].map((text) => `        <p>${escapeHtml(text)}</p>`).join("\n")}
        <p><a href="about/">${t("moreAbout")} →</a></p>
        <ul class="profiles">
          ${profileLinks}
        </ul>
      </div>
    </section>
  </main>

  <footer>
    <div class="wrap footer-row">
      <div>
        <p class="signature" lang="en">${t("signature")}</p>
        <p>© 2025-<span data-year>${currentYear}</span> Fabrício Figueiredo. ${t("rights")}.</p>
      </div>
      <div class="footer-side">
        ${footerLinks(lang)}
        <button type="button" class="animation-toggle" data-pause="${t("pause")}" data-play="${t("play")}" hidden>${t("pause")}</button>
      </div>
    </div>
  </footer>
  ${visitCounter}
</body>
</html>
`;
}

// The About page: its own short header, then the story, the languages and the countries.
export function renderAbout(lang) {
  const t = (key) => translate(ui[key], lang);
  const { about } = content;
  const root = lang === "en" ? "../" : "../../";
  const other = lang === "en" ? "pt" : "en";
  const list = (items) => items.map((item) => `<li>${translate(item, lang)}</li>`).join("\n          ");
  const places = about.countries
    .map((place) => `<li><img src="${root}assets/flags/${place.flag}.svg" alt="" width="24" height="16"> ${translate(place, lang)}</li>`)
    .concat(`<li class="counting">${t("counting")}…</li>`)
    .join("\n          ");
  // A step with an address links the game it names.
  const linkFarol = (text, url) =>
    url ? text.replace("Farol VII", `<a href="${escapeHtml(url)}" target="_blank" rel="noopener">Farol VII</a>`) : text;
  const steps = about.path
    .map((step) => `<li><span class="when">${translate(step.when, lang)}</span> <span>${linkFarol(translate(step, lang), step.url)}</span></li>`)
    .join("\n          ");
  const profileLinks = content.profiles
    .map((item) => `<li><a class="button" href="${link(item)}" target="_blank" rel="noopener">${translate(item.title, lang)}</a></li>`)
    .join("\n          ");
  const languageHref = (target) => `${root}${paths[target]}about/`;

  return `<!DOCTYPE html>
<html lang="${htmlLang[lang]}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Fabri | ${t("about")}</title>
  <meta name="description" content="${translate(about.intro, lang)}">
  <meta name="theme-color" content="#07070a">
  <link rel="canonical" href="${siteUrl}/${paths[lang]}about/">
  <link rel="alternate" hreflang="${htmlLang[lang]}" href="${siteUrl}/${paths[lang]}about/">
  <link rel="alternate" hreflang="${htmlLang[other]}" href="${siteUrl}/${paths[other]}about/">
  <link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${root}assets/styles.css">
  <script src="${root}assets/theme.js"></script>
  <script src="${root}assets/year.js" defer></script>
</head>
<body>
  <header class="site-header">
    <div class="wrap">
      <a class="brand" href="../"><img src="${root}assets/lantern.svg" alt="" width="42" height="26">FABRI <span aria-hidden="true">//_</span></a>
      <a class="back" href="../">${t("backHome")}</a>
      ${controls(t, lang, languageHref)}
    </div>
  </header>

  <main class="wrap about-page">
    <div class="intro">
      <img class="portrait" src="${root}assets/fabri.webp" alt="${lang === "pt" ? "Fabri na neve, no Chile" : "Fabri in the snow, in Chile"}" width="500" height="500">
      <div>
        <h1>${t("about")}</h1>
        <p>${translate(about.intro, lang)}</p>
      </div>
    </div>

    <section aria-labelledby="path-title">
      <h2 id="path-title">${t("trajectory")}</h2>
      <ol class="timeline">
          ${steps}
      </ol>
    </section>

    <section aria-labelledby="speaks-title">
      <h2 id="speaks-title">${t("speaks")}</h2>
      <ul class="chips">
          ${list(about.languages)}
      </ul>
    </section>

    <section aria-labelledby="places-title">
      <h2 id="places-title">${t("places")}</h2>
      <ul class="chips flags">
          ${places}
      </ul>
      <ul class="contact">
          ${profileLinks}
      </ul>
    </section>
  </main>

  <footer>
    <div class="wrap footer-row">
      <p>© 2025-<span data-year>${currentYear}</span> Fabrício Figueiredo. ${t("rights")}.</p>
      ${footerLinks(lang, "../")}
    </div>
  </footer>
  ${visitCounter}
</body>
</html>
`;
}

// Contact and privacy share the short header of the About page.
function renderInfo(lang, slug, page, description, body) {
  const t = (key) => translate(ui[key], lang);
  const root = lang === "en" ? "../" : "../../";
  const other = lang === "en" ? "pt" : "en";
  const languageHref = (target) => `${root}${paths[target]}${slug}/`;

  return `<!DOCTYPE html>
<html lang="${htmlLang[lang]}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Fabri | ${translate(page.title, lang)}</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#07070a">
  <link rel="canonical" href="${siteUrl}/${paths[lang]}${slug}/">
  <link rel="alternate" hreflang="${htmlLang[lang]}" href="${siteUrl}/${paths[lang]}${slug}/">
  <link rel="alternate" hreflang="${htmlLang[other]}" href="${siteUrl}/${paths[other]}${slug}/">
  <link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${root}assets/styles.css">
  <script src="${root}assets/theme.js"></script>
  <script src="${root}assets/year.js" defer></script>
</head>
<body>
  <header class="site-header">
    <div class="wrap">
      <a class="brand" href="../"><img src="${root}assets/lantern.svg" alt="" width="42" height="26">FABRI <span aria-hidden="true">//_</span></a>
      <a class="back" href="../">${t("backHome")}</a>
      ${controls(t, lang, languageHref)}
    </div>
  </header>

  <main class="wrap about-page info-page">
    <section>
      <h1>${translate(page.title, lang)}</h1>
${body}
    </section>
  </main>

  <footer>
    <div class="wrap footer-row">
      <p>© 2025-<span data-year>${currentYear}</span> Fabrício Figueiredo. ${t("rights")}.</p>
      ${footerLinks(lang, "../")}
    </div>
  </footer>
  ${visitCounter}
</body>
</html>
`;
}

export function renderContact(lang) {
  const page = content.contactPage;
  const email = escapeHtml(content.contactEmail);
  const description = `${translate(page.heading, lang)} ${translate(page.detail, lang)}`;
  return renderInfo(lang, "contact", page, description, `      <p>${translate(page.intro, lang)}</p>
      <h2>${translate(page.heading, lang)}</h2>
      <p>${translate(page.detail, lang)}</p>
      <p>${translate(page.more, lang)}</p>
      <p class="mail"><a href="mailto:${email}">${email}</a>
        <button type="button" class="copy-mail" data-mail="${email}" data-done="${translate(page.copied, lang)}" aria-live="polite" hidden>${translate(page.copy, lang)}</button></p>
      <script src="${lang === "en" ? "../" : "../../"}assets/copy.js" defer></script>`);
}

export function renderPrivacy(lang) {
  const page = content.privacyPage;
  const statement = `\n      <p><a href="${link(page.github, lang)}" target="_blank" rel="noopener">${translate(page.github.title, lang)}</a></p>`;
  const sections = page.sections.map((section) => {
    const body = section.items
      ? `      <ul>\n${section.items.map((item) => `        <li>${translate(item, lang)}</li>`).join("\n")}\n      </ul>`
      : `      <p>${translate(section.text, lang)}</p>`;
    return `      <h2>${translate(section.heading, lang)}</h2>\n${body}${section.github ? statement : ""}`;
  });
  const date = `      <p>${translate(page.updated, lang)}: <time datetime="${page.date.iso}">${translate(page.date, lang)}</time>.</p>`;
  const description = page.sections[1].items.slice(0, 2).map((item) => translate(item, lang)).join(" ");
  return renderInfo(lang, "privacy", page, description, [date, ...sections].join("\n"));
}

// The same message once per language. The script shows only the visitor's; without it, both appear.
function notFoundText(lang) {
  const t = {
    en: {
      message: "There is nothing here. The lantern found only an empty room.",
      walk: "Walk left and right", depth: "Go farther and come closer", jump: "Jump", light: "Lantern on and off",
      or: "or", space: "Space",
      door: "Light the lantern, then walk into the doorway to go back.", home: "/", back: "Back to home", privacy: "Privacy",
    },
    pt: {
      message: "Não há nada aqui. A lanterna só achou uma sala vazia.",
      walk: "Andar para os lados", depth: "Ir para o fundo e voltar", jump: "Pular", light: "Acender e apagar a lanterna",
      or: "ou", space: "Espaço",
      door: "Acenda a lanterna e entre pela porta para voltar.", home: "/pt-br/", back: "Voltar ao início", privacy: "Privacidade",
    },
  }[lang];
  const keys = (...names) => names.map((name) => `<kbd>${name}</kbd>`).join(" ");
  return `    <div class="copy" lang="${htmlLang[lang]}">
      <p>${t.message}</p>
      <p class="door-help">${t.door}</p>
      <dl class="keys">
        <div><dt>${keys("A", "D")} ${t.or} ${keys("←", "→")}</dt><dd>${t.walk}</dd></div>
        <div><dt>${keys("W", "S")} ${t.or} ${keys("↑", "↓")}</dt><dd>${t.depth}</dd></div>
        <div><dt>${keys(t.space)}</dt><dd>${t.jump}</dd></div>
        <div><dt>${keys("F")}</dt><dd>${t.light}</dd></div>
      </dl>
      <div class="actions"><a class="button primary" href="${t.home}">${t.back}</a></div>
      <p class="privacy-link"><a href="${t.home}privacy/">${t.privacy}</a></p>
    </div>`;
}

// Behind the secret door on the 404 page.
export function renderHolyGhost() {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#07070a">
  <meta name="robots" content="noindex">
  <title>The Holy Ghost is Real</title>
  <meta name="description" content="“Lâmpada para os meus pés é tua palavra e luz, para o meu caminho.” Salmo 119:105">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${siteUrl}/holy-ghost/">
  <meta property="og:title" content="The Holy Ghost is Real">
  <meta property="og:description" content="“Lâmpada para os meus pés é tua palavra e luz, para o meu caminho.” Salmo 119:105">
  <meta property="og:image" content="${siteUrl}/assets/share-holy-ghost.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="../assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="../assets/styles.css">
  <script src="../assets/verse.js" defer></script>
</head>
<body>
  <div class="beam" aria-hidden="true"></div>
  <main class="wrap message">
    <button type="button" class="verse-lamp" aria-pressed="false" aria-label="Lanterna"><img src="../assets/lantern.svg" alt="" width="84" height="52"></button>
    <h1 lang="en">The Holy Ghost is Real</h1>
    <div class="verses">
    <blockquote>
      <p>“Lâmpada para os meus pés é tua palavra e luz, para o meu caminho.”</p>
      <cite>Salmo 119:105, Almeida Revista e Corrigida</cite>
    </blockquote>
    <blockquote lang="en">
      <p>“Thy word is a lamp unto my feet, and a light unto my path.”</p>
      <cite>Psalm 119:105, King James Version</cite>
    </blockquote>
    </div>
    <div class="actions"><a class="button" href="../pt-br/">Voltar ao início</a></div>
    <p class="privacy-link"><a href="../pt-br/privacy/">Privacidade</a></p>
  </main>
  ${visitCounter}
</body>
</html>
`;
}

// GitHub Pages shows 404.html for any unknown address, at any depth, so every path starts at the root.
export function renderNotFound() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <meta name="theme-color" content="#07070a">
  <title>Fabri | Page not found</title>
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/styles.css?v=17">
  <script src="/assets/lira.js?v=16" defer></script>
</head>
<body>
  <main class="hero wrap not-found">
    <canvas class="stage" aria-hidden="true"></canvas>
    <div class="pad">
      <button type="button" class="jump-button" aria-label="Jump · Pular"><svg viewBox="14 12 28 29" width="30" height="31" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M18 26L28 16L38 26M18 37L28 27L38 37"/></svg></button>
      <button type="button" data-key="arrowleft" aria-label="Left · Esquerda">←</button>
      <button type="button" data-key="arrowup" aria-label="Farther · Para o fundo">↑</button>
      <button type="button" data-key="arrowdown" aria-label="Closer · Voltar">↓</button>
      <button type="button" data-key="arrowright" aria-label="Right · Direita">→</button>
      <button type="button" class="lamp-button" aria-pressed="false" aria-label="Lantern · Lanterna"><img src="/assets/lantern.svg" alt="" width="34" height="21"></button>
    </div>
    <h1>404</h1>
${["en", "pt"].map(notFoundText).join("\n")}
    <button type="button" class="language-switch" hidden></button>
  </main>
  ${visitCounter}
</body>
</html>
`;
}

// Keeps the addresses of the original site working.
export function renderRedirect(lang) {
  const target = `${paths[lang] || "./"}#channels`;
  return `<!DOCTYPE html>
<html lang="${htmlLang[lang]}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Fabri | ${translate(ui.channels, lang)}</title>
  <meta http-equiv="refresh" content="0; url=${target}">
  <link rel="canonical" href="${siteUrl}/${paths[lang]}">
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
</head>
<body>
  <p><a href="${target}">${translate(ui.moved, lang)}</a></p>
</body>
</html>
`;
}

// Short addresses that are easy to type on a phone, such as /ccof/ for the Claudia Cordeiro site.
export function renderShortcut(target, name) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${name}</title>
  <meta name="robots" content="noindex">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Claudia Cordeiro Oficial — YouTube">
  <meta property="og:description" content="Minha vida como ela é de verdade: sem filtros e com muito amor!">
  <meta property="og:image" content="${target}assets/avatar.jpg">
  <meta http-equiv="refresh" content="2; url=${target}">
  <link rel="canonical" href="${target}">
  <link rel="icon" href="../assets/favicon.svg" type="image/svg+xml">
  <style>
    body { margin: 0; min-height: 100vh; display: grid; place-content: center; justify-items: center; gap: 1.25rem; padding: 1rem; background: #07070a; color: #f2f2f2; font: 1.1rem/1.5 system-ui, sans-serif; text-align: center; }
    img { width: 96px; height: auto; animation: swing 1s ease-in-out infinite alternate; }
    p { margin: 0; }
    a { color: #00e5ff; }
    .bar { width: 220px; height: 4px; border-radius: 4px; background: #1d2b22; overflow: hidden; }
    .bar span { display: block; height: 100%; background: #00ff41; transform-origin: left; animation: fill 2s linear forwards; }
    @keyframes swing { from { transform: rotate(-12deg); } to { transform: rotate(12deg); } }
    @keyframes fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }
    @media (prefers-reduced-motion: reduce) { img, .bar span { animation: none; } }
  </style>
</head>
<body>
  <img src="../assets/lantern.svg" alt="" width="96" height="60">
  <p>Abrindo o site de ${name}…</p>
  <div class="bar" aria-hidden="true"><span></span></div>
  <p><a href="${target}">Abrir agora</a></p>
</body>
</html>
`;
}

export function renderSitemap() {
  // The hub pages plus the sites that live under the same domain, so search engines find them.
  const all = [...Object.values(paths), "about/", "pt-br/about/", "contact/", "pt-br/contact/", "privacy/", "pt-br/privacy/", "blog/","blog/pt-br/", "latitudes/", "english/", "portugues/", "farol7/", "portfolio/", "portfolio/pt-br/",
    "monitor-test/", "monitor-test/pt-br/", "calculadora-de-churrasco/", "calculadora-de-churrasco/en/", "calculadora-de-churrasco/es/",
    "vault-riddle/", "vault-riddle/pt/", "vault-riddle/en/", "exchange-program-game/", "escolha-e-crie/", "et-varginha-game-2d/", "claudia-cordeiro/"];
  const urls = all.map((path) => `  <url><loc>${siteUrl}/${path}</loc></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;
}
