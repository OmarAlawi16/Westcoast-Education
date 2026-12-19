// ==========================================================================
// Bokningssida (booking.html)
// Hanterar kursval, lokal demo-inloggning/registrering och bokningsformulär.
// OBS: Ingen backend – all data sparas endast i webbläsarens localStorage.
// ==========================================================================

import {
  getCourses,
  getUsers,
  addUser,
  getCurrentUser,
  setCurrentUser,
  addBooking,
} from "./storage.js";
import {
  renderHeader,
  renderFooter,
  formatPrice,
  getAvailableDeliveryModes,
  getDeliveryModeLabel,
  createDeliveryModeBadge,
  showMessage,
  escapeHtml,
} from "./ui.js";

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function renderSummary(summaryEl, course, mode) {
  if (!summaryEl || !course) {
    return;
  }

  const title = escapeHtml(course.title);
  const courseNumber = escapeHtml(course.courseNumber);
  const startDate = escapeHtml(course.startDate);
  const days = escapeHtml(course.days);

  summaryEl.innerHTML = `
    <div class="booking-summary">
      <div class="course-card__badges">
        ${createDeliveryModeBadge(mode)}
        <span class="badge badge--neutral">${courseNumber}</span>
      </div>
      <h2>${title}</h2>
      <div class="booking-summary__meta">
        <span>Start: ${startDate}</span>
        <span>Längd: ${days} dagar</span>
        <span><strong>Pris: ${formatPrice(course.price)}</strong></span>
      </div>
    </div>
  `;
}

function init() {
  renderHeader("booking");
  renderFooter();

  const courses = getCourses();
  const params = new URLSearchParams(window.location.search);
  const requestedCourseId = params.get("courseId");
  const requestedMode = params.get("mode");

  const bookingMessageEl = document.querySelector("#booking-message");
  const summaryEl = document.querySelector("#booking-summary");
  const pickerSection = document.querySelector("#course-picker-section");
  const courseSelect = document.querySelector("#course-select");
  const modeSelect = document.querySelector("#mode-select");
  const authSection = document.querySelector("#auth-section");
  const authMessageEl = document.querySelector("#auth-message");
  const loginForm = document.querySelector("#login-form");
  const registerForm = document.querySelector("#register-form");
  const bookingFormSection = document.querySelector("#booking-form-section");
  const bookingForm = document.querySelector("#booking-form");

  let selectedCourse = courses.find((item) => item.id === requestedCourseId) || null;
  let selectedMode = null;

  function resolveMode(course, preferredMode) {
    const modes = getAvailableDeliveryModes(course);
    if (modes.some((m) => m.value === preferredMode)) {
      return preferredMode;
    }
    return modes[0]?.value || "";
  }

  function populateModeSelect(course, currentMode) {
    const modes = getAvailableDeliveryModes(course);
    modeSelect.innerHTML = modes
      .map(
        (m) =>
          `<option value="${m.value}" ${m.value === currentMode ? "selected" : ""}>${m.label}</option>`
      )
      .join("");
  }

  function syncCoursePicker() {
    if (!selectedCourse && courses.length > 0) {
      selectedCourse = courses[0];
    }

    if (!selectedCourse) {
      showMessage(bookingMessageEl, "Det finns inga kurser att boka just nu.", "error");
      return;
    }

    selectedMode = resolveMode(selectedCourse, requestedMode);
    renderSummary(summaryEl, selectedCourse, selectedMode);

    if (!requestedCourseId || !courses.some((item) => item.id === requestedCourseId)) {
      if (requestedCourseId) {
        showMessage(
          bookingMessageEl,
          `Kursen "${requestedCourseId}" hittades inte. Välj en kurs i listan nedan.`,
          "error"
        );
      }

      pickerSection.classList.remove("is-hidden");
      courseSelect.innerHTML = courses
        .map(
          (course) =>
            `<option value="${escapeHtml(course.id)}" ${course.id === selectedCourse.id ? "selected" : ""}>
              ${escapeHtml(course.title)} (${escapeHtml(course.courseNumber)})
            </option>`
        )
        .join("");

      populateModeSelect(selectedCourse, selectedMode);

      courseSelect.addEventListener("change", () => {
        selectedCourse = courses.find((item) => item.id === courseSelect.value);
        selectedMode = resolveMode(selectedCourse, "");
        populateModeSelect(selectedCourse, selectedMode);
        renderSummary(summaryEl, selectedCourse, selectedMode);
      });

      modeSelect.addEventListener("change", () => {
        selectedMode = modeSelect.value;
        renderSummary(summaryEl, selectedCourse, selectedMode);
      });
    }
  }

  function syncAuthView() {
    const currentUser = getCurrentUser();

    if (currentUser) {
      authSection.classList.add("is-hidden");
      bookingFormSection.classList.remove("is-hidden");

      const nameInput = bookingForm.elements.customerName;
      const emailInput = bookingForm.elements.email;

      if (!nameInput.value) {
        nameInput.value = currentUser.name;
      }
      if (!emailInput.value) {
        emailInput.value = currentUser.email;
      }
    } else {
      authSection.classList.remove("is-hidden");
      bookingFormSection.classList.add("is-hidden");
    }
  }

  // Lokal demo-inloggning mot localStorage
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = loginForm.elements.email.value.trim().toLowerCase();
    const password = loginForm.elements.password.value;

    if (!email || !password) {
      showMessage(authMessageEl, "Fyll i både e-postadress och lösenord.", "error");
      return;
    }

    const user = getUsers().find(
      (item) => item.email.toLowerCase() === email && item.password === password
    );

    if (!user) {
      showMessage(authMessageEl, "Fel e-postadress eller lösenord.", "error");
      return;
    }

    setCurrentUser(user);
    showMessage(authMessageEl, "", "success");
    renderHeader("booking");
    syncAuthView();
    showMessage(bookingMessageEl, `Välkommen ${user.name}! Du är nu inloggad.`, "success");
  });

  // Lokal demo-registrering mot localStorage
  registerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = registerForm.elements.name.value.trim();
    const email = registerForm.elements.email.value.trim().toLowerCase();
    const password = registerForm.elements.password.value;

    if (!name || !email || !password) {
      showMessage(authMessageEl, "Fyll i namn, e-postadress och lösenord.", "error");
      return;
    }

    if (!isValidEmail(email)) {
      showMessage(authMessageEl, "Ange en giltig e-postadress.", "error");
      return;
    }

    if (password.length < 6) {
      showMessage(authMessageEl, "Lösenordet måste vara minst 6 tecken.", "error");
      return;
    }

    const exists = getUsers().some((item) => item.email.toLowerCase() === email);
    if (exists) {
      showMessage(authMessageEl, "Det finns redan ett konto med den e-postadressen.", "error");
      return;
    }

    const newUser = addUser({
      id: `user-${Date.now()}`,
      name,
      email,
      password,
    });

    setCurrentUser(newUser);
    showMessage(authMessageEl, "", "success");
    registerForm.reset();
    renderHeader("booking");
    syncAuthView();
    showMessage(bookingMessageEl, `Konto skapat! Välkommen ${newUser.name}.`, "success");
  });

  // Bokningsformulär
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const currentUser = getCurrentUser();

    if (!currentUser) {
      syncAuthView();
      showMessage(authMessageEl, "Logga in för att slutföra din bokning.", "error");
      return;
    }

    if (!selectedCourse || !selectedMode) {
      showMessage(bookingMessageEl, "Välj en giltig kurs och bokningsform.", "error");
      return;
    }

    const customerName = bookingForm.elements.customerName.value.trim();
    const billingAddress = bookingForm.elements.billingAddress.value.trim();
    const email = bookingForm.elements.email.value.trim();
    const phone = bookingForm.elements.phone.value.trim();

    if (!customerName || !billingAddress || !email || !phone) {
      showMessage(bookingMessageEl, "Fyll i alla obligatoriska fält.", "error");
      return;
    }

    if (!isValidEmail(email)) {
      showMessage(bookingMessageEl, "Ange en giltig e-postadress.", "error");
      return;
    }

    addBooking({
      id: `booking-${Date.now()}`,
      courseId: selectedCourse.id,
      userEmail: currentUser.email,
      customerName,
      billingAddress,
      email,
      phone,
      deliveryMode: selectedMode,
      bookedAt: new Date().toISOString(),
    });

    showMessage(
      bookingMessageEl,
      `Tack ${customerName}! Din bokning av "${selectedCourse.title}" (${getDeliveryModeLabel(selectedMode)}) är sparad.`,
      "success"
    );

    bookingForm.reset();
    bookingForm.elements.customerName.value = currentUser.name;
    bookingForm.elements.email.value = currentUser.email;
  });

  // Uppdatera vyn om användaren loggar ut via knappen i headern
  document.addEventListener("auth-changed", () => {
    syncAuthView();
    showMessage(bookingMessageEl, "Du har loggat ut.", "success");
  });

  syncCoursePicker();
  if (selectedCourse && selectedMode) {
    syncAuthView();
  }
}

init();
