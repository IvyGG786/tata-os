
// ==========================================
// TATA.OS - Scan for a Smile
// ==========================================

// HTML-Elemente abrufen
const greeting = document.getElementById("greeting");
const message = document.getElementById("message");
const messageNumber = document.getElementById("message-number");
const nextButton = document.getElementById("next-message");
const subtitle = document.getElementById("subtitle");
const signature = document.getElementById("signature");
const footerText = document.getElementById("footer-text");
const languageButtons = document.querySelectorAll("[data-lang]");

// Nachrichten und aktuellen Zustand speichern
let messages = [];
let usedMessages = [];
let currentMessage = null;

// Sicherer Zugriff auf LocalStorage
function readStorage(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
        return fallback;
    }
}

function saveStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {
        console.warn("LocalStorage nicht verfügbar.");
    }
}

// Bevorzugte Sprache laden
let currentLanguage = readStorage("tataOS_language", "hr");

if (!["hr", "de", "en"].includes(currentLanguage)) {
    currentLanguage = "hr";
}

// Button während des Ladens deaktivieren
nextButton.disabled = true;


// ==========================================
// 1. Übersetzungen der Benutzeroberfläche
// ==========================================

const translations = {

    hr: {
        morning: "Dobro jutro, Tata! ☀️",
        day: "Dobar dan, Tata! ☕",
        evening: "Dobra večer, Tata! 🌙",
        night: "Laku noć, Tata! 🌙",
        birthday: "Sretan rođendan, Tata! 🎂",
        christmasEve: "Sretan Badnjak, Tata! 🕯️",
        christmas: "Sretan Božić, Tata! 🎄",
        easter: "Sretan Uskrs, Tata! 🐣",
        newYear: "Sretna Nova godina, Tata! 🎆",
        newYearsEve: "Sretno Silvestrovo, Tata!",
        fatherDay: "Sretan Dan očeva, Tata! ❤️",
        subtitle: "Mala doza sreće, samo za tebe.",
        button: "♡ Još jedan razlog za osmijeh ♡",
        signature: "Dizajnirala i programirala tvoja kći.",
        footer: "Doživotna licenca. Neograničena sreća.",
        messageLabel: "PORUKA",
        fallback: "Tata, želim ti lijep dan. Čuvaj mi se!"
    },

    de: {
        morning: "Guten Morgen, Papa! ☀️",
        day: "Guten Tag, Papa! ☕",
        evening: "Guten Abend, Papa! 🌙",
        night: "Gute Nacht, Papa! 🌙",
        birthday: "Alles Gute zum Geburtstag, Papa! 🎂",
        christmasEve: "Schönen Heiligabend, Papa! 🕯️",
        christmas: "Frohe Weihnachten, Papa! 🎄",
        easter: "Frohe Ostern, Papa! 🐣",
        newYear: "Frohes neues Jahr, Papa! 🎆",
        newYearsEve: "Guten Rutsch, Papa!",
        fatherDay: "Alles Gute zum Vatertag, Papa! ❤️",
        subtitle: "Eine kleine Portion Glück, nur für dich.",
        button: "♡ Noch ein Grund zum Lächeln ♡",
        signature: "Entworfen und programmiert von deiner Tochter.",
        footer: "Lebenslange Lizenz. Unbegrenztes Glück.",
        messageLabel: "NACHRICHT",
        fallback: "Papa, ich wünsche dir einen schönen Tag. Pass auf dich auf!"
    },

    en: {
        morning: "Good morning, Dad! ☀️",
        day: "Good afternoon, Dad! ☕",
        evening: "Good evening, Dad! 🌙",
        night: "Good night, Dad! 🌙",
        birthday: "Happy birthday, Dad! 🎂",
        christmasEve: "Happy Christmas Eve, Dad! 🕯️",
        christmas: "Merry Christmas, Dad! 🎄",
        easter: "Happy Easter, Dad! 🐣",
        newYear: "Happy New Year, Dad! 🎆",
        newYearsEve: "Happy New Year's Eve, Dad!",
        fatherDay: "Happy Father's Day, Dad! ❤️",
        subtitle: "A little happiness, just for you.",
        button: "♡ Another reason to smile ♡",
        signature: "Designed & programmed by your daughter.",
        footer: "Lifetime license. Unlimited happiness.",
        messageLabel: "MESSAGE",
        fallback: "Dad, I hope you have a wonderful day. Take care!"
    }
};


// ==========================================
// 2. Osterdatum automatisch berechnen
// ==========================================

function getEasterDate(year) {

    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);

    const month = Math.floor(
        (h + l - 7 * m + 114) / 31
    );

    const day = (
        (h + l - 7 * m + 114) % 31
    ) + 1;

    return new Date(year, month - 1, day);
}


// ==========================================
// 3. Feiertag oder Tageszeit ermitteln
// ==========================================

function getOccasion() {

    const now = new Date();
    const day = now.getDate();
    const month = now.getMonth() + 1;
    const hour = now.getHours();

    const easter = getEasterDate(now.getFullYear());

    // Geburtstag
    if (day === 12 && month === 12) {
        return "birthday";
    }

    // Heiligabend
    if (day === 24 && month === 12) {
        return "christmasEve";
    }

    // Weihnachten
    if (day === 25 && month === 12) {
        return "christmas";
    }

    // Silvester
    if (day === 31 && month === 12) {
        return "newYearsEve";
    }

    // Neujahr
    if (day === 1 && month === 1) {
        return "newYear";
    }

    // Kroatischer Vatertag
    if (day === 19 && month === 3) {
        return "fatherDay";
    }

    // Ostersonntag
    if (
        day === easter.getDate() &&
        month === easter.getMonth() + 1
    ) {
        return "easter";
    }

    // Normale Tageszeiten
    if (hour < 5) return "night";
    if (hour < 11) return "morning";
    if (hour < 18) return "day";

    return "evening";
}


// ==========================================
// 4. Passende Nachrichtenkategorien
// ==========================================

function getCategories() {

    const occasion = getOccasion();

    switch (occasion) {

        // Morgens: Motivation und gute Wünsche
        case "morning":
            return [
                "morning",
                "work",
                "positive",
                "personal",
                "it"
            ];

        // Tagsüber: Arbeit, Motivation und Humor
        case "day":
            return [
                "work",
                "positive",
                "personal",
                "it"
            ];

        // Abends: Entspannung und persönliche Worte
        case "evening":
        case "night":
            return [
                "evening",
                "personal",
                "positive"
            ];

        // An Feiertagen passende Nachrichten
        default:
            return [occasion];
    }
}


// ==========================================
// 5. Benutzeroberfläche übersetzen
// ==========================================

function updateInterface() {

    const text = translations[currentLanguage];

    // Sprache des HTML-Dokuments aktualisieren
    document.documentElement.lang = currentLanguage;

    // Begrüßung und Texte übersetzen
    greeting.textContent = text[getOccasion()];
    subtitle.textContent = text.subtitle;
    nextButton.textContent = text.button;
    signature.textContent = text.signature;
    footerText.textContent = text.footer;

    // Aktive Sprache optisch hervorheben
    languageButtons.forEach(button => {

        const isActive =
            button.dataset.lang === currentLanguage;

        button.classList.toggle("active", isActive);

        button.setAttribute(
            "aria-pressed",
            String(isActive)
        );
    });

    // Dieselbe Nachricht übersetzt anzeigen
    renderMessage();
}


// ==========================================
// 6. Aktuelle Nachricht anzeigen
// ==========================================

function renderMessage() {

    const text = translations[currentLanguage];

    // Ersatznachricht, falls JSON nicht geladen wurde
    if (!currentMessage) {

        message.textContent = text.fallback;
        messageNumber.textContent = "TATA.OS";

        return;
    }

    // Nachricht in ausgewählter Sprache anzeigen
    message.textContent =
        currentMessage[currentLanguage];

    // Individuelle Nachrichtennummer anzeigen
    messageNumber.textContent =
        text.messageLabel + " #" +
        String(currentMessage.id).padStart(4, "0");
}


// ==========================================
// 7. Neue Nachricht auswählen
// ==========================================

function showNewMessage() {

    if (messages.length === 0) return;

    // Begrüßung aktualisieren
    greeting.textContent =
        translations[currentLanguage][getOccasion()];

    // Passende Kategorien ermitteln
    const categories = getCategories();

    // Zuletzt angezeigte Nachricht merken
    const lastId = currentMessage?.id ??
        usedMessages.at(-1);

    // Nachrichten passend zur Tageszeit filtern
    let matchingMessages = messages.filter(item =>
        categories.includes(item.category)
    );

    // Falls keine passende Kategorie vorhanden ist
    if (matchingMessages.length === 0) {
        matchingMessages = messages;
    }

    // Bereits angezeigte Nachrichten ausschließen
    let availableMessages = matchingMessages.filter(
        item => !usedMessages.includes(item.id)
    );

    // Wenn alle passenden Nachrichten gelesen wurden,
    // nur diese Kategorien wieder freigeben
    if (availableMessages.length === 0) {

        const matchingIds = new Set(
            matchingMessages.map(item => item.id)
        );

        usedMessages = usedMessages.filter(
            id => !matchingIds.has(id)
        );

        availableMessages = [...matchingMessages];
    }

    // Direkte Wiederholung vermeiden
    if (availableMessages.length > 1) {

        availableMessages = availableMessages.filter(
            item => item.id !== lastId
        );
    }

    // Zufällige Nachricht auswählen
    const randomIndex = Math.floor(
        Math.random() * availableMessages.length
    );

    currentMessage = availableMessages[randomIndex];

    // Nachricht als gelesen markieren
    usedMessages.push(currentMessage.id);

    // Fortschritt speichern
    saveStorage("tataOS_usedMessages_v2", usedMessages);

    // Nachricht anzeigen
    renderMessage();

    // Animation neu starten
    message.classList.remove("message-animation");

    void message.offsetWidth;

    message.classList.add("message-animation");
}


// ==========================================
// 8. JSON-Datei laden
// ==========================================

async function loadMessages() {

    try {

        // JSON-Datei vom Webserver abrufen
        const response = await fetch("messages.json");

        if (!response.ok) {
            throw new Error("JSON konnte nicht geladen werden.");
        }

        const data = await response.json();

        // Datenformat überprüfen
        if (!Array.isArray(data)) {
            throw new Error("Ungültiges JSON-Format.");
        }

        // Nur vollständige Nachrichten übernehmen
        messages = data.filter(item =>
            item &&
            Number.isInteger(item.id) &&
            typeof item.category === "string" &&
            typeof item.hr === "string" &&
            typeof item.de === "string" &&
            typeof item.en === "string"
        );

        if (messages.length === 0) {
            throw new Error("Keine gültigen Nachrichten.");
        }

        // Bereits angezeigte Nachrichten laden
        const saved = readStorage(
            "tataOS_usedMessages_v2", []
        );

        const validIds = new Set(
            messages.map(item => item.id)
        );

        usedMessages = Array.isArray(saved)
            ? [...new Set(saved.filter(id =>
                validIds.has(id)
            ))]
            : [];

        // Erste Nachricht anzeigen
        showNewMessage();

        // Button aktivieren
        nextButton.disabled = false;

        console.log(
            "TATA.OS: " + messages.length +
            " Nachrichten erfolgreich geladen."
        );

    } catch (error) {

        console.error("TATA.OS:", error);

        renderMessage();
    }
}


// ==========================================
// 9. Sprachumschaltung
// ==========================================

languageButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Ausgewählte Sprache übernehmen
        currentLanguage = button.dataset.lang;

        // Sprache dauerhaft speichern
        saveStorage(
            "tataOS_language",
            currentLanguage
        );

        // Oberfläche und aktuelle Nachricht übersetzen
        updateInterface();
    });
});


// ==========================================
// 10. Button für neue Nachrichten
// ==========================================

nextButton.addEventListener("click", showNewMessage);


// ==========================================
// 11. Begrüßung automatisch aktualisieren
// ==========================================

setInterval(() => {

    greeting.textContent =
        translations[currentLanguage][getOccasion()];

}, 60000);


// ==========================================
// 12. TATA.OS starten
// ==========================================

updateInterface();
loadMessages();


// ==========================================
// END OF SYSTEM
// Lifetime license. Unlimited happiness.
// ==========================================
