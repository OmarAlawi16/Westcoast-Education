// ==========================================================================
// Startsidan (index.html) och kurslistan (courses.html)
// ==========================================================================

import { getCourses } from "./storage.js";
import { renderHeader, renderFooter, createCourseCard } from "./ui.js";

function renderCourseList(container, courses) {
  if (!container) {
    return;
  }

  if (courses.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h2>Inga kurser hittades</h2>
        <p>Prova ett annat filter för att se fler utbildningar.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = courses.map(createCourseCard).join("");
}

function filterCourses(courses, filter) {
  if (filter === "classroom") {
    return courses.filter((course) => course.hasClassroom);
  }
  if (filter === "distance") {
    return courses.filter((course) => course.hasDistance);
  }
  return courses;
}

function initHomePage() {
  const container = document.querySelector("#featured-courses");
  const featuredCourses = getCourses().filter(
    (course) => course.isPopular || course.isCurrent
  );

  renderCourseList(container, featuredCourses);
}

function initCoursesPage() {
  const container = document.querySelector("#course-list");
  const countEl = document.querySelector("#course-count");
  const filterButtons = document.querySelectorAll("[data-filter]");
  const allCourses = getCourses();

  function updateView(filter) {
    const filtered = filterCourses(allCourses, filter);
    renderCourseList(container, filtered);

    if (countEl) {
      countEl.textContent = `Visar ${filtered.length} av ${allCourses.length} kurser.`;
    }

    filterButtons.forEach((button) => {
      const isActive = button.dataset.filter === filter;
      button.classList.toggle("btn--primary", isActive);
      button.classList.toggle("btn--secondary", !isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      updateView(button.dataset.filter);
    });
  });

  updateView("all");
}

function init() {
  const page = document.body.dataset.page;
  renderHeader(page);
  renderFooter();

  if (page === "home") {
    initHomePage();
  } else if (page === "courses") {
    initCoursesPage();
  }
}

init();
