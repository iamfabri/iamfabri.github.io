// The build writes the year in the footer; this covers a new year without a new publication.
(() => {
  const year = document.querySelector("[data-year]");
  const now = new Intl.DateTimeFormat("en", { year: "numeric", timeZone: "America/Sao_Paulo" }).format(new Date());
  if (now > year.textContent) year.textContent = now;
})();
