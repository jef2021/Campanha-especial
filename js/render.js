/**
 * render.js
 * Constrói o HTML da programação de uma congregação a partir dos dados
 * de js/data.js. Usado por pages/congregacao.html depois que a senha é
 * validada (chamado por js/auth.js).
 */
(function () {
  "use strict";

  function escapeHTML(str) {
    if (str === undefined || str === null) return "";
    const div = document.createElement("div");
    div.textContent = String(str);
    return div.innerHTML;
  }

  function mapsLink(address) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  }

  function iconPin() {
    return `<svg class="info-card__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" stroke="currentColor" stroke-width="1.8"/>
      <circle cx="12" cy="9.5" r="2.4" stroke="currentColor" stroke-width="1.8"/>
    </svg>`;
  }

  function iconCalendar() {
    return `<svg class="info-card__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.2" stroke="currentColor" stroke-width="1.8"/>
      <path d="M3.5 9.5h17M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`;
  }

  function iconHandshake() {
    return `<svg class="info-card__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 11.5l3.6-3.4a2 2 0 0 1 2.7 0l1.7 1.6M21 11.5l-3.6-3.4a2 2 0 0 0-2.7 0L9 13.7a1.6 1.6 0 0 0 2.3 2.2l1.9-1.9 4.6 4.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M3 11.5V18M21 11.5V18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`;
  }

  function iconCompass() {
    return `<svg class="info-card__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.8"/>
      <path d="M14.8 9.2 13 13l-3.8 1.8L11 11l3.8-1.8Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
    </svg>`;
  }

  function iconPhone() {
    return `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" width="16" height="16">
      <path d="M6.5 3.5h3l1.4 4-2 1.6a11.5 11.5 0 0 0 5 5l1.6-2 4 1.4v3a1.5 1.5 0 0 1-1.6 1.5C10.6 17.9 6.1 13.4 5 6.1A1.5 1.5 0 0 1 6.5 3.5Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
    </svg>`;
  }

  function iconWhatsapp() {
    return `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" width="16" height="16">
      <path d="M5 19l1.2-3.6A7.5 7.5 0 1 1 9.4 18L5 19Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="M8.7 9.6c.2 2.6 2.3 4.7 4.9 4.9.7 0 .9-.5.7-1l-.4-.9c-.1-.3-.5-.5-.8-.4l-.9.3a4 4 0 0 1-1.9-1.9l.3-.9c.1-.3-.1-.7-.4-.8l-.9-.4c-.5-.2-1 0-1 .7Z" fill="currentColor"/>
    </svg>`;
  }

  /** Card genérico de informação */
  function infoCard({ icon, title, lines, footnote }) {
    return `
      <div class="info-card">
        ${icon}
        <div class="info-card__body">
          <p class="info-card__title">${escapeHTML(title)}</p>
          ${lines.map((l) => `<p class="info-card__line">${l}</p>`).join("")}
          ${footnote ? `<p class="info-card__footnote">${escapeHTML(footnote)}</p>` : ""}
        </div>
      </div>`;
  }

  function renderMeetingHall(cong) {
    if (!cong.meetingHall) return "";
    const addr = cong.meetingHall.address;
    return infoCard({
      icon: iconPin(),
      title: "Salón del Reino",
      lines: [
        `${escapeHTML(addr)} — <a href="${mapsLink(addr)}" target="_blank" rel="noopener">ver en el mapa ↗</a>`,
      ],
    });
  }

  function renderCongregationMeetings(cong) {
    if (!cong.congregationMeetings || cong.congregationMeetings.length === 0) return "";
    const lines = cong.congregationMeetings.map((m) => {
      const label = m.label ? `${escapeHTML(m.label)} — ` : "";
      let line = `${label}<strong>${escapeHTML(m.day)}</strong>, ${escapeHTML(m.time)}`;
      if (m.note) line += `<br><span class="info-card__footnote-inline">${escapeHTML(m.note)}</span>`;
      return line;
    });
    return infoCard({
      icon: iconCalendar(),
      title: "Reuniones congregacionales",
      lines,
    });
  }

  function renderEventCard(event, title) {
    if (!event) return "";
    const lines = [];
    if (event.schedule) lines.push(`<strong>${escapeHTML(event.schedule)}</strong>`);
    if (event.address) {
      lines.push(
        `${escapeHTML(event.address)}${
          event.address !== "Pendiente"
            ? ` — <a href="${mapsLink(event.address)}" target="_blank" rel="noopener">ver en el mapa ↗</a>`
            : ""
        }`
      );
    }
    return infoCard({
      icon: iconHandshake(),
      title,
      lines,
      footnote: event.note,
    });
  }

  /** Card especial para o Evento de Hospitalidad com todos os detalhes */
  function renderHospitalityEvent(event, title) {
    if (!event) return "";
    const lines = [];

    if (event.venueName) {
      lines.push(`<strong>${escapeHTML(event.venueName)}</strong>`);
    }
    if (event.schedule) {
      lines.push(`<strong>${escapeHTML(event.schedule)}</strong>`);
    }
    if (event.address) {
      lines.push(
        `📍 ${escapeHTML(event.address)} — <a href="${mapsLink(event.address)}" target="_blank" rel="noopener">ver en el mapa ↗</a>`
      );
    }
    if (event.parking) {
      lines.push(
        `🅿️ <strong>Estacionamiento gratuito:</strong> ${escapeHTML(event.parking)} — <a href="${mapsLink(event.parking)}" target="_blank" rel="noopener">ver en el mapa ↗</a>`
      );
    }
    if (event.metro) {
      lines.push(`🚇 <strong>Metro más cercano:</strong> ${escapeHTML(event.metro)}`);
    }

    return infoCard({
      icon: iconHandshake(),
      title: title || "Evento de hospitalidad",
      lines,
      footnote: event.note,
    });
  }

  function renderMeetingPoints(cong) {
    if (!cong.fieldService || !cong.fieldService.meetingPoints || cong.fieldService.meetingPoints.length === 0) return "";
    const points = cong.fieldService.meetingPoints;
    const lines = points.map(
      (p) =>
        `${points.length > 1 ? `<strong>${escapeHTML(p.label)}:</strong> ` : ""}${escapeHTML(p.address)} — <a href="${mapsLink(p.address)}" target="_blank" rel="noopener">ver en el mapa ↗</a>`
    );
    return infoCard({
      icon: iconCompass(),
      title: points.length > 1 ? "Puntos de salida para la predicación" : "Punto de salida para la predicación",
      lines,
    });
  }

  function renderScheduleTable(cong) {
    const fs = cong.fieldService;
    if (!fs || !fs.schedule || fs.schedule.length === 0) return "";
    const days = window.WEEK_DAYS;

    const headerCells = days.map((d) => `<th>${d.label}</th>`).join("");
    const rows = fs.schedule
      .map((row) => {
        const cells = days
          .map((d) => `<td>${escapeHTML(row.days[d.key] || "—")}</td>`)
          .join("");
        const noteHTML = row.note
          ? `<span class="field-table__period-note">${escapeHTML(row.note)}</span>`
          : "";
        return `
          <tr>
            <th scope="row">
              <span class="field-table__period-name">${escapeHTML(row.period)}</span>
              <span class="field-table__period-time">${escapeHTML(row.time)}</span>
              ${noteHTML}
            </th>
            ${cells}
          </tr>`;
      })
      .join("");

    const notesHTML =
      fs.notes && fs.notes.length
        ? `<ul class="notes-list">${fs.notes.map((n) => `<li>${escapeHTML(n)}</li>`).join("")}</ul>`
        : "";

    const infoPdfLink = cong.infoCardPdf ? `
      <a class="info-pdf-link" href="${escapeHTML(cong.infoCardPdf)}" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" width="18" height="18">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M14 2v6h6M9 13h6M9 17h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
        </svg>
        Información útil de la zona donde servirá
      </a>` : "";

    const extraLinksHTML = renderExtraLinks(cong);

    const missionText = `
      <div class="mission-text">
        <p>Queremos informar a los invitados que el objetivo de su visita será colaborar con nosotros en la labor de iniciar y dirigir cursos bíblicos. Nuestro deseo es compartir con todos las valiosas verdades de la Biblia que tanto amamos para ayudarlos a amar a Jehová, seguir a Cristo, bautizarse y alcanzar la felicidad eterna.</p>
      </div>`;

    return `
      <div class="schedule-block">
        <h2 class="schedule-block__title">Programa para el servicio del campo</h2>
        <div class="field-table-wrap" tabindex="0" role="group" aria-label="Tabla de programación semanal, desplazable horizontalmente">
          <table class="field-table">
            <thead><tr><th class="field-table__corner"></th>${headerCells}</tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
        ${notesHTML}
        ${infoPdfLink}
        ${extraLinksHTML}
        ${missionText}
      </div>`;
  }

  /** Links extra opcionais, mostrados logo após la tabla de servicio del campo */
  function renderExtraLinks(cong) {
    if (!cong.extraLinks || cong.extraLinks.length === 0) return "";
    const linkIcon = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" width="18" height="18">
      <path d="M9 15l6-6M10 6l.9-.9a3.5 3.5 0 0 1 5 5L15 11M14 18l-.9.9a3.5 3.5 0 0 1-5-5L9 13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
    const links = cong.extraLinks
      .map(
        (l) => `
      <a class="info-pdf-link" href="${escapeHTML(l.href)}" target="_blank" rel="noopener">
        ${linkIcon}
        ${escapeHTML(l.label)}
      </a>`
      )
      .join("");
    return `<div class="extra-links">${links}</div>`;
  }

  function renderContact(cong) {
    if (!cong.contact) return "";
    // Aceita tanto um único contato ({name, phone}) quanto uma lista de
    // contatos ([{name, phone}, ...]) — usado quando há más de un anciano.
    const contacts = Array.isArray(cong.contact) ? cong.contact : [cong.contact];
    if (contacts.length === 0) return "";

    const cards = contacts
      .map(({ name, phone }) => {
        let buttons = "";
        if (phone) {
          buttons = `
            <div class="contact-card__actions">
              <a class="contact-btn" href="tel:+${phone}">${iconPhone()} Llamar</a>
              <a class="contact-btn contact-btn--whatsapp" href="https://wa.me/${phone}" target="_blank" rel="noopener">${iconWhatsapp()} WhatsApp</a>
            </div>`;
        }
        return `
          <div class="contact-card">
            <p class="contact-card__label">Anciano de contacto</p>
            <p class="contact-card__name">${escapeHTML(name)}</p>
            ${buttons}
          </div>`;
      })
      .join("");

    return contacts.length > 1 ? `<div class="contact-card-group">${cards}</div>` : cards;
  }

  /**
   * Função principal: recebe um objeto de congregação (de data.js) e o
   * elemento onde a programação deve ser inserida.
   */
  function renderCongregationDetails(cong, container) {
    const hasData = !!(cong.meetingHall || cong.fieldService);

    if (!hasData) {
      container.innerHTML = `
        <div class="empty-state">
          <p class="empty-state__title">La programación todavía no fue publicada</p>
          <p class="empty-state__text">Vuelvan aquí más cerca de la fecha, o hablen con el coordinador de la campaña. En cuanto esté lista, aparece automáticamente en esta página.</p>
        </div>`;
      return;
    }

    // Usa renderHospitalityEvent para o(s) evento(s) de hospitalidad (com detalhes
    // completos) e renderEventCard para outros eventos da congregação.
    // cong.hospitalityEvent pode ser um único objeto ou uma lista de objetos
    // (ex.: Cambuci, que tem el evento de hospitalidad estándar + desayuno).
    const hospitalityEvents = Array.isArray(cong.hospitalityEvent)
      ? cong.hospitalityEvent
      : cong.hospitalityEvent
      ? [cong.hospitalityEvent]
      : [];
    const hospitalityCards = hospitalityEvents
      .map((ev) => renderHospitalityEvent(ev, ev && ev.title))
      .join("");

    const cards = [
      renderMeetingHall(cong),
      renderCongregationMeetings(cong),
      renderEventCard(cong.congregationEvent, "Evento de la congregación"),
      hospitalityCards,
      renderMeetingPoints(cong),
    ]
      .filter(Boolean)
      .join("");

    container.innerHTML = `
      <div class="info-grid">${cards}</div>
      ${renderScheduleTable(cong)}
      ${renderContact(cong)}
    `;
  }

  window.renderCongregationDetails = renderCongregationDetails;
})();
