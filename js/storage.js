// ==========================================================================
// LocalStorage-hjälpare – Westcoast Education
// ==========================================================================

import { initialCourses, initialUsers, initialBookings } from "./data.js";

const STORAGE_KEYS = {
  courses: "we_courses",
  users: "we_users",
  bookings: "we_bookings",
  currentUser: "we_current_user",
};

function readList(key, fallback) {
  const raw = localStorage.getItem(key);

  if (raw === null) {
    saveList(key, fallback);
    return [...fallback];
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...fallback];
  } catch {
    saveList(key, fallback);
    return [...fallback];
  }
}

function saveList(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
}

function seedStorage() {
  if (localStorage.getItem(STORAGE_KEYS.courses) === null) {
    saveList(STORAGE_KEYS.courses, initialCourses);
  }
  if (localStorage.getItem(STORAGE_KEYS.users) === null) {
    saveList(STORAGE_KEYS.users, initialUsers);
  }
  if (localStorage.getItem(STORAGE_KEYS.bookings) === null) {
    saveList(STORAGE_KEYS.bookings, initialBookings);
  }
}

// Seeda startdata första gången sidan laddas
seedStorage();

// Kurser
export function getCourses() {
  return readList(STORAGE_KEYS.courses, initialCourses);
}

export function addCourse(course) {
  const courses = getCourses();
  courses.push(course);
  saveList(STORAGE_KEYS.courses, courses);
  return course;
}

// Användare
export function getUsers() {
  return readList(STORAGE_KEYS.users, initialUsers);
}

export function addUser(user) {
  const users = getUsers();
  users.push(user);
  saveList(STORAGE_KEYS.users, users);
  return user;
}

// Inloggad användare
export function getCurrentUser() {
  const raw = localStorage.getItem(STORAGE_KEYS.currentUser);
  if (raw === null) {
    return null;
  }

  try {
    return JSON.parse(raw);
  } catch {
    clearCurrentUser();
    return null;
  }
}

export function setCurrentUser(user) {
  const safeUser = {
    id: user.id,
    name: user.name,
    email: user.email,
  };
  localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(safeUser));
}

export function clearCurrentUser() {
  localStorage.removeItem(STORAGE_KEYS.currentUser);
}

// Bokningar
export function getBookings() {
  return readList(STORAGE_KEYS.bookings, initialBookings);
}

export function addBooking(booking) {
  const bookings = getBookings();
  bookings.push(booking);
  saveList(STORAGE_KEYS.bookings, bookings);
  return booking;
}
