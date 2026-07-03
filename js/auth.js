/**
 * auth.js — solo se ejecuta en la página de la congregación (pages/congregacao.html).
 *
 * Lee qué congregación fue elegida por la URL (?c=slug), muestra la puerta
 * de contraseña correspondiente y, si la contraseña ingresada coincide con
 * la registrada en js/data.js, revela la programación de esa congregación.
 */
(function () {
  "use strict";

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("c");
  const cong = (window.CONGREGATIONS || []).find((c) => c.slug === slug);

  const notFoundState = document.getElementById("not-found-state");
  const gateState = document.getElementById("gate-state");
  const scheduleState = document.getElementById("schedule-state");

  // --- Congregación inválida o ausente en la URL --------------------------
  if (!cong) {
    gateState.hidden = true;
    notFoundState.hidden = false;
    document.title = "Parada no encontrada | Esp. — São Paulo";
    return;
  }

  document.title = `Esp. ${cong.name} | Acceso a la programación`;
  document.getElementById("gate-cong-name").textContent = cong.name;
  document.getElementById("schedule-cong-name").textContent = cong.name;

  // --- Ajusta los links "volver" para apuntar a la página de la ciudad
  //     correspondiente (São Paulo o Benjamin Constant) --------------------
  const cityPage = cong.city === "benjamin-constant" ? "benjamin-constant.html" : "sao-paulo.html";
  const cityLabel = cong.city === "benjamin-constant" ? "Benjamin Constant" : "São Paulo";

  const topBackLink = document.getElementById("top-back-link");
  const topBackLinkText = document.getElementById("top-back-link-text");
  if (topBackLink && topBackLinkText) {
    topBackLink.setAttribute("href", cityPage);
    topBackLinkText.textContent = `Todas las congregaciones de ${cityLabel}`;
  }

  const scheduleBackLink = document.getElementById("schedule-back-link");
  if (scheduleBackLink) {
    scheduleBackLink.setAttribute("href", cityPage);
  }
  const codeEl = document.getElementById("schedule-cong-code");
  if (codeEl) {
    if (cong.code) {
      codeEl.textContent = cong.code;
      codeEl.hidden = false;
    } else {
      codeEl.hidden = true;
    }
  }

  const SESSION_KEY = `delegados-sp:unlocked:${cong.slug}`;
  const scheduleContainer = document.getElementById("schedule-content");

  // --- Monta la programación (o el aviso de "pendiente") -------------------
  function renderSchedule() {
    window.renderCongregationDetails(cong, scheduleContainer);
  }

  // --- Alterna entre la puerta de contraseña y la programación ------------------
  function unlock() {
    sessionStorage.setItem(SESSION_KEY, "true");
    gateState.hidden = true;
    scheduleState.classList.add("is-visible");
    renderSchedule();
    scheduleState.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // Si el delegado ya validó la contraseña en esta sesión, no la pide de nuevo
  if (sessionStorage.getItem(SESSION_KEY) === "true") {
    gateState.hidden = true;
    scheduleState.classList.add("is-visible");
    renderSchedule();
  }

  // --- Formulario de contraseña ----------------------------------------------
  const form = document.getElementById("gate-form");
  const input = document.getElementById("gate-password");
  const errorMsg = document.getElementById("gate-error");
  const ticket = document.querySelector(".ticket");
  const toggleBtn = document.getElementById("toggle-password");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const typed = input.value.trim().toLowerCase();
    const expected = (cong.password || "").trim().toLowerCase();

    if (typed && typed === expected) {
      errorMsg.classList.remove("is-visible");
      unlock();
    } else {
      errorMsg.classList.add("is-visible");
      ticket.classList.remove("is-shaking");
      void ticket.offsetWidth;
      ticket.classList.add("is-shaking");
      input.select();
    }
  });

  toggleBtn.addEventListener("click", function () {
    const isPassword = input.type === "password";
    input.type = isPassword ? "text" : "password";
    toggleBtn.textContent = isPassword ? "ocultar" : "ver";
    toggleBtn.setAttribute(
      "aria-label",
      isPassword ? "Ocultar contraseña" : "Mostrar contraseña"
    );
    input.focus();
  });
})();
