// ==========================================================================
// Återanvändbara UI-funktioner – Westcoast Education
// ==========================================================================

import { getCurrentUser, clearCurrentUser } from "./storage.js";

const NAV_LINKS = [
    { id: "home", label: "Hem", href: "index.html" },
    { id: "courses", label: "Kurser", href: "courses.html" },
    { id: "booking", label: "Boka", href: "booking.html" },
    { id: "admin", label: "Admin", href: "admin.html" },
];

export function escapeHtml(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

export function getAvailableDeliveryModes(course) {
    const modes = [];

    if (course.hasClassroom) {
        modes.push({ value: "klassrum", label: "Klassrum" });
    }
    if (course.hasDistance) {
        modes.push({ value: "distans", label: "Distans" });
    }

    return modes;
}

export function getDeliveryModeLabel(mode) {
    return mode === "distans" ? "Distans" : "Klassrum";
}

export function createDeliveryModeBadge(mode) {
    const modifier =
        mode === "distans" ? "badge--distance" : "badge--classroom";
    return `<span class="badge ${modifier}">${getDeliveryModeLabel(mode)}</span>`;
}

export function createDeliveryBadges(course) {
    return getAvailableDeliveryModes(course)
        .map((mode) => createDeliveryModeBadge(mode.value))
        .join("");
}

export function formatPrice(amount) {
    return new Intl.NumberFormat("sv-SE", {
        style: "currency",
        currency: "SEK",
        maximumFractionDigits: 0,
    }).format(amount);
}

export function formatDeliveryModes(course) {
    const modes = getAvailableDeliveryModes(course).map((mode) => mode.label);
    return modes.length > 0 ? modes.join(", ") : "Ej angiven";
}

export function renderHeader(activePage = "") {
    const header = document.querySelector(".site-header");
    if (!header) {
        return;
    }

    const currentUser = getCurrentUser();

    const navItemsHtml = NAV_LINKS.map((item) => {
        const isActive = item.id === activePage;
        const activeClass = isActive ? " is-active" : "";
        const ariaCurrent = isActive ? ' aria-current="page"' : "";

        return `
      <li>
        <a class="site-nav__link${activeClass}" href="${item.href}"${ariaCurrent}>
          ${item.label}
        </a>
      </li>
    `;
    }).join("");

    const userHtml = currentUser
        ? `
      <li class="site-nav__user">
        <span class="badge badge--neutral">Inloggad: ${escapeHtml(currentUser.name)}</span>
      </li>
      <li>
        <button type="button" class="btn btn--secondary btn--sm" id="logout-btn">
          Logga ut
        </button>
      </li>
    `
        : "";

    header.innerHTML = `
    <div class="container site-header__inner">
      <a class="site-logo" href="index.html">Westcoast <span>Education</span></a>

      <button
        type="button"
        class="nav-toggle"
        aria-expanded="false"
        aria-controls="site-nav"
        aria-label="Öppna meny"
      >
        <span class="nav-toggle__bar" aria-hidden="true"></span>
        <span class="nav-toggle__bar" aria-hidden="true"></span>
        <span class="nav-toggle__bar" aria-hidden="true"></span>
      </button>

      <nav class="site-nav" id="site-nav" aria-label="Huvudnavigation">
        <ul class="site-nav__list">
          ${navItemsHtml}
          ${userHtml}
        </ul>
      </nav>
    </div>
  `;

    const toggleBtn = header.querySelector(".nav-toggle");
    const nav = header.querySelector("#site-nav");

    if (toggleBtn && nav) {
        toggleBtn.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("is-open");
            toggleBtn.setAttribute("aria-expanded", String(isOpen));
            toggleBtn.setAttribute(
                "aria-label",
                isOpen ? "Stäng meny" : "Öppna meny",
            );
        });
    }

    const logoutBtn = header.querySelector("#logout-btn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            clearCurrentUser();
            renderHeader(activePage);
            document.dispatchEvent(new CustomEvent("auth-changed"));
        });
    }
}

export function renderFooter() {
    const footer = document.querySelector(".site-footer");
    if (!footer) {
        return;
    }

    const year = new Date().getFullYear();

    footer.innerHTML = `
    <div class="container site-footer__inner">
      <p>&copy; ${year} Westcoast Education – IT-utbildningar på västkusten.</p>
      <p>
        Göteborg &bull;
        <a href="mailto:info@westcoasteducation.se">info@westcoasteducation.se</a>
      </p>
    </div>
  `;
}

export function createCourseCard(course) {
    const id = encodeURIComponent(course.id);
    const title = escapeHtml(course.title);
    const courseNumber = escapeHtml(course.courseNumber);
    const startDate = escapeHtml(course.startDate);
    const description = escapeHtml(course.description);
    const image = escapeHtml(course.image);
    const days = escapeHtml(course.days);

    return `
    <article class="course-card">
      <div class="course-card__media">
        <img
          class="course-card__image"
          src="${image}"
          alt="${title}"
          loading="lazy"
        />
      </div>

      <div class="course-card__body">
        <div class="course-card__badges">
          ${createDeliveryBadges(course)}
          <span class="badge badge--neutral">${courseNumber}</span>
        </div>

        <h3 class="course-card__title">${title}</h3>
        <p class="course-card__description">${description}</p>

        <div class="course-card__meta">
          <span>${days} dagar</span>
          <span>Start: ${startDate}</span>
        </div>

        <div class="course-card__footer">
          <span class="course-card__price">${formatPrice(course.price)}</span>
          <a class="btn btn--primary btn--sm" href="course.html?id=${id}">
            Visa kurs
          </a>
        </div>
      </div>
    </article>
  `;
}

export function showMessage(container, text, type = "success") {
    if (!container) {
        return;
    }

    if (!text) {
        container.textContent = "";
        container.className = "is-hidden";
        container.removeAttribute("role");
        return;
    }

    const safeType = type === "error" ? "error" : "success";
    container.className = `status-message status-message--${safeType}`;
    container.setAttribute("role", safeType === "error" ? "alert" : "status");
    container.textContent = text;
    container.scrollIntoView({ behavior: "smooth", block: "center" });
}
