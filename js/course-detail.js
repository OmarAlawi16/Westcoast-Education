// ==========================================================================
// Kursdetaljsida (course.html)
// ==========================================================================

import { getCourses } from "./storage.js";
import {
  renderHeader,
  renderFooter,
  formatPrice,
  formatDeliveryModes,
  getAvailableDeliveryModes,
  createDeliveryBadges,
  showMessage,
  escapeHtml,
} from "./ui.js";

function renderCourseNotFound(messageEl, detailEl, text) {
  showMessage(messageEl, text, "error");
  detailEl.innerHTML = `
    <div class="empty-state stack-md">
      <h1>Kursen kunde inte visas</h1>
      <p>Gå tillbaka till kurslistan och välj en tillgänglig utbildning.</p>
      <div>
        <a class="btn btn--primary" href="courses.html">Visa alla kurser</a>
      </div>
    </div>
  `;
}

function renderCourseDetail(detailEl, course) {
  const title = escapeHtml(course.title);
  const courseNumber = escapeHtml(course.courseNumber);
  const description = escapeHtml(course.description);
  const startDate = escapeHtml(course.startDate);
  const image = escapeHtml(course.image);
  const days = escapeHtml(course.days);
  const availability = escapeHtml(formatDeliveryModes(course));
  const modeOptions = getAvailableDeliveryModes(course);

  const badgesHtml = `${createDeliveryBadges(course)}<span class="badge badge--neutral">${courseNumber}</span>`;

  const radioOptionsHtml = modeOptions
    .map(
      (option, index) => `
      <label class="form-check">
        <input
          type="radio"
          name="deliveryMode"
          value="${option.value}"
          ${index === 0 ? "checked" : ""}
        />
        <span>${option.label}</span>
      </label>
    `
    )
    .join("");

  const bookingFormHtml =
    modeOptions.length > 0
      ? `
        <form class="stack-md" id="book-course-form">
          <div class="form-group">
            <span class="form-label">Välj bokningsform</span>
            <div class="form-check-group">
              ${radioOptionsHtml}
            </div>
          </div>

          <div>
            <button type="submit" class="btn btn--accent">Boka kurs</button>
          </div>
        </form>
      `
      : `<p class="status-message status-message--error">Kursen har inga tillgängliga bokningsformer just nu.</p>`;

  document.title = `${course.title} – Westcoast Education`;

  detailEl.innerHTML = `
    <div class="course-detail">
      <div>
        <img class="course-detail__image" src="${image}" alt="${title}" />
      </div>

      <div class="course-detail__panel">
        <div class="course-card__badges">
          ${badgesHtml}
        </div>

        <h1>${title}</h1>
        <p>${description}</p>

        <dl class="course-detail__facts">
          <div class="course-detail__fact">
            <dt>Kursnummer</dt>
            <dd>${courseNumber}</dd>
          </div>
          <div class="course-detail__fact">
            <dt>Antal dagar</dt>
            <dd>${days} dagar</dd>
          </div>
          <div class="course-detail__fact">
            <dt>Tillgänglighet</dt>
            <dd>${availability}</dd>
          </div>
          <div class="course-detail__fact">
            <dt>Planerat startdatum</dt>
            <dd>${startDate}</dd>
          </div>
          <div class="course-detail__fact">
            <dt>Kostnad</dt>
            <dd>${formatPrice(course.price)}</dd>
          </div>
        </dl>

        ${bookingFormHtml}
      </div>
    </div>
  `;

  const bookForm = detailEl.querySelector("#book-course-form");
  if (bookForm) {
    bookForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const selectedMode = bookForm.querySelector(
        'input[name="deliveryMode"]:checked'
      )?.value;

      if (!selectedMode) {
        return;
      }

      const params = new URLSearchParams({
        courseId: course.id,
        mode: selectedMode,
      });
      window.location.href = `booking.html?${params.toString()}`;
    });
  }
}

function init() {
  renderHeader("courses");
  renderFooter();

  const messageEl = document.querySelector("#course-message");
  const detailEl = document.querySelector("#course-detail");
  if (!detailEl) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const courseId = params.get("id");

  if (!courseId) {
    renderCourseNotFound(
      messageEl,
      detailEl,
      "Inget kurs-id angavs i adressen."
    );
    return;
  }

  const course = getCourses().find((item) => item.id === courseId);
  if (!course) {
    renderCourseNotFound(
      messageEl,
      detailEl,
      `Ingen kurs hittades med id "${courseId}".`
    );
    return;
  }

  renderCourseDetail(detailEl, course);
}

init();
