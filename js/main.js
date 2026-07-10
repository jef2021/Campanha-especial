/**
 * main.js — se ejecuta en las páginas de cada ciudad (pages/sao-paulo.html
 * y pages/benjamin-constant.html). Construye la lista de "paradas"
 * (congregaciones) a partir de js/data.js, filtrada por la ciudad indicada
 * en el atributo data-city del <ul id="line-list">.
 */
(function () {
  "use strict";

  const list = document.getElementById("line-list");

  if (!list || !window.CONGREGATIONS) return;

  const cityFilter = list.dataset.city || null;
  const congregations = (cityFilter
    ? window.CONGREGATIONS.filter((c) => c.city === cityFilter)
    : window.CONGREGATIONS
  ).slice().sort((a, b) => a.name.localeCompare(b.name, "es"));

  const chevronSVG = `
    <svg class="stop__chevron" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2.4"
        stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

  const SKYLINE_COLORS = [
    "--skyline-1",
    "--skyline-2",
    "--skyline-3",
    "--skyline-4",
    "--skyline-5",
    "--skyline-6",
  ];

  congregations.forEach((cong, index) => {
    const li = document.createElement("li");
    li.className = "stop";
    const colorVar = SKYLINE_COLORS[index % SKYLINE_COLORS.length];
    li.style.setProperty("--dot-color", `var(${colorVar})`);

    const hasData = !!(cong.meetingHall || cong.fieldService);
    const pendingBadge = hasData
      ? ""
      : `<span class="stop__pending">Pendiente</span>`;

    li.innerHTML = `
      <a class="stop__link" href="congregacao.html?c=${encodeURIComponent(cong.slug)}">
        <span class="stop__text">
          <span class="stop__tag">Esp.</span>
          <span class="stop__name">${cong.name}</span>
          ${pendingBadge}
        </span>
        ${chevronSVG}
      </a>
      <span class="stop__dot" aria-hidden="true"></span>
    `;

    list.appendChild(li);
  });

  const logoImg = document.getElementById("logo-img");
  const logoFallback = document.getElementById("logo-fallback");

  if (logoImg && logoFallback) {
    logoImg.addEventListener("error", () => {
      logoImg.style.display = "none";
      logoFallback.style.display = "inline-flex";
    });
  }
})();
