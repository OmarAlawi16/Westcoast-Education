// ==========================================================================
// Startdata – Westcoast Education
// ==========================================================================

function escapeSvgText(text) {
    return String(text ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

// Skapar en enkel, inbyggd SVG-bild så att inga externa bildlänkar kan gå sönder
export function createCourseImage(label, accentColor = "#0d9488") {
    const safeLabel = escapeSvgText(label);
    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0f3057" />
          <stop offset="100%" stop-color="#0a2240" />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="url(#bg)" />
      <circle cx="560" cy="70" r="110" fill="${accentColor}" opacity="0.22" />
      <circle cx="90" cy="350" r="95" fill="${accentColor}" opacity="0.16" />
      <rect x="44" y="56" width="76" height="8" rx="4" fill="${accentColor}" />
      <text x="44" y="210" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="40" font-weight="700">${safeLabel}</text>
      <text x="44" y="252" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="500">Westcoast Education</text>
    </svg>
  `.trim();

    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export const initialCourses = [
    {
        id: "course-1",
        title: "HTML & CSS - Modern Webbutveckling",
        courseNumber: "WE-101",
        days: 15,
        price: 18500,
        hasClassroom: true,
        hasDistance: true,
        startDate: "2027-02-08",
        image: createCourseImage("HTML & CSS", "#0d9488"),
        description:
            "Lär dig bygga semantiska, tillgängliga och responsiva webbplatser från grunden med modern HTML5, Flexbox, Grid och Sass.",
        isPopular: true,
        isCurrent: true,
    },
    {
        id: "course-2",
        title: "JavaScript Grund",
        courseNumber: "WE-102",
        days: 25,
        price: 22500,
        hasClassroom: true,
        hasDistance: true,
        startDate: "2027-02-15",
        image: createCourseImage("JavaScript Grund", "#eab308"),
        description:
            "Praktisk introduktion till modern JavaScript (ES6+), DOM-hantering, händelser, asynkron kod och arbete med Web API:er.",
        isPopular: true,
        isCurrent: true,
    },
    {
        id: "course-3",
        title: "React & TypeScript",
        courseNumber: "WE-201",
        days: 20,
        price: 26900,
        hasClassroom: true,
        hasDistance: true,
        startDate: "2027-03-01",
        image: createCourseImage("React & TS", "#38bdf8"),
        description:
            "Bygg skalbara och typsäkra komponentbaserade webbapplikationer med React, Hooks och TypeScript.",
        isPopular: true,
        isCurrent: true,
    },
    {
        id: "course-4",
        title: "Node.js & REST API",
        courseNumber: "WE-202",
        days: 20,
        price: 25500,
        hasClassroom: false,
        hasDistance: true,
        startDate: "2027-03-08",
        image: createCourseImage("Node.js API", "#22c55e"),
        description:
            "Skapa robusta backend-tjänster och REST API:er med Node.js, Express, validering, felhantering och säker autentisering.",
        isPopular: false,
        isCurrent: true,
    },
    {
        id: "course-5",
        title: "Mobilutveckling med React Native",
        courseNumber: "WE-203",
        days: 25,
        price: 28900,
        hasClassroom: true,
        hasDistance: false,
        startDate: "2027-03-22",
        image: createCourseImage("Mobilutveckling", "#a855f7"),
        description:
            "Utveckla appar för både iOS och Android från en gemensam kodbas med fokus på navigering, prestanda och användarupplevelse.",
        isPopular: true,
        isCurrent: false,
    },
    {
        id: "course-6",
        title: "SQL & Databaser",
        courseNumber: "WE-104",
        days: 15,
        price: 16900,
        hasClassroom: true,
        hasDistance: true,
        startDate: "2027-04-05",
        image: createCourseImage("SQL & Databaser", "#06b6d4"),
        description:
            "Förstå relationsdatabaser, datamodellering, normalisering och skriv effektiva SQL-frågor för verkliga applikationer.",
        isPopular: false,
        isCurrent: true,
    },
    {
        id: "course-7",
        title: "UX/UI-design för utvecklare",
        courseNumber: "WE-105",
        days: 10,
        price: 17500,
        hasClassroom: true,
        hasDistance: false,
        startDate: "2027-04-12",
        image: createCourseImage("UX / UI Design", "#f97316"),
        description:
            "Lär dig praktiska principer för visuell hierarki, färg, typografi, användbarhet och tillgänglighet i digitala gränssnitt.",
        isPopular: false,
        isCurrent: false,
    },
    {
        id: "course-8",
        title: "Git, CI/CD & Molndrift",
        courseNumber: "WE-204",
        days: 10,
        price: 13900,
        hasClassroom: false,
        hasDistance: true,
        startDate: "2027-04-26",
        image: createCourseImage("Git & CI/CD", "#14b8a6"),
        description:
            "Effektivt samarbete med Git-flöden, automatiserade tester, byggpipelines och smidig driftsättning i molnet.",
        isPopular: false,
        isCurrent: false,
    },
];

export const initialUsers = [
    {
        id: "user-1",
        name: "Anna Lindqvist",
        email: "anna.lindqvist@example.se",
        password: "password123",
    },
    {
        id: "user-2",
        name: "Erik Holmberg",
        email: "erik.holmberg@example.se",
        password: "password123",
    },
];

export const initialBookings = [
    {
        id: "booking-1",
        courseId: "course-1",
        userEmail: "anna.lindqvist@example.se",
        customerName: "Anna Lindqvist",
        billingAddress: "Kungsportsavenyn 21, 411 36 Göteborg",
        email: "anna.lindqvist@example.se",
        phone: "070-123 45 67",
        deliveryMode: "klassrum",
        bookedAt: "2026-12-10T09:30:00Z",
    },
    {
        id: "booking-2",
        courseId: "course-2",
        userEmail: "erik.holmberg@example.se",
        customerName: "Erik Holmberg",
        billingAddress: "Kungsgatan 14, 411 19 Göteborg",
        email: "erik.holmberg@example.se",
        phone: "073-987 65 43",
        deliveryMode: "distans",
        bookedAt: "2026-12-14T14:15:00Z",
    },
    {
        id: "booking-3",
        courseId: "course-3",
        userEmail: "anna.lindqvist@example.se",
        customerName: "Anna Lindqvist",
        billingAddress: "Kungsportsavenyn 21, 411 36 Göteborg",
        email: "anna.lindqvist@example.se",
        phone: "070-123 45 67",
        deliveryMode: "distans",
        bookedAt: "2026-12-17T11:00:00Z",
    },
];
