const receptionStart = new Date("2027-01-19T18:30:00+05:30");

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function pad(value) {
  return String(value).padStart(2, "0");
}

function tick() {
  const diff = receptionStart.getTime() - Date.now();

  if (diff <= 0) {
    daysEl.textContent = "0";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    return;
  }

  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  daysEl.textContent = String(days);
  hoursEl.textContent = pad(hours);
  minutesEl.textContent = pad(minutes);
  secondsEl.textContent = pad(seconds);
}

tick();
setInterval(tick, 1000);

const loveBtn = document.getElementById("loveBtn");
const loveReply = document.getElementById("loveReply");
loveBtn.addEventListener("click", () => {
  loveReply.hidden = false;
  loveBtn.textContent = "Said it back";
});

const sapBtn = document.getElementById("sapBtn");
const sapReply = document.getElementById("sapReply");
sapBtn.addEventListener("click", () => {
  sapReply.hidden = false;
  sapBtn.textContent = "Saptacha";
});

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
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.hidden = true;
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

bgSong.volume = 0.55;

function setMusicUi(playing) {
  document.body.classList.toggle("music-on", playing);
  musicFab.setAttribute("aria-pressed", playing ? "true" : "false");
  musicFab.querySelector(".music-fab-label").textContent = playing ? "Pause" : "Song";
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

function openInvitation() {
  veil.hidden = true;
  document.body.classList.remove("invite-locked");
  playSong();
}

openInvite.addEventListener("click", openInvitation);
musicFab.addEventListener("click", toggleSong);
bgSong.addEventListener("play", () => setMusicUi(true));
bgSong.addEventListener("pause", () => setMusicUi(false));
