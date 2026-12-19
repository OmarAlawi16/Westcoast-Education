# Westcoast Education

En responsiv webbapplikation (frontend Proof of Concept) byggd för IT-utbildningsföretaget **Westcoast Education**. Projektet moderniserar presentation och bokning av klassrums- och distanskurser samt innehåller ett administrationsverktyg för kurser och bokningar.

Applikationen är utvecklad utan ramverk och utan backend – helt i **semantisk HTML5**, **Sass (SCSS)** och **Vanilla JavaScript (ES Modules)** med startdata i JavaScript-arrayer och lokal lagring i `localStorage`.

---

## Funktioner (Kravuppfyllnad)

### Steg 1 – Proof of Concept (PoC)

- **Startsida (`index.html`)** – Presenterar Westcoast Education samt aktuella och populära kurser.
- **Kursöversikt (`courses.html`)** – Listar samtliga kurser med enkel filtrering (Alla, Klassrum, Distans).
- **Kursdetaljer (`course.html`)** – Visar kurstitel, kursnummer, antal dagar, tillgänglighet (klassrum och/eller distans), inbyggd SVG-bild, planerat startdatum, kostnad och beskrivning samt val av bokningssätt.
- **Bokning & konto (`booking.html`)** – Kräver inloggning eller registrering av användarkonto innan bokning. Bokningsformuläret tar emot kundnamn, faktureringsadress, e-postadress och mobilnummer med validering och tydlig återkoppling.

### Steg 2 – Administrationsverktyg

- **Admin (`admin.html`)** – Möjlighet att lägga till nya kurser (kurstitel, kursnummer, antal dagar, kostnad samt valfria/förifyllda fält för startdatum, klassrum/distans och beskrivning).
- **Bokningsöversikt** – Listar samtliga bokade kunder grupperade per kurs (kundnamn, e-post, mobilnummer, faktureringsadress och bokningsform).

---

## Arkitektur & Kodprinciper (VG-fokus)

Projektet är strukturerat för att följa **DRY**, **KISS** och **Clean Code**:

- **DRY (Don't Repeat Yourself)** – Gemensam navigering, footer, kurskort, formatering och statusmeddelanden (`showMessage` med automatisk scroll) samlas i `js/ui.js`. All `localStorage`-hantering ligger i `js/storage.js`. I Sass återanvänds färger, spacing och responsivitet via `_variables.scss` och `_mixins.scss`.
- **KISS (Keep It Simple Stupid)** – Enkla, fristående ES-moduler och tydliga JavaScript-arrayer utan överkomplicerade abstraktioner eller externa ramverk. Kursernas bilder genereras som inbyggda SVG:er (`data:image/svg+xml`) så att projektet fungerar helt offline utan trasiga externa länkar.
- **Clean Code** – Konsekvent mappstruktur, små funktioner med ett tydligt ansvar, engelska namn i koden och svenska texter i gränssnittet.

---

## Projektstruktur

```text
Westcoast_Education/
├── index.html              # Startsida: intro + aktuella & populära kurser
├── courses.html            # Kurslista med filtrering
├── course.html             # Kursdetaljer + val av klassrum/distans
├── booking.html            # Inloggning/registrering + bokningsformulär
├── admin.html              # Steg 2: lägg till kurs + lista bokade kunder
├── scss/
│   ├── _variables.scss     # Färger, typografi, spacing, breakpoints
│   ├── _mixins.scss        # Återanvändbara mixins
│   ├── _base.scss          # Reset, grundtypografi och container
│   ├── _layout.scss        # Header, nav, grid och footer
│   ├── _components.scss    # Kort, knappar, formulär, badges, meddelanden
│   └── main.scss           # Samlar alla partials
├── css/
│   └── main.css            # Kompilerad CSS från Sass
├── js/
│   ├── data.js             # Startdata som JavaScript-arrayer + SVG-generator
│   ├── storage.js          # localStorage-hjälpare
│   ├── ui.js               # Återanvändbara UI-funktioner
│   ├── courses.js          # Logik för index.html och courses.html
│   ├── course-detail.js    # Logik för course.html
│   ├── booking.js          # Konto/inloggning och bokning för booking.html
│   └── admin.js            # Kursregistrering och bokningslistor för admin.html
├── .gitignore
├── package.json            # Dev-script för att kompilera Sass
└── README.md
```

---

## Köra projektet lokalt

Eftersom projektet använder JavaScript ES Modules (`type="module"`) behöver det öppnas via en lokal webbserver (t.ex. VS Code **Live Server**), inte direkt via `file://`.

1. Klona repot:
    ```bash
    git clone [https://github.com/OmarAlawi16/Westcoast-Education.git](https://github.com/OmarAlawi16/Westcoast-Education.git)
    cd Westcoast-Education
    ```
2. Öppna `index.html` med **Live Server** i VS Code (eller annan lokal HTTP-server).
3. _(Valfritt, vid ändringar i Sass)_ Installera utvecklingsberoendet och kompilera SCSS till CSS:
    ```bash
    npm install
    npm run sass        # Engångskompilering
    npm run sass:watch  # Kompilera automatiskt vid ändringar
    ```

> **Tips vid testning:** All data lagras lokalt i webbläsarens `localStorage`. Vill du återställa till ursprungsdata, rensa `localStorage` i DevTools (eller öppna sidan i ett inkognitofönster).

---

## Avgränsningar & framtida utveckling

Denna leverans omfattar **Steg 1 (PoC)** och **Steg 2 (Administrationsverktyg)** enligt uppgiftens kravspecifikation, byggt som en ren frontend-applikation utan backend:

- **Simulerad inloggning & öppen admin-vy:** Registrering och inloggning på bokningssidan sker lokalt i `localStorage` i demonstrationssyfte (ej krypterad autentisering). Administrationssidan (`admin.html`) är medvetet öppen utan inloggning eftersom Steg 2 inte ställer krav på rollhantering eller behörighet.
- **Framtida utveckling (från beställarens långsiktiga vision):**
    - Riktig backend, databas och säker autentisering/rollhantering.
    - Hantering av lärare, matchning mellan lärare och kurser samt genomsnittliga kursbetyg.
    - Redigering av kursscheman, borttagning av kurser och elevadministration.
    - E-postutskick (bokningsbekräftelse, startmejl, automatisk hantering vid för få deltagare) samt chatt och Q&A mellan elever och lärare.
    - Elevprofil med kurshistorik, statusuppföljning och personliga kursrekommendationer.
    - On-Demand-kurser med förhandsvisning, köp och prenumeration.
