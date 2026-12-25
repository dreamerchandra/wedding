document.documentElement.classList.add("js-ready");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const receptionStart = new Date("2027-01-19T18:30:00+05:30");

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function pad(value) {
  return String(value).padStart(2, "0");
}

function setClockValue(el, value) {
  if (el.textContent === value) return;
  el.textContent = value;
  if (reduceMotion) return;
  el.classList.remove("is-tick");
  void el.offsetWidth;
  el.classList.add("is-tick");
}

function tick() {
  const diff = receptionStart.getTime() - Date.now();

  if (diff <= 0) {
    setClockValue(daysEl, "0");
    setClockValue(hoursEl, "00");
    setClockValue(minutesEl, "00");
    setClockValue(secondsEl, "00");
    return;
  }

  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  setClockValue(daysEl, String(days));
  setClockValue(hoursEl, pad(hours));
  setClockValue(minutesEl, pad(minutes));
  setClockValue(secondsEl, pad(seconds));
}

tick();
setInterval(tick, 1000);

function toIcsDate(date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

document.getElementById("calendarBtn").addEventListener("click", () => {
  const receptionEnd = new Date("2027-01-19T21:30:00+05:30");
  const weddingStart = new Date("2027-01-20T09:00:00+05:30");
  const weddingEnd = new Date("2027-01-20T10:30:00+05:30");
  const stamp = toIcsDate(new Date());
  const location = "Kalaignar Arivalayam, Gowtham Nagar, Virattikuppam, Villupuram, Tamil Nadu 605602";

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Chandrakumar Hemalatha//Wedding//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    "UID:reception-20270119@chandrakumar-hemalatha",
    `DTSTAMP:${stamp}`,
    `DTSTART:${toIcsDate(receptionStart)}`,
    `DTEND:${toIcsDate(receptionEnd)}`,
    "SUMMARY:Chandrakumar & Hemalatha Reception",
    `LOCATION:${location}`,
    "DESCRIPTION:Reception after 6:30 pm.",
    "END:VEVENT",
    "BEGIN:VEVENT",
    "UID:wedding-20270120@chandrakumar-hemalatha",
    `DTSTAMP:${stamp}`,
    `DTSTART:${toIcsDate(weddingStart)}`,
    `DTEND:${toIcsDate(weddingEnd)}`,
    "SUMMARY:Chandrakumar & Hemalatha Wedding",
    `LOCATION:${location}`,
    "DESCRIPTION:Wedding ceremony 9:00 to 10:30 am.",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "chandrakumar-hemalatha-wedding.ics";
  link.click();
  URL.revokeObjectURL(url);
});

const photoButtons = Array.from(document.querySelectorAll(".photo-open"));
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
let photoIndex = 0;

const uniquePhotos = new Set(photoButtons.map((button) => button.dataset.photo));

if (uniquePhotos.size < 2) {
  lightboxPrev.hidden = true;
  lightboxNext.hidden = true;
}

function showPhoto(index) {
  photoIndex = (index + photoButtons.length) % photoButtons.length;
  const button = photoButtons[photoIndex];
  lightboxImage.src = button.dataset.photo;
  lightboxImage.alt = button.querySelector("img").alt;
  lightboxCaption.textContent = button.dataset.caption;
  lightbox.hidden = false;
  lightbox.classList.remove("is-open");
  void lightbox.offsetWidth;
  lightbox.classList.add("is-open");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.hidden = true;
  lightbox.classList.remove("is-open");
  document.body.style.overflow = document.body.classList.contains("invite-locked") ? "hidden" : "";
}

photoButtons.forEach((button, index) => {
  button.addEventListener("click", () => showPhoto(index));
});

document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightboxPrev.addEventListener("click", () => showPhoto(photoIndex - 1));
lightboxNext.addEventListener("click", () => showPhoto(photoIndex + 1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (lightbox.hidden) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showPhoto(photoIndex - 1);
  if (event.key === "ArrowRight") showPhoto(photoIndex + 1);
});

const veil = document.getElementById("veil");
const openInvite = document.getElementById("openInvite");
const bgSong = document.getElementById("bgSong");
const musicFab = document.getElementById("musicFab");
const heroDate = document.getElementById("heroDate");

bgSong.volume = 0.55;

function setMusicUi(playing) {
  document.body.classList.toggle("music-on", playing);
  musicFab.setAttribute("aria-pressed", playing ? "true" : "false");
  musicFab.setAttribute("aria-label", playing ? "Pause the wedding song" : "Play the wedding song");
  musicFab.querySelector(".music-fab-status").textContent = playing ? "Song playing" : "Song paused";
  musicFab.querySelector(".music-fab-label").textContent = playing ? "Tap to pause" : "Tap to play";
}

function playSong() {
  const playAttempt = bgSong.play();
  if (playAttempt && typeof playAttempt.then === "function") {
    playAttempt.then(() => setMusicUi(true)).catch(() => setMusicUi(false));
  } else {
    setMusicUi(!bgSong.paused);
  }
}

function pauseSong() {
  bgSong.pause();
  setMusicUi(false);
}

function toggleSong() {
  if (bgSong.paused) {
    playSong();
  } else {
    pauseSong();
  }
}

function revealHeroPhoto() {
  if (reduceMotion) {
    document.body.classList.add("photo-revealed");
    return;
  }

  document.body.classList.add("photo-opening");
  window.setTimeout(() => {
    document.body.classList.add("photo-revealed");
  }, 2100);
}

function openInvitation() {
  veil.classList.add("is-leaving");
  document.body.classList.remove("invite-locked");
  document.body.classList.add("invite-open");
  playSong();
  revealHeroPhoto();
  window.setTimeout(() => {
    veil.hidden = true;
  }, reduceMotion ? 0 : 950);
}

openInvite.addEventListener("click", openInvitation);
musicFab.addEventListener("click", toggleSong);
bgSong.addEventListener("play", () => setMusicUi(true));
bgSong.addEventListener("pause", () => setMusicUi(false));

function spawnPetals() {
  if (reduceMotion) return;
  const field = document.getElementById("petals");
  const count = window.innerWidth < 700 ? 10 : 18;
  for (let i = 0; i < count; i += 1) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${10 + Math.random() * 12}s`;
    petal.style.animationDelay = `${Math.random() * 8}s`;
    petal.style.width = `${8 + Math.random() * 10}px`;
    petal.style.height = `${12 + Math.random() * 12}px`;
    field.appendChild(petal);
  }
}

spawnPetals();

const cursorGlow = document.getElementById("cursorGlow");
window.addEventListener("pointermove", (event) => {
  if (reduceMotion || event.pointerType === "touch") return;
  cursorGlow.classList.add("is-on");
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

const scratchCard = document.getElementById("scratchCard");
const scratchCanvas = document.getElementById("scratchCanvas");
const scratchHint = document.getElementById("scratchHint");
const revealDateBtn = document.getElementById("revealDateBtn");
const scratchCtx = scratchCanvas.getContext("2d", { willReadFrequently: true });
const venueMapUrl = "https://www.google.com/maps?cid=18018614711668999614&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF";
let scratching = false;
let dateRevealed = false;
let scratchStarted = false;
let ignoreCardClick = false;

function paintFoil() {
  const width = scratchCanvas.width;
  const height = scratchCanvas.height;
  const foil = scratchCtx.createLinearGradient(0, 0, width, height);
  foil.addColorStop(0, "#f0d2b0");
  foil.addColorStop(0.22, "#c46a45");
  foil.addColorStop(0.48, "#f6e4cc");
  foil.addColorStop(0.72, "#8d4528");
  foil.addColorStop(1, "#e4c39a");
  scratchCtx.globalCompositeOperation = "source-over";
  scratchCtx.fillStyle = foil;
  scratchCtx.fillRect(0, 0, width, height);

  scratchCtx.fillStyle = "rgba(255, 248, 236, 0.16)";
  for (let i = 0; i < 90; i += 1) {
    scratchCtx.beginPath();
    scratchCtx.arc(Math.random() * width, Math.random() * height, Math.random() * 2.4, 0, Math.PI * 2);
    scratchCtx.fill();
  }

  scratchCtx.fillStyle = "rgba(28, 39, 64, 0.72)";
  scratchCtx.font = `600 ${Math.round(width * 0.045)}px Manrope, sans-serif`;
  scratchCtx.textAlign = "center";
  scratchCtx.fillText("SCRATCH TO REVEAL", width / 2, height / 2 - 8);
  scratchCtx.font = `500 ${Math.round(width * 0.028)}px Manrope, sans-serif`;
  scratchCtx.fillText("THE WEDDING DATE", width / 2, height / 2 + 28);
}

function sizeScratchCanvas() {
  if (dateRevealed) return;
  const rect = scratchCard.getBoundingClientRect();
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  scratchCanvas.width = Math.max(1, Math.round(rect.width * ratio));
  scratchCanvas.height = Math.max(1, Math.round(rect.height * ratio));
  paintFoil();
}

function canvasPoint(event) {
  const rect = scratchCanvas.getBoundingClientRect();
  const source = event.touches ? event.touches[0] : event;
  return {
    x: ((source.clientX - rect.left) / rect.width) * scratchCanvas.width,
    y: ((source.clientY - rect.top) / rect.height) * scratchCanvas.height,
  };
}

let lastScratchCheck = 0;

function scratchAt(event) {
  if (dateRevealed) return;
  const point = canvasPoint(event);
  const radius = Math.max(22, scratchCanvas.width * 0.045);
  scratchCtx.globalCompositeOperation = "destination-out";
  scratchCtx.beginPath();
  scratchCtx.arc(point.x, point.y, radius, 0, Math.PI * 2);
  scratchCtx.fill();
  scratchStarted = true;
  const now = performance.now();
  if (now - lastScratchCheck > 80) {
    lastScratchCheck = now;
    maybeFinishScratch();
  }
}

function scratchedRatio() {
  const { data } = scratchCtx.getImageData(0, 0, scratchCanvas.width, scratchCanvas.height);
  let cleared = 0;
  const step = 16;
  for (let i = 3; i < data.length; i += 4 * step) {
    if (data[i] < 40) cleared += 1;
  }
  return cleared / (data.length / (4 * step));
}

function openVenueMap() {
  window.open(venueMapUrl, "_blank", "noopener,noreferrer");
}

function revealDate() {
  if (dateRevealed) return;
  dateRevealed = true;
  ignoreCardClick = true;
  scratchCard.classList.add("is-revealed");
  scratchCard.setAttribute("role", "link");
  scratchCard.setAttribute("tabindex", "0");
  scratchCard.setAttribute("aria-label", "Open directions to Kalaignar Arivalayam in Google Maps");
  document.body.classList.add("date-revealed");
  if (heroDate) heroDate.textContent = "19 · 20 January 2027";
  scratchHint.textContent = "Tap the card for directions";
  revealDateBtn.hidden = true;
  window.setTimeout(() => {
    ignoreCardClick = false;
  }, 450);
}

function maybeFinishScratch() {
  if (!scratchStarted || dateRevealed) return;
  if (scratchedRatio() >= 0.05) revealDate();
}

function startScratch(event) {
  scratching = true;
  scratchAt(event);
}

function moveScratch(event) {
  if (!scratching) return;
  event.preventDefault();
  scratchAt(event);
}

function endScratch() {
  if (!scratching) return;
  scratching = false;
  maybeFinishScratch();
}

scratchCanvas.addEventListener("pointerdown", (event) => {
  scratchCanvas.setPointerCapture(event.pointerId);
  startScratch(event);
});
scratchCanvas.addEventListener("pointermove", moveScratch);
scratchCanvas.addEventListener("pointerup", endScratch);
scratchCanvas.addEventListener("pointercancel", endScratch);
revealDateBtn.addEventListener("click", revealDate);

scratchCard.addEventListener("click", () => {
  if (!dateRevealed || ignoreCardClick) return;
  openVenueMap();
});

scratchCard.addEventListener("keydown", (event) => {
  if (!dateRevealed) return;
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openVenueMap();
  }
});

sizeScratchCanvas();
window.addEventListener("resize", () => {
  if (!scratchStarted) sizeScratchCanvas();
});

const watchTargets = document.querySelectorAll(".panel, .close, .reveal-photo");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
  );
  watchTargets.forEach((target) => observer.observe(target));
} else {
  watchTargets.forEach((target) => target.classList.add("is-in"));
}

if (reduceMotion) {
  document.body.classList.add("photo-revealed");
}
