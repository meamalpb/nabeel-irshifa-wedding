// ============================================================
//  Wedding details — edit here
// ============================================================
// Wedding date: 20 January 2027, 11:00 AM India Standard Time
const weddingDate = new Date("2027-01-20T11:00:00+05:30");

// Family WhatsApp number in international format, without + or spaces
// (India: 91XXXXXXXXXX). Wishes and "Contact Us" use this number.
const WHATSAPP_NUMBER = "ADD_WHATSAPP_NUMBER";

const COUPLE = "Mohammed Irfan & Fathima Shahza MK";
// ============================================================

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasNumber = /^\d{8,15}$/.test(WHATSAPP_NUMBER);

// ---------- decorative leafy sprig (drawn once, reused) ----------
function sprigSVG() {
  const leaf = (x, y, rot, s = 1) =>
    `<path transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" d="M0 0C6-6 16-7 24-2C16 3 6 4 0 0Z" fill="currentColor" fill-opacity=".22" stroke="currentColor" stroke-width=".8"/>`;
  const berry = (x, y, r = 2.2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" fill-opacity=".55"/>`;
  return `<svg viewBox="0 0 120 120" aria-hidden="true">
    <path d="M2 2C30 18 52 40 70 72C78 86 84 100 88 116" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/>
    <path d="M2 2C22 10 44 12 66 8M30 24C44 30 58 30 72 26M48 52C50 66 46 80 38 92" fill="none" stroke="currentColor" stroke-width=".8" stroke-linecap="round" opacity=".8"/>
    ${leaf(14, 9, 18)}${leaf(26, 17, -14, .9)}${leaf(40, 30, 30)}${leaf(52, 44, -8, .85)}
    ${leaf(60, 56, 52, .9)}${leaf(70, 74, 70, .8)}${leaf(78, 92, 62, .7)}
    ${leaf(44, 11, -10, .75)}${leaf(56, 27, 12, .7)}${leaf(47, 66, 110, .7)}${leaf(42, 82, 118, .6)}
    ${berry(66, 8)}${berry(72, 26, 2)}${berry(38, 92, 2)}${berry(88, 114, 1.8)}
  </svg>`;
}
const sprig = sprigSVG();

// ---------- cover doors: each door holds the full artwork, clipped to its half ----------
const artTpl = $("#coverArt");
["#doorL", "#doorR"].forEach(id => $(id).append(artTpl.content.cloneNode(true)));
$$("[data-sprig]").forEach(el => (el.innerHTML = sprig));

// ---------- music ----------
const audio = $("#weddingAudio");
const musicBtn = $("#musicBtn");
const ICON_OFF = `<svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/><path d="M3 3l18 18"/></svg>`;
const ICON_ON = `<svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>`;
function setMusicUI(on) {
  musicBtn.innerHTML = on ? ICON_ON : ICON_OFF;
  musicBtn.setAttribute("aria-pressed", String(on));
  musicBtn.setAttribute("aria-label", on ? "Pause wedding nasheed" : "Play wedding nasheed");
}
async function playMusic() {
  try { await audio.play(); setMusicUI(true); }
  catch (e) { setMusicUI(false); console.warn("Could not play wedding_nasheed.mp3", e); }
}
setMusicUI(false);
musicBtn.addEventListener("click", () => (audio.paused ? playMusic() : (audio.pause(), setMusicUI(false))));

// ---------- opening the card ----------
const card = $("#card");
const cover = $("#cover");
const main = $("#main");
let opened = false;

card.addEventListener("click", () => {
  if (opened) return;
  opened = true;
  card.classList.add("open");
  playMusic(); // the tap counts as a user gesture, so the nasheed may start
  const wait = reduceMotion ? 50 : 1500;
  setTimeout(() => {
    cover.classList.add("leaving");
    document.body.classList.remove("locked");
    main.classList.add("show");
    musicBtn.classList.add("show");
    window.scrollTo(0, 0);
    startPetals();
    revealVisible();
    setTimeout(() => cover.remove(), 1000);
  }, wait);
});

// ---------- reveal on scroll ----------
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
function revealVisible() { $$(".rv").forEach(el => io.observe(el)); }

// ---------- reading progress bar ----------
const bar = $("#progress");
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
}, { passive: true });

// ---------- countdown ----------
const units = ["days", "hours", "minutes", "seconds"].map(id => $("#" + id));
function updateCountdown() {
  const diff = weddingDate - Date.now();
  if (diff <= 0) {
    $("#countdownBlock .countdown").remove();
    $("#countdownBlock .until").textContent = "Alhamdulillah — the big day is here. Thank you for celebrating with us.";
    clearInterval(timer);
    return;
  }
  const v = [
    Math.floor(diff / 86400000),
    Math.floor((diff % 86400000) / 3600000),
    Math.floor((diff % 3600000) / 60000),
    Math.floor((diff % 60000) / 1000)
  ];
  units.forEach((el, i) => {
    const text = String(v[i]).padStart(i === 0 ? 3 : 2, "0");
    if (el.textContent !== text) {
      el.textContent = text;
      if (!reduceMotion) { el.classList.remove("tick"); void el.offsetWidth; el.classList.add("tick"); }
    }
  });
}
const timer = setInterval(updateCountdown, 1000);
updateCountdown();

// ---------- add to calendar (.ics generated in the browser) ----------
$("#calendarBtn").addEventListener("click", () => {
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Irfan & Shahza Wedding//EN", "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    "UID:irfan-shahza-wedding-20270120@invitation",
    "DTSTAMP:20261201T000000Z",
    "DTSTART:20270120T053000Z",
    "DTEND:20270120T090000Z",
    "SUMMARY:Wedding celebration - Mohammed Irfan & Fathima Shahza",
    "LOCATION:Hayath Convention Center\\, Cherummuku\\, Kerala",
    "DESCRIPTION:Wedding celebration of Mohammed Irfan and Fathima Shahza MK.",
    "END:VEVENT", "END:VCALENDAR"
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: "irfan-shahza-wedding.ics" });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast("Calendar invite downloaded");
});

// ---------- WhatsApp: wishes + contact ----------
const waLink = text => `https://wa.me/${hasNumber ? WHATSAPP_NUMBER : ""}?text=${encodeURIComponent(text)}`;

$("#wishForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#guestName").value.trim();
  const wish = $("#guestWish").value.trim();
  if (!name || !wish) return;
  const message = `Wedding wishes for ${COUPLE}\n\nFrom: ${name}\n\n${wish}`;
  window.open(waLink(message), "_blank", "noopener,noreferrer");
});

if (hasNumber) {
  $("#contactBlock").hidden = false;
  $("#contactBtn").href = waLink(`Assalamu alaikum! I have a question about the wedding of ${COUPLE}.`);
}

// ---------- share ----------
$("#shareBtn").addEventListener("click", async () => {
  const data = {
    title: "Mohammed Irfan & Fathima Shahza · Wedding Invitation",
    text: "You are warmly invited to the wedding of Mohammed Irfan & Fathima Shahza — Wednesday, 20 January 2027.",
    url: location.href
  };
  try {
    if (navigator.share) { await navigator.share(data); return; }
    await navigator.clipboard.writeText(location.href);
    toast("Invitation link copied");
  } catch (err) {
    if (err && err.name !== "AbortError") toast("Couldn't share — please copy the link from your browser");
  }
});

// ---------- toast ----------
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

// ---------- falling petals ----------
function startPetals() {
  if (reduceMotion) return;
  const c = $("#petals"), ctx = c.getContext("2d");
  const colors = ["#9cc7c1", "#bcdad5", "#7fb3ac", "#d9c9a8"];
  let w, h, dpr;
  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = c.width = innerWidth * dpr; h = c.height = innerHeight * dpr;
  };
  resize(); addEventListener("resize", resize);
  const make = (top) => ({
    x: Math.random() * w, y: top ? -20 * dpr : Math.random() * h * -1,
    r: (5 + Math.random() * 6) * dpr, a: Math.random() * Math.PI * 2,
    vy: (0.5 + Math.random() * 0.8) * dpr, vx: (Math.random() - 0.5) * 0.6 * dpr,
    spin: (Math.random() - 0.5) * 0.04, sway: Math.random() * Math.PI * 2,
    color: colors[(Math.random() * colors.length) | 0]
  });
  let petals = Array.from({ length: 34 }, () => make(false));
  const started = performance.now();
  (function frame(now) {
    ctx.clearRect(0, 0, w, h);
    const burst = now - started < 9000;   // a gentle shower after opening, then it thins out
    petals.forEach(p => {
      p.sway += 0.02; p.a += p.spin;
      p.x += p.vx + Math.sin(p.sway) * 0.6 * dpr; p.y += p.vy;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a);
      ctx.fillStyle = p.color; ctx.globalAlpha = 0.75;
      ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });
    petals = petals.filter(p => p.y < h + 30 * dpr);
    if (burst ? petals.length < 34 : petals.length < 8 && Math.random() < 0.02) petals.push(make(true));
    requestAnimationFrame(frame);
  })(started);
}
