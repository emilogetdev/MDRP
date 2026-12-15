document.getElementById("year").textContent = new Date().getFullYear();

const menu = document.getElementById("menu");
const nav = document.getElementById("nav");
menu?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menu?.setAttribute("aria-expanded", "false");
}));

const calendar = document.getElementById("calendar");
const status = document.getElementById("calendarStatus");
const dialog = document.getElementById("surpriseDialog");
const surpriseTitle = document.getElementById("surpriseTitle");
const surpriseNumber = document.getElementById("surpriseNumber");
const surpriseText = document.getElementById("surpriseText");

const surprises = [
  "Der erste Schnee ist gefallen! Teile heute im Discord deinen schönsten Winter-Emoji. ❄️",
  "Community-Zeit: Sag heute einem anderen Mitglied freundlich Hallo. 💬",
  "Winter-Challenge: Denk dir einen Namen für ein weihnachtliches MD-RP-Event aus. 🎄",
  "Heute ist Zeit für Teamwork. Spiele eine Runde gemeinsam mit anderen. 🤝",
  "Kleine Pause gefällig? Gönn dir einen warmen Kakao oder Tee. ☕",
  "Schick der Community einen netten Weihnachtsgruß. 💌",
  "Halbzeit bis Weihnachten! Was war dein schönster MD-RP-Moment bisher? ⭐",
  "Heute zählt Kreativität: Denk dir eine winterliche Roleplay-Szene aus. 🎬",
  "Ein freundliches Wort kann viel bewirken. Verteile heute ein paar Komplimente. ✨",
  "Winter-Quiz: Was gehört für dich unbedingt zu Weihnachten? 🎁",
  "Mach einen Screenshot von deinem liebsten winterlichen Spielmoment. 📸",
  "Fast Halbzeit! Teile deine Lieblings-Weihnachtsmusik im Discord. 🎶",
  "Heute ist Glückstag: Wir wünschen dir einen entspannten Tag und viel Spaß. 🍀",
  "Denk dir eine kleine Überraschung aus, die MD RP im neuen Jahr machen könnte. 💡",
  "Schönen 15. Dezember! Heute gibt es einen extra großen Wintergruß vom MD-RP-Team. 🧣",
  "Team-Challenge: Finde jemanden für eine gemeinsame Spielrunde. 🎮",
  "Was ist dein Lieblings-Winteressen? Teile es mit der Community. 🍪",
  "Heute wird dekoriert: Beschreibe deinen perfekten Weihnachtsbaum. 🎄",
  "Nur noch wenige Tage! Wünsche der Community einen schönen vierten Advent. 🕯️",
  "Zeit für Dankbarkeit: Bedanke dich heute bei jemandem aus der Community. ❤️",
  "Weihnachts-Countdown: Was darf an Heiligabend auf keinen Fall fehlen? 🎅",
  "Teile einen guten Wunsch für alle MD-RP-Mitglieder. 🌟",
  "Morgen ist Weihnachten! Wir wünschen dir einen tollen Vorabend. 🎁",
  "Frohe Weihnachten von MD RP! Danke, dass du Teil der Community bist. ❤️🎄"
];

const todayInGermany = () => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Berlin", year: "numeric", month: "numeric", day: "numeric"
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
  return { month: Number(values.month), day: Number(values.day) };
};

function openDoor(day) {
  const date = todayInGermany();
  if (date.month !== 12 || day > date.day || day > 24) return;
  surpriseTitle.textContent = day === 24 ? "Frohe Weihnachten!" : `Türchen ${day} geöffnet!`;
  surpriseNumber.textContent = String(day).padStart(2, "0");
  surpriseText.textContent = surprises[day - 1];
  if (typeof dialog.showModal === "function") dialog.showModal();
  else window.alert(surprises[day - 1]);
}

function renderCalendar() {
  const date = todayInGermany();
  const isDecember = date.month === 12;
  const unlocked = isDecember ? Math.min(date.day, 24) : date.month > 12 || date.month < 12 ? 0 : 0;
  calendar.replaceChildren();

  if (!isDecember) {
    status.textContent = date.month < 12 ? "Der Adventskalender startet am 1. Dezember. 🎄" : "Der Adventskalender 2026 ist beendet. Danke fürs Vorbeischauen! ❤️";
  } else {
    status.textContent = date.day > 24 ? "Alle 24 Türchen sind geöffnet – frohe Weihnachten! 🎄" : `Heute ist der ${date.day}. Dezember – Türchen ${date.day} ist freigeschaltet. ✨`;
  }

  for (let day = 1; day <= 24; day++) {
    const button = document.createElement("button");
    const isOpen = isDecember && day <= unlocked;
    const isToday = isDecember && day === date.day && date.day <= 24;
    button.type = "button";
    button.className = `door ${isOpen ? "is-open" : "is-locked"} ${isToday ? "is-today" : ""}`;
    button.disabled = !isOpen;
    button.setAttribute("aria-label", isOpen ? `Türchen ${day} öffnen` : `Türchen ${day} ist noch verschlossen`);
    button.innerHTML = `<span class="door-icon">${isOpen ? (isToday ? "✨" : "🎁") : "🔒"}</span><span class="day">${String(day).padStart(2, "0")}</span><span class="door-label">${isOpen ? "ÖFFNEN" : "BALD"}</span>`;
    if (isOpen) button.addEventListener("click", () => openDoor(day));
    calendar.append(button);
  }
}

renderCalendar();

document.getElementById("dialogClose")?.addEventListener("click", () => dialog.close());
document.getElementById("dialogOkay")?.addEventListener("click", () => dialog.close());
dialog?.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

document.getElementById("copy")?.addEventListener("click", async () => {
  const output = document.getElementById("copyStatus");
  try {
    await navigator.clipboard.writeText("u5dpubfy");
    output.textContent = "Server-Code wurde kopiert.";
  } catch {
    output.textContent = "Server-Code: u5dpubfy";
  }
});