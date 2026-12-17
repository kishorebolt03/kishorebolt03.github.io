/* =====================================================================
   CONFIG — edit everything here. The page wires itself up automatically
   from this single object (see `data-config="..."` attributes in the
   HTML). Note: <meta> SEO/social-share tags in <head> are static HTML
   (crawlers for WhatsApp/Instagram/etc. don't run JS), so update those
   separately — see README.md for exactly which lines to change.
   ===================================================================== */
const CONFIG = {
  // ---- Couple ----
  partnerOne: "Abhinavkishore GV",
  partnerTwo: "Niharika SK",

  // ---- Wedding ceremony ----
  // ISO 8601, include a timezone offset so the countdown & calendar
  // links are correct no matter where a guest is viewing from. This is
  // the ceremony start — it's what the live countdown counts down to.
  weddingDateISO: "2027-02-25T10:30:00+05:30",
  ceremonyVenue: "Guruvayur Temple",
  ceremonyCity: "Guruvayur",
  ceremonyCountry: "Kerala, India",
  ceremonyDurationHours: 3,
  ceremonyMapUrl: "https://maps.app.goo.gl/4LCpybqbZTJL6gtk7",

  // ---- Reception (the day after the wedding) ----
  receptionDateISO: "2027-02-26T18:30:00+05:30",
  receptionVenue: "Aarav Wedding Hall",
  receptionCity: "Coimbatore",
  receptionCountry: "Tamil Nadu, India",
  receptionDurationHours: 4,
  receptionMapUrl: "https://maps.app.goo.gl/U5NNy311oq4UJi6X7",

  // ---- A short note to your guests ----
  message:
    "Some journeys begin with a destination, while ours began with a friendship of over two decades, filled with countless memories, laughter and a bond that has blossomed into forever. Pack your smiles, bring your love, and join us as we rejoice our greatest adventure.",

  // ---- Photo ----
  mainPhoto: "assets/couple.webp",
  mainPhotoAlt: "Illustration of Abhinavkishore and Niharika",
};

/* ---- Derived values (computed once, do not edit) ---- */
CONFIG.coupleNames = `${CONFIG.partnerOne} & ${CONFIG.partnerTwo}`;
CONFIG.ceremonyLocationLine = `${CONFIG.ceremonyCity}, ${CONFIG.ceremonyCountry}`;
CONFIG.receptionLocationLine = `${CONFIG.receptionCity}, ${CONFIG.receptionCountry}`;

// Times are always shown in India time (the venues' time zone), so a
// guest abroad sees the same "10:30 AM" that's printed on the invite.
const IST = "Asia/Kolkata";

function formatDate(iso, options) {
  const d = new Date(iso);
  return isNaN(d) ? undefined : d.toLocaleDateString("en-GB", { timeZone: IST, ...options });
}

function formatTime(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return undefined;
  return d
    .toLocaleTimeString("en-US", { timeZone: IST, hour: "numeric", minute: "2-digit", hour12: true })
    .replace(/^0/, "");
}

(function deriveDisplayValues() {
  const w = CONFIG.weddingDateISO;
  const r = CONFIG.receptionDateISO;

  CONFIG.ceremonyTime = formatTime(w);
  CONFIG.receptionTime = formatTime(r);

  CONFIG.ceremonyDateShort = formatDate(w, { day: "numeric", month: "short" });
  CONFIG.receptionDateShort = formatDate(r, { day: "numeric", month: "short" });

  CONFIG.ceremonyDatePass = formatDate(w, { day: "2-digit", month: "short", year: "numeric" })?.toUpperCase();
  CONFIG.receptionDatePass = formatDate(r, { day: "2-digit", month: "short", year: "numeric" })?.toUpperCase();

  const dayW = formatDate(w, { day: "numeric" });
  const dayR = formatDate(r, { day: "numeric" });
  const monthYearW = formatDate(w, { month: "long", year: "numeric" });
  const monthYearR = formatDate(r, { month: "long", year: "numeric" });
  if (dayW && dayR) {
    CONFIG.dateRangeDisplay = (monthYearW === monthYearR
      ? `${dayW} \u2013 ${dayR} ${monthYearW}`
      : `${dayW} ${monthYearW} \u2013 ${dayR} ${monthYearR}`
    ).toUpperCase();
  }
})();

/* =====================================================================
   Apply CONFIG to the DOM via data-config / data-config-href /
   data-config-datetime attributes. This is the single wiring point —
   add a `data-config="someKey"` attribute anywhere in the HTML and it
   will be populated automatically from CONFIG.someKey.
   ===================================================================== */
function applyConfig() {
  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.dataset.config;
    if (CONFIG[key] === undefined) return;
    // Keep a person's initials on the same line as their first name.
    el.textContent = key.startsWith("partner")
      ? CONFIG[key].replace(/ (?=[A-Z]{1,3}$)/, "\u00a0")
      : CONFIG[key];
  });

  document.querySelectorAll("[data-config-href]").forEach((el) => {
    const key = el.dataset.configHref;
    if (CONFIG[key] !== undefined) el.setAttribute("href", CONFIG[key]);
  });

  document.querySelectorAll("[data-config-datetime]").forEach((el) => {
    const key = el.dataset.configDatetime;
    if (CONFIG[key] !== undefined) el.setAttribute("datetime", CONFIG[key]);
  });

  const photo = document.getElementById("main-photo");
  if (photo) {
    photo.src = CONFIG.mainPhoto;
    photo.alt = CONFIG.mainPhotoAlt;
  }

  ["map-link-ceremony", "map-btn-ceremony"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = CONFIG.ceremonyMapUrl;
  });

  ["map-link-reception", "map-btn-reception"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = CONFIG.receptionMapUrl;
  });

  // document title / meta description (best-effort; social-preview
  // crawlers read the static <head> markup, not this)
  document.title = `${CONFIG.coupleNames} — Save the Date`;
}

applyConfig();

/* ---- Footer year ---- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---- Reduced motion preference ---- */
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

/* =====================================================================
   OPENING SCREEN — tap/click/keyboard to open the envelope
   ===================================================================== */
const intro = document.getElementById("intro");
const tapToOpen = document.getElementById("tap-to-open");
const envelope = document.getElementById("envelope");
const invitation = document.getElementById("invitation");

function playSoftChime() {
  if (prefersReducedMotion) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.35);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.06, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);

    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.65);
    osc.onended = () => ctx.close().catch(() => {});
  } catch (err) {
    /* audio is a non-essential enhancement — fail silently */
  }
}

let hasOpened = false;

function openEnvelope() {
  if (hasOpened) return;
  hasOpened = true;

  playSoftChime();
  intro.classList.add("is-opening");

  const revealDelay = prefersReducedMotion ? 0 : 1600;

  window.setTimeout(() => {
    intro.classList.add("is-hidden");
    intro.setAttribute("aria-hidden", "true");
    if (tapToOpen) tapToOpen.setAttribute("tabindex", "-1");

    // Move focus into the invitation for screen-reader & keyboard users
    if (invitation) invitation.focus({ preventScroll: false });
  }, revealDelay);
}

if (tapToOpen) {
  tapToOpen.addEventListener("click", openEnvelope);
}

if (envelope) {
  envelope.addEventListener("click", openEnvelope);
}

/* =====================================================================
   SCROLL REVEAL (fade + slide), respecting reduced motion
   ===================================================================== */
const revealTargets = document.querySelectorAll(".reveal");

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealTargets.forEach((el) => el.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );
  revealTargets.forEach((el) => observer.observe(el));
}

/* =====================================================================
   COUNTDOWN — days / hours / minutes / seconds
   ===================================================================== */
const targetDate = new Date(CONFIG.weddingDateISO).getTime();
const countdownEl = document.getElementById("countdown");

function updateCountdown() {
  const now = Date.now();
  const diff = targetDate - now;

  if (diff <= 0) {
    if (countdownEl) {
      countdownEl.innerHTML = "<p class='countdown__done'>It's today! &#127881;</p>";
    }
    clearInterval(timer);
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  const dayEl = document.getElementById("cd-days");
  const hourEl = document.getElementById("cd-hours");
  const minEl = document.getElementById("cd-mins");
  const secEl = document.getElementById("cd-secs");

  if (dayEl) dayEl.textContent = String(days).padStart(3, "0");
  if (hourEl) hourEl.textContent = String(hours).padStart(2, "0");
  if (minEl) minEl.textContent = String(mins).padStart(2, "0");
  if (secEl) secEl.textContent = String(secs).padStart(2, "0");
}

updateCountdown();
const timer = setInterval(updateCountdown, 1000);

/* =====================================================================
   ADD TO CALENDAR — popover with Google Calendar (one link per event)
   + a single .ics download containing both events
   ===================================================================== */
function pad(num) {
  return String(num).padStart(2, "0");
}

function toUTCStamp(date) {
  return (
    date.getUTCFullYear() +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    "T" +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    "Z"
  );
}

function icsEscape(text) {
  return String(text)
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

function buildEvent(title, startISO, durationHours, venue, locationLine, mapUrl) {
  const start = new Date(startISO);
  const end = new Date(start.getTime() + durationHours * 60 * 60 * 1000);
  return {
    title,
    start,
    end,
    location: `${venue}, ${locationLine}`,
    description: `${title} — ${CONFIG.coupleNames}. Reporting time ${formatTime(startISO)} IST. Map: ${mapUrl}`,
  };
}

const calendarEvents = [
  buildEvent(
    `Wedding: ${CONFIG.coupleNames}`,
    CONFIG.weddingDateISO,
    CONFIG.ceremonyDurationHours,
    CONFIG.ceremonyVenue,
    CONFIG.ceremonyLocationLine,
    CONFIG.ceremonyMapUrl
  ),
  buildEvent(
    `Reception: ${CONFIG.coupleNames}`,
    CONFIG.receptionDateISO,
    CONFIG.receptionDurationHours,
    CONFIG.receptionVenue,
    CONFIG.receptionLocationLine,
    CONFIG.receptionMapUrl
  ),
];

// -- Google Calendar links --
[
  ["google-calendar-wedding", calendarEvents[0]],
  ["google-calendar-reception", calendarEvents[1]],
].forEach(([id, ev]) => {
  const link = document.getElementById(id);
  if (!link) return;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: ev.title,
    dates: `${toUTCStamp(ev.start)}/${toUTCStamp(ev.end)}`,
    details: ev.description,
    location: ev.location,
  });
  link.href = `https://calendar.google.com/calendar/render?${params.toString()}`;
});

// -- .ics download (both events) --
const downloadIcsBtn = document.getElementById("download-ics");
if (downloadIcsBtn) {
  downloadIcsBtn.addEventListener("click", () => {
    const stamp = toUTCStamp(new Date());
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//SaveTheDate//EN"];
    calendarEvents.forEach((ev, i) => {
      lines.push(
        "BEGIN:VEVENT",
        `UID:${Date.now()}-${i}@savethedate`,
        `DTSTAMP:${stamp}`,
        `DTSTART:${toUTCStamp(ev.start)}`,
        `DTEND:${toUTCStamp(ev.end)}`,
        `SUMMARY:${icsEscape(ev.title)}`,
        `LOCATION:${icsEscape(ev.location)}`,
        `DESCRIPTION:${icsEscape(ev.description)}`,
        "END:VEVENT"
      );
    });
    lines.push("END:VCALENDAR");

    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "abhinav-niharika-wedding.ics";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    closeCalendarPopover();
  });
}

// -- Popover open/close behaviour --
const addToCalendarBtn = document.getElementById("add-to-calendar");
const calendarPopover = document.getElementById("calendar-popover");

function openCalendarPopover() {
  if (!calendarPopover || !addToCalendarBtn) return;
  calendarPopover.hidden = false;
  addToCalendarBtn.setAttribute("aria-expanded", "true");
  const firstLink = calendarPopover.querySelector("a, button");
  if (firstLink) firstLink.focus();
}

function closeCalendarPopover() {
  if (!calendarPopover || !addToCalendarBtn) return;
  calendarPopover.hidden = true;
  addToCalendarBtn.setAttribute("aria-expanded", "false");
}

if (addToCalendarBtn) {
  addToCalendarBtn.addEventListener("click", () => {
    const isOpen = calendarPopover && !calendarPopover.hidden;
    if (isOpen) {
      closeCalendarPopover();
    } else {
      openCalendarPopover();
    }
  });
}

document.addEventListener("click", (event) => {
  if (!calendarPopover || calendarPopover.hidden) return;
  const withinMenu =
    event.target.closest(".calendar-menu") !== null;
  if (!withinMenu) closeCalendarPopover();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeCalendarPopover();
    if (addToCalendarBtn && document.activeElement !== addToCalendarBtn) {
      // keep focus predictable after closing via Escape
    }
  }
});

/* =====================================================================
   THEME + PALETTE TOGGLES — dark/light mode and "Elegant"/"Grand"
   palette, persisted via localStorage. The no-FOUC inline script in
   <head> already applies the saved choice to <html> (data-theme /
   data-palette) before first paint; this wires the two switches to
   match & update that state, and keeps the theme-color meta tag (used
   for the mobile browser chrome/status bar) in sync.
   ===================================================================== */
const THEME_STORAGE_KEY = "std-theme";
const PALETTE_STORAGE_KEY = "std-palette";

// Matches the --champagne value for each theme/palette combo in styles.css.
const THEME_COLOR_BY_STATE = {
  "light-elegant": "#f3e6d4",
  "dark-elegant": "#2c241e",
  "light-grand": "#ffe9b8",
  "dark-grand": "#3a1118",
};

const themeToggle = document.getElementById("theme-toggle");
const paletteToggle = document.getElementById("palette-toggle");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

function currentThemeColorKey() {
  const theme =
    document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  const palette =
    document.documentElement.getAttribute("data-palette") === "grand" ? "grand" : "elegant";
  return `${theme}-${palette}`;
}

function updateThemeColorMeta() {
  if (!themeColorMeta) return;
  themeColorMeta.setAttribute(
    "content",
    THEME_COLOR_BY_STATE[currentThemeColorKey()] || THEME_COLOR_BY_STATE["light-elegant"]
  );
}

function persist(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (err) {
    /* localStorage unavailable (privacy mode, etc.) — non-essential, fail silently */
  }
}

// Reflect whatever state the no-FOUC inline script already applied to
// <html> (so the switches render correctly checked/unchecked on load).
if (themeToggle) {
  themeToggle.checked = document.documentElement.getAttribute("data-theme") === "dark";
  themeToggle.addEventListener("change", () => {
    if (themeToggle.checked) {
      document.documentElement.setAttribute("data-theme", "dark");
      persist(THEME_STORAGE_KEY, "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
      persist(THEME_STORAGE_KEY, "light");
    }
    updateThemeColorMeta();
  });
}

if (paletteToggle) {
  paletteToggle.checked = document.documentElement.getAttribute("data-palette") === "grand";
  paletteToggle.addEventListener("change", () => {
    if (paletteToggle.checked) {
      document.documentElement.setAttribute("data-palette", "grand");
      persist(PALETTE_STORAGE_KEY, "grand");
    } else {
      document.documentElement.removeAttribute("data-palette");
      persist(PALETTE_STORAGE_KEY, "elegant");
    }
    updateThemeColorMeta();
  });
}

updateThemeColorMeta();

/* =====================================================================
   SHARE — native share sheet on phones, WhatsApp link as the fallback
   ===================================================================== */
const shareBtn = document.getElementById("share-btn");
if (shareBtn) {
  const shareUrl = "https://kishorebolt03.github.io/save_the_date/";
  const shareText = `${CONFIG.coupleNames} are getting married! Wedding ${CONFIG.ceremonyDatePass}, Reception ${CONFIG.receptionDatePass}.`;

  shareBtn.href = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`;
  shareBtn.target = "_blank";
  shareBtn.rel = "noopener";

  shareBtn.addEventListener("click", (event) => {
    if (!navigator.share) return;
    event.preventDefault();
    navigator.share({ title: document.title, text: shareText, url: shareUrl }).catch(() => {});
  });
}
