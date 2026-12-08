/*To update tree and bg acc to the time*/
     
     function updateDayNightTheme() {
  const currentHour = new Date().getHours(); // 0 to 23
  const isDaytime = currentHour >= 6 && currentHour < 18; // 6:00 AM to 5:59 PM

  const treeImg = document.getElementById("christmas-tree");

  if (isDaytime) {
    // Daytime (6 AM - 6 PM)
    document.body.classList.add("day-bg");
    document.body.classList.remove("night-bg");

    if (treeImg) {
      treeImg.src = "./Images&Icons/Day_TreeImage.png.";
    }
  } else {
    // Nighttime (6 PM - 6 AM)
    document.body.classList.add("night-bg");
    document.body.classList.remove("day-bg");

    if (treeImg) {
      treeImg.src = "./Images&Icons/Night_TreeImage.png"; 
    }
  }
}

// Run right when the page loads
updateDayNightTheme();

// Check every minute so it switches automatically if left open past 6 AM or 6 PM
setInterval(updateDayNightTheme, 60000);

/* Background Christmas Music */
const bgMusic = document.getElementById("bg-music");
const musicToggleBtn = document.getElementById("music-toggle-btn");

bgMusic.volume = 0.25; // Soft 25% background volume
let isPlaying = false;

function toggleMusic() {
  if (isPlaying) {
    bgMusic.pause();
    musicToggleBtn.textContent = "🔇 Music Off";
    isPlaying = false;
  } else {
    bgMusic.play().then(() => {
      musicToggleBtn.textContent = "🎵 Music On";
      isPlaying = true;
    }).catch(() => {
      // Browser prevented autoplay before user interaction
    });
  }
}

// Toggle when clicking the header music button
musicToggleBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  toggleMusic();
});

// Start soft music automatically on the user's very first click anywhere on the page
document.addEventListener("click", function startMusicOnce() {
  if (!isPlaying) {
    bgMusic.play().then(() => {
      musicToggleBtn.textContent = "🎵 Music On";
      isPlaying = true;
    }).catch(() => {});
  }
  document.removeEventListener("click", startMusicOnce);
});

/*Announcment Button */
const announcementBtn = document.getElementById("announcement-btn");
const announcementModal = document.getElementById("announcement-modal");
const closeAnnouncementBtn = document.getElementById("close-announcement");

// Open popup when bell/announcement button is clicked
announcementBtn.addEventListener("click", () => {
  announcementModal.classList.remove("hidden");
});

// Close popup when clicking the X button
closeAnnouncementBtn.addEventListener("click", () => {
  announcementModal.classList.add("hidden");
});

// Close popup when clicking outside the wooden board
announcementModal.addEventListener("click", (event) => {
  if (event.target === announcementModal) {
    announcementModal.classList.add("hidden");
  }
});

// Close popup when pressing Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !announcementModal.classList.contains("hidden")) {
    announcementModal.classList.add("hidden");
  }
});

//Day Counter//
const dayCounterBtn = document.getElementById("daycounter-btn");
const dayCounterPanel = document.getElementById("daycounter-panel");

// 1. Toggle panel open/close when clicking the Day Counter clock button
dayCounterBtn.addEventListener("click", (e) => {
  e.stopPropagation(); // Prevents immediate closing
  dayCounterPanel.classList.toggle("hidden");
});

// Close when clicking anywhere else on the screen
document.addEventListener("click", (e) => {
  if (!dayCounterPanel.contains(e.target) && !dayCounterBtn.contains(e.target)) {
    dayCounterPanel.classList.add("hidden");
  }
});

// 2. Countdown Controller (Set to null for 00:00:00 now; add a date string later!)
// Example for later: const TARGET_CONTEST_TIME = "2026-12-14T10:00:00";
const TARGET_CONTEST_TIME = null; 
const CURRENT_DAY_TEXT = "Day 1"; // Easily change to "Day 2", "Day 3", etc.

document.getElementById("day-label").textContent = CURRENT_DAY_TEXT;

function updateCountdown() {
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-mins");
  const secsEl = document.getElementById("cd-secs");

  if (!TARGET_CONTEST_TIME) {
    hoursEl.textContent = "00";
    minsEl.textContent = "00";
    secsEl.textContent = "00";
    return;
  }

  const now = new Date().getTime();
  const distance = new Date(TARGET_CONTEST_TIME).getTime() - now;

  if (distance <= 0) {
    hoursEl.textContent = "00";
    minsEl.textContent = "00";
    secsEl.textContent = "00";
    return;
  }

  const hours = Math.floor(distance / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Pads single digits with a leading zero (e.g., 9 -> "09")
  hoursEl.textContent = String(hours).padStart(2, "0");
  minsEl.textContent = String(minutes).padStart(2, "0");
  secsEl.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* Rulebook Button */
const rulebookBtn = document.getElementById("rulebook-btn");
const rulebookModal = document.getElementById("rulebook-modal");
const closeRulebookBtn = document.getElementById("close-rulebook");

// Open Rulebook popup when book button is clicked
rulebookBtn.addEventListener("click", () => {
  rulebookModal.classList.remove("hidden");
});

// Close Rulebook popup when clicking the X image button
closeRulebookBtn.addEventListener("click", () => {
  rulebookModal.classList.add("hidden");
});

// Close Rulebook popup when clicking outside the parchment scroll
rulebookModal.addEventListener("click", (event) => {
  if (event.target === rulebookModal) {
    rulebookModal.classList.add("hidden");
  }
});

// Close Rulebook popup when pressing Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !rulebookModal.classList.contains("hidden")) {
    rulebookModal.classList.add("hidden");
  }
});
