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
const progressLabel = document.getElementById("progressLabel");
const progressFill = document.getElementById("progressFill");
const progressTrack = document.getElementById("progressTrack");
const remainingLabel = document.getElementById("remainingLabel");

const surprises = [
  {icon:"❄️",type:"WINTER-MISSION",title:"Der erste Schnee",text:"Der Winter ist bei MD RP angekommen! Teile heute im Discord deinen liebsten Winter-Emoji und begrüße ein anderes Community-Mitglied.",reward:"WINTER-GRUSS"},
  {icon:"💬",type:"COMMUNITY-MISSION",title:"Ein nettes Hallo",text:"Sag heute jemandem aus der Community freundlich Hallo. Kleine Nachrichten können den Tag besser machen.",reward:"COMMUNITY-BOOST"},
  {icon:"🎄",type:"KREATIV-CHALLENGE",title:"Event-Idee gesucht",text:"Denk dir einen Namen für ein weihnachtliches MD-RP-Event aus. Die beste Idee kannst du im Discord teilen.",reward:"IDEEN-SAMMLER"},
  {icon:"🤝",type:"TEAM-CHALLENGE",title:"Gemeinsam statt allein",text:"Spiele heute eine Runde gemeinsam mit anderen. Teamwork macht auch im Winter Spaß!",reward:"TEAMPLAYER"},
  {icon:"☕",type:"WINTER-PAUSE",title:"Zeit zum Aufwärmen",text:"Gönn dir eine kleine Pause mit einem warmen Getränk und tanke neue Energie.",reward:"PAUSEN-PROFI"},
  {icon:"💌",type:"COMMUNITY-MISSION",title:"Weihnachtspost",text:"Schick der Community einen netten Weihnachtsgruß. Ein bisschen gute Stimmung passt immer.",reward:"HERZENS-GRUSS"},
  {icon:"⭐",type:"RÜCKBLICK",title:"Dein MD-RP-Moment",text:"Was war dein bisher schönster MD-RP-Moment? Denk kurz daran zurück oder erzähl der Community davon.",reward:"MOMENT-SAMMLER"},
  {icon:"🎬",type:"KREATIV-CHALLENGE",title:"Kopfkino",text:"Denk dir eine winterliche Roleplay-Szene aus. Wo spielt sie und wer ist dabei?",reward:"STORY-MAKER"},
  {icon:"✨",type:"COMMUNITY-MISSION",title:"Komplimente-Tag",text:"Verteile heute ein ehrliches Kompliment. Freundlichkeit ist das beste Weihnachts-Upgrade.",reward:"GOOD-VIBES"},
  {icon:"🎁",type:"MINI-RÄTSEL",title:"Das Weihnachtsrätsel",text:"Ich habe Nadeln, bin aber kein Arzt. Im Dezember stehe ich oft geschmückt im Wohnzimmer. Was bin ich?",reward:"RÄTSEL-KNACKER",answer:"Ein Weihnachtsbaum! 🎄"},
  {icon:"📸",type:"FOTO-CHALLENGE",title:"Winter-Screenshot",text:"Mach einen Screenshot von deinem liebsten winterlichen Spielmoment. Teile ihn, wenn du möchtest, im Discord.",reward:"SCREENSHOT-PROFI"},
  {icon:"🎶",type:"MUSIK-MISSION",title:"Winter-Soundtrack",text:"Welche Musik bringt dich in Weihnachtsstimmung? Teile deinen Lieblingssong im Discord.",reward:"SOUNDTRACK-KURATOR"},
  {icon:"🍀",type:"GLÜCKSGRUSS",title:"Ein bisschen Glück",text:"Heute gibt es einfach einen lieben Wintergruß vom MD-RP-Team. Wir wünschen dir einen entspannten Tag!",reward:"GLÜCKS-MOMENT"},
  {icon:"💡",type:"IDEEN-CHALLENGE",title:"Blick nach vorn",text:"Welche kleine Überraschung oder Verbesserung würdest du dir für MD RP im neuen Jahr wünschen?",reward:"ZUKUNFTS-DENKER"},
  {icon:"🧣",type:"WINTER-SPECIAL",title:"Halbzeit im Advent",text:"15 Türchen sind erreicht! Zeit für einen extra großen Wintergruß. Danke, dass du dabei bist.",reward:"HALBZEIT-HELD"},
  {icon:"🎮",type:"TEAM-CHALLENGE",title:"Mitspieler gesucht",text:"Finde jemanden für eine gemeinsame Spielrunde. Vielleicht entsteht daraus eine neue Freundschaft.",reward:"DUO-MODUS"},
  {icon:"🍪",type:"GENUSS-MISSION",title:"Winter-Leckerei",text:"Was ist dein liebstes Winteressen oder Weihnachtsgebäck? Teile deine Empfehlung mit der Community.",reward:"NASCHKATZE"},
  {icon:"🎄",type:"KREATIV-CHALLENGE",title:"Der perfekte Baum",text:"Beschreibe deinen perfekten Weihnachtsbaum: schlicht, bunt, riesig oder voller verrückter Deko?",reward:"DEKO-DESIGNER"},
  {icon:"🕯️",type:"ADVENTS-GRUSS",title:"Adventszeit",text:"Wir wünschen dir einen schönen Advent. Nimm dir heute einen Moment Ruhe und genieße die Zeit.",reward:"LICHTBLICK"},
  {icon:"❤️",type:"COMMUNITY-MISSION",title:"Danke sagen",text:"Bedanke dich heute bei jemandem aus der Community, der dir geholfen oder dich zum Lachen gebracht hat.",reward:"TEAM-HERZ"},
  {icon:"🎅",type:"WEIHNACHTS-QUIZ",title:"Kleines Weihnachtsquiz",text:"Wie viele Rentiere ziehen traditionell den Schlitten des Weihnachtsmanns, wenn Rudolf dabei ist?",reward:"QUIZ-MEISTER",answer:"Neun Rentiere – Rudolf zählt mit! 🦌"},
  {icon:"🌟",type:"WUNSCH-MISSION",title:"Ein Wunsch für alle",text:"Teile einen guten Wunsch für alle Mitglieder der MD-RP-Community.",reward:"WUNSCH-STERN"},
  {icon:"🎁",type:"VORFREUDE",title:"Morgen ist Weihnachten",text:"Der große Tag steht vor der Tür! Wir wünschen dir einen wunderschönen Heiligabend-Vorabend.",reward:"VORFREUDE"},
  {icon:"❤️",type:"GROSSES FINALE",title:"Frohe Weihnachten!",text:"Das letzte Türchen ist offen! Frohe Weihnachten vom gesamten MD-RP-Team. Danke, dass du Teil unserer Community bist. Bleib gesund und hab eine schöne Zeit! 🎄",reward:"MD-RP-WINTERCHAMPION"}
];

const storageKey = "mdrp-advent-2026-opened";
function readOpened() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return new Set(Array.isArray(saved) ? saved.filter(n => Number.isInteger(n) && n >= 1 && n <= 24) : []);
  } catch { return new Set(); }
}
let opened = readOpened();

const todayInGermany = () => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Berlin", year: "numeric", month: "numeric", day: "numeric"
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
  return {month:Number(values.month),day:Number(values.day)};
};

function saveOpened() {
  try { localStorage.setItem(storageKey, JSON.stringify([...opened].sort((a,b)=>a-b))); }
  catch { /* Calendar remains usable if local storage is unavailable. */ }
}

function updateProgress() {
  const count = opened.size;
  const percent = (count / 24) * 100;
  progressLabel.textContent = `${count} / 24 ENTDECKT`;
  progressFill.style.width = `${percent}%`;
  progressTrack.setAttribute("aria-valuenow", String(count));
  remainingLabel.textContent = count === 24 ? "Alle Überraschungen entdeckt! 🎉" : `${24-count} Überraschungen warten noch`;
}

function openDoor(day, button) {
  const date = todayInGermany();
  if (date.month !== 12 || day > Math.min(date.day,24)) return;
  const surprise = surprises[day-1];
  opened.add(day);
  saveOpened();
  updateProgress();
  button?.classList.add("opening");
  surpriseTitle.textContent = surprise.title;
  surpriseNumber.textContent = String(day).padStart(2,"0");
  surpriseText.textContent = surprise.answer ? `${surprise.text} ${surprise.answer}` : surprise.text;
  const reward = document.getElementById("surpriseReward");
  if (reward) reward.textContent = `✦ ${surprise.reward} ✦`;
  if (typeof dialog.showModal === "function") dialog.showModal();
  else window.alert(`${surprise.title}\n\n${surprise.text}`);
  renderCalendar();
}

function renderCalendar() {
  const date = todayInGermany();
  const isDecember = date.month === 12;
  const available = isDecember ? Math.min(date.day,24) : 0;
  calendar.replaceChildren();
  if (date.month < 12) status.textContent = "Der Kalender startet am 1. Dezember 2026. Bis dahin bleibt alles festlich verpackt. 🎄";
  else if (date.month > 12) status.textContent = "Der Adventskalender 2026 ist beendet. Danke, dass du dabei warst! ❤️";
  else status.textContent = date.day > 24 ? "Alle 24 Türchen sind freigeschaltet. Frohe Weihnachten! 🎄" : `Heute ist der ${date.day}. Dezember – Türchen ${date.day} ist neu freigeschaltet.`;

  for (let day=1;day<=24;day++) {
    const isAvailable = isDecember && day<=available;
    const isToday = isDecember && day===date.day && day<=24;
    const isOpened = opened.has(day);
    const surprise = surprises[day-1];
    const button=document.createElement("button");
    button.type="button";
    button.className=`door ${isAvailable?(isOpened?"is-open":"is-available"):"is-locked"} ${isToday?"is-today":""}`;
    button.disabled=!isAvailable;
    button.setAttribute("aria-label",isAvailable?`Türchen ${day}: ${isOpened?"bereits entdeckt, erneut öffnen":"jetzt öffnen"}`:`Türchen ${day} ist noch verschlossen`);
    button.innerHTML=`<span class="door-icon">${isAvailable?(isOpened?"✓":surprise.icon):"🔒"}</span><span class="day">${String(day).padStart(2,"0")}</span><span class="door-label">${isOpened?"ENTDECKT":isToday?"HEUTE ÖFFNEN":isAvailable?"ÖFFNEN":"BALD"}</span>${isToday?'<span class="corner">✦</span>':""}`;
    if(isAvailable) button.addEventListener("click",()=>openDoor(day,button));
    calendar.append(button);
  }
  updateProgress();
}

renderCalendar();

const rewardElement=document.createElement("div");
rewardElement.id="surpriseReward";
rewardElement.className="surprise-reward";
rewardElement.textContent="✦ WINTER-GRUSS ✦";
surpriseNumber.insertAdjacentElement("afterend",rewardElement);

document.getElementById("dialogClose")?.addEventListener("click",()=>dialog.close());
document.getElementById("dialogOkay")?.addEventListener("click",()=>dialog.close());
dialog?.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});

document.getElementById("copy")?.addEventListener("click",async()=>{
  const output=document.getElementById("copyStatus");
  try { await navigator.clipboard.writeText("u5dpubfy"); output.textContent="Server-Code wurde kopiert."; }
  catch { output.textContent="Server-Code: u5dpubfy"; }
});