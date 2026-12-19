// ==========================================================================
// Administrationsvy (admin.html)
// Hanterar skapande av nya kurser samt översikt över bokningar per kurs.
// ==========================================================================

import { createCourseImage } from "./data.js";
import { getCourses, addCourse, getBookings } from "./storage.js";
import {
  renderHeader,
  renderFooter,
  formatPrice,
  formatDeliveryModes,
  createDeliveryModeBadge,
  showMessage,
  escapeHtml,
} from "./ui.js";

function getDefaultStartDate() {
  const date = new Date();
  date.setDate(date.getDate() + 30);
  return date.toISOString().slice(0, 10);
}

function renderBookingRows(bookings) {
  return bookings
    .map(
      (booking) => `
        <tr>
          <td>${escapeHtml(booking.customerName)}</td>
          <td>${escapeHtml(booking.email)}</td>
          <td>${escapeHtml(booking.phone)}</td>
          <td>${escapeHtml(booking.billingAddress)}</td>
          <td>${createDeliveryModeBadge(booking.deliveryMode)}</td>
        </tr>
      `
    )
    .join("");
}

function renderCourseCardOverview(course, bookingsForCourse) {
  const title = escapeHtml(course.title);
  const courseNumber = escapeHtml(course.courseNumber);
  const startDate = escapeHtml(course.startDate);
  const modes = escapeHtml(formatDeliveryModes(course));
  const bookingCount = bookingsForCourse.length;
  const bookingLabel = bookingCount === 1 ? "1 bokning" : `${bookingCount} bokningar`;

  const bookingsContent =
    bookingCount > 0
      ? `
        <div class="table-wrapper">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Kundnamn</th>
                <th>E-post</th>
                <th>Mobilnummer</th>
                <th>Faktureringsadress</th>
                <th>Bokningssätt</th>
              </tr>
            </thead>
            <tbody>
              ${renderBookingRows(bookingsForCourse)}
            </tbody>
          </table>
        </div>
      `
      : '<p class="admin-empty">Inga bokningar ännu.</p>';

  return `
    <article class="admin-course-card">
      <div class="admin-course-card__header">
        <div>
          <h3>${title}</h3>
          <p class="form-hint">
            ${courseNumber} &bull; Start: ${startDate} &bull; ${modes} &bull; ${formatPrice(course.price)}
          </p>
        </div>

        <div class="admin-course-card__meta">
          <span class="badge ${bookingCount > 0 ? "badge--distance" : "badge--neutral"}">
            ${bookingLabel}
          </span>
          <a class="btn btn--secondary btn--sm" href="course.html?id=${encodeURIComponent(course.id)}">
            Visa kurs
          </a>
        </div>
      </div>

      ${bookingsContent}
    </article>
  `;
}

function renderOverview(overviewEl, summaryEl) {
  const courses = getCourses();
  const bookings = getBookings();

  if (summaryEl) {
    summaryEl.textContent = `${courses.length} kurser och totalt ${bookings.length} bokningar.`;
  }

  if (!overviewEl) {
    return;
  }

  if (courses.length === 0) {
    overviewEl.innerHTML = '<p class="admin-empty">Inga kurser finns ännu.</p>';
    return;
  }

  overviewEl.innerHTML = courses
    .map((course) => {
      const courseBookings = bookings.filter((booking) => booking.courseId === course.id);
      return renderCourseCardOverview(course, courseBookings);
    })
    .join("");
}

function init() {
  renderHeader("admin");
  renderFooter();

  const messageEl = document.querySelector("#admin-message");
  const form = document.querySelector("#add-course-form");
  const overviewEl = document.querySelector("#bookings-overview");
  const summaryEl = document.querySelector("#bookings-summary");
  const startDateInput = document.querySelector("#course-start-date");

  function setFormDefaults() {
    if (startDateInput) {
      startDateInput.value = getDefaultStartDate();
    }
  }

  setFormDefaults();
  renderOverview(overviewEl, summaryEl);

  if (!form) {
    return;
  }

  form.addEventListener("reset", () => {
    setTimeout(setFormDefaults, 0);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = form.elements.title.value.trim();
    const courseNumber = form.elements.courseNumber.value.trim().toUpperCase();
    const days = Number(form.elements.days.value);
    const price = Number(form.elements.price.value);
    const startDate = form.elements.startDate.value || getDefaultStartDate();
    const imageUrl = form.elements.image.value.trim();
    const hasClassroom = form.elements.hasClassroom.checked;
    const hasDistance = form.elements.hasDistance.checked;
    const isCurrent = form.elements.isCurrent.checked;
    const description = form.elements.description.value.trim();

    if (!title || !courseNumber || !form.elements.days.value || form.elements.price.value === "") {
      showMessage(messageEl, "Fyll i alla obligatoriska fält markerade med *.", "error");
      return;
    }

    if (!Number.isFinite(days) || days < 1) {
      showMessage(messageEl, "Antal dagar måste vara minst 1.", "error");
      return;
    }

    if (!Number.isFinite(price) || price < 0) {
      showMessage(messageEl, "Kostnaden måste vara 0 kr eller högre.", "error");
      return;
    }

    if (!hasClassroom && !hasDistance) {
      showMessage(messageEl, "Välj minst en bokningsform (Klassrum eller Distans).", "error");
      return;
    }

    const exists = getCourses().some(
      (course) => course.courseNumber.toLowerCase() === courseNumber.toLowerCase()
    );
    if (exists) {
      showMessage(messageEl, `Det finns redan en kurs med kursnummer "${courseNumber}".`, "error");
      return;
    }

    const shortLabel = title.length > 22 ? `${title.slice(0, 21)}…` : title;
    const newCourse = {
      id: `course-${Date.now()}`,
      title,
      courseNumber,
      days,
      price,
      hasClassroom,
      hasDistance,
      startDate,
      image: imageUrl || createCourseImage(shortLabel),
      description:
        description || `Praktisk utbildning i ${title} hos Westcoast Education.`,
      isPopular: false,
      isCurrent,
    };

    addCourse(newCourse);
    renderOverview(overviewEl, summaryEl);
    form.reset();
    setFormDefaults();

    showMessage(
      messageEl,
      `Kursen "${newCourse.title}" (${newCourse.courseNumber}) har lagts till.`,
      "success"
    );
  });
}

init();
