/*To update tree and bg acc to the time*/

function updateDayNightTheme() {
  const currentHour = new Date().getHours(); // 0 to 23
  const isDaytime = currentHour >= 6 && currentHour < 18; // 6:00 AM to 5:59 PM

  const frame = document.querySelector(".app-frame");
  const treeImg = document.getElementById("christmas-tree");
  const themeTarget = frame || document.body;

  if (isDaytime) {
    // Daytime (6 AM - 6 PM)
    themeTarget.classList.add("day-bg");
    themeTarget.classList.remove("night-bg");

    if (treeImg) {
      treeImg.src = "./Images&Icons/Day_TreeImage.png";
    }
  } else {
    // Nighttime (6 PM - 6 AM)
    themeTarget.classList.add("night-bg");
    themeTarget.classList.remove("day-bg");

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

// Default state: music is OFF until the user clicks the music button
let isPlaying = false;
bgMusic.pause();
musicToggleBtn.textContent = "🔇 Music Off";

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

/* Seen-state helpers for notification dots */
function markSeen(key, dotEl) {
  try {
    localStorage.setItem(key, "1");
  } catch (e) {
    // Ignore storage errors (private mode/restricted storage)
  }
  if (dotEl) dotEl.classList.add("hidden");
}

function syncNotifDot(key, dotEl) {
  if (!dotEl) return;
  try {
    if (localStorage.getItem(key) === "1") {
      dotEl.classList.add("hidden");
    }
  } catch (e) {
    // Ignore storage errors
  }
}

const dayCounterDot = document.getElementById("daycounter-dot");
const rulebookDot = document.getElementById("rulebook-dot");
const announcementDot = document.getElementById("announcement-dot");

syncNotifDot("mq_seen_daycounter", dayCounterDot);
syncNotifDot("mq_seen_rulebook", rulebookDot);
syncNotifDot("mq_seen_announcements", announcementDot);

/*Announcment Button */
const announcementBtn = document.getElementById("announcement-btn");
const announcementModal = document.getElementById("announcement-modal");
const closeAnnouncementBtn = document.getElementById("close-announcement");

// Open popup when bell/announcement button is clicked
announcementBtn.addEventListener("click", () => {
  announcementModal.classList.remove("hidden");
  markSeen("mq_seen_announcements", announcementDot);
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

// The Day Counter is locked until the contest starts.
// Flip this to true (or remove the `disabled` attribute in index.html) to enable it.
const DAYCOUNTER_ENABLED = true;
dayCounterBtn.disabled = !DAYCOUNTER_ENABLED;

// 1. Toggle panel open/close when clicking the Day Counter clock button
dayCounterBtn.addEventListener("click", (e) => {
  if (dayCounterBtn.disabled) return;
  e.stopPropagation(); // Prevents immediate closing
  dayCounterPanel.classList.toggle("hidden");
  if (!dayCounterPanel.classList.contains("hidden")) {
    markSeen("mq_seen_daycounter", dayCounterDot);
  }
});

// Close when clicking anywhere else on the screen
document.addEventListener("click", (e) => {
  if (!dayCounterPanel.contains(e.target) && !dayCounterBtn.contains(e.target)) {
    dayCounterPanel.classList.add("hidden");
  }
});

// 2. Countdown Controller (Set to null for 00:00:00 now; add a date string later!)
// Example for later: const TARGET_CONTEST_TIME = "2026-12-14T10:00:00";
const TARGET_CONTEST_TIME = "2026-12-13T15:00:00+05:30"; // Registration deadline (Sunday, 3:00 PM IST)
const CURRENT_DAY_TEXT = "REGISTRATION<br>ENDS IN"; // Easily change to "DAY 2", "DAY 3", etc.

document.getElementById("day-label").innerHTML = CURRENT_DAY_TEXT;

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
  markSeen("mq_seen_rulebook", rulebookDot);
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

/* Event notification banner */
const eventBanner = document.getElementById("event-banner");
const eventBannerMessage = document.getElementById("event-banner-message");
const eventBannerFill = document.getElementById("event-banner-progress-fill");

function getCurrentEventMessage() {
  const now = Date.now();
  const target = new Date(TARGET_CONTEST_TIME).getTime();
  const diffMs = Math.max(0, target - now);
  const totalHours = Math.floor(diffMs / (1000 * 60 * 60));

  if (diffMs <= 0) {
    return "REGISTRATION HAS ENDED";
  }
  if (totalHours <= 1) {
    return "REGISTRATION ENDS IN APPROXIMATELY 1 HOUR";
  }
  return `REGISTRATION ENDS IN APPROXIMATELY ${totalHours} HOURS`;
}

function showEventBanner() {
  if (!eventBanner || !eventBannerMessage || !eventBannerFill) return;

  eventBannerMessage.textContent = getCurrentEventMessage();
  eventBanner.classList.remove("hidden", "fade-out");
  eventBannerFill.style.transition = "none";
  eventBannerFill.style.width = "0%";

  // Fill bar left-to-right over 7 seconds, then dismiss
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      eventBannerFill.style.transition = "width 7s linear";
      eventBannerFill.style.width = "100%";
    });
  });

  window.setTimeout(() => {
    eventBanner.classList.add("fade-out");
    window.setTimeout(() => {
      eventBanner.classList.add("hidden");
      eventBanner.classList.remove("fade-out");
    }, 350);
  }, 7000);
}

/* Loading Screen */
const loadingScreen = document.getElementById("loading-screen");

if (loadingScreen) {
  const MIN_VISIBLE_MS = 1500; // Keep the loading screen visible for at least 1.5s
  const FADE_MS = 450;         // Matches the CSS fade-out (0.4s) plus a small buffer
  const startedAt = performance.now();
  let hasHidden = false;

  function hideLoadingScreen() {
    if (hasHidden) return;
    hasHidden = true;

    loadingScreen.classList.add("hidden");
    window.setTimeout(() => loadingScreen.remove(), FADE_MS);
    showEventBanner();
  }

  function finishLoading() {
    const elapsed = performance.now() - startedAt;
    const remaining = Math.max(0, MIN_VISIBLE_MS - elapsed);
    window.setTimeout(hideLoadingScreen, remaining);
  }

  // Hide once the page (images, music, etc.) has fully loaded
  if (document.readyState === "complete") {
    finishLoading();
  } else {
    window.addEventListener("load", finishLoading, { once: true });
  }

  // Safety net: never let the splash screen get stuck on screen
  window.setTimeout(hideLoadingScreen, 5000);
} else {
  // If loading screen is missing, still show the banner on load
  window.addEventListener("load", showEventBanner, { once: true });
}

/* Stagger the tree bulbs so they twinkle independently instead of in unison */
document.querySelectorAll(".bulb").forEach((bulb, index) => {
  bulb.style.animationDelay = `-${(index * 0.27).toFixed(2)}s`;
});

/* Hide Netlify-injected HUD/badge ("Powered by Netlify") */
(() => {
  const hideStyle = document.createElement("style");
  hideStyle.textContent = `
    netlify-hud,
    [data-netlify-hud],
    [id^="netlify"],
    [class*="netlify"],
    iframe[src*=".netlify/"] {
      display: none !important;
      visibility: hidden !important;
      pointer-events: none !important;
    }
  `;
  document.head.appendChild(hideStyle);

  const isNetlifyNode = (el) => {
    if (!(el instanceof Element)) return false;
    const tag = el.tagName.toLowerCase();
    if (tag.startsWith("netlify")) return true;
    if (tag === "script" && (el.getAttribute("src") || "").includes("/.netlify/scripts/hud")) return true;
    if ((el.id || "").toLowerCase().startsWith("netlify")) return true;
    const cls = typeof el.className === "string" ? el.className.toLowerCase() : "";
    if (cls.includes("netlify")) return true;
    const src = (el.getAttribute("src") || "").toLowerCase();
    if (src.includes("/.netlify/")) return true;
    return false;
  };

  const removeNetlifyNodes = () => {
    document
      .querySelectorAll('script[src*="/.netlify/scripts/hud"], [id^="netlify"], [class*="netlify"], [src*="/.netlify/"]')
      .forEach((el) => el.remove());
    document.querySelectorAll("*").forEach((el) => {
      if (el.tagName.toLowerCase().startsWith("netlify")) el.remove();
    });
  };

  removeNetlifyNodes();

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (!(node instanceof Element)) continue;
        if (isNetlifyNode(node)) {
          node.remove();
          continue;
        }
        node.querySelectorAll?.('script[src*="/.netlify/scripts/hud"], [id^="netlify"], [class*="netlify"], [src*="/.netlify/"]')
          .forEach((el) => el.remove());
        node.querySelectorAll?.("*").forEach((el) => {
          if (el.tagName.toLowerCase().startsWith("netlify")) el.remove();
        });
      }
    }
  });

  observer.observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener("load", () => window.setTimeout(() => observer.disconnect(), 8000));
})();
