/* =====================================================
   ✏️  EDIT EVERYTHING HERE  (the rest of the file is the engine)
   ===================================================== */
const CONFIG = {
  her: "Strong Woman",
  me: "Reginald",
  startDate: "2024-12-02T00:00:00",   // the day it began (counter starts here)
  dateDisplay: "02.12.2026",          // shown on the anniversary section
  music: "assets/music/our-song.mp3", // add your file here (see README)

  welcomeTitle: "Hey, Strong Woman! ❤️",
  anniversaryTitle: "Happy 2nd Anniversary, My Strong Woman! ❤️",
  anniversaryMessage: "Two years, countless memories, endless laughter and a love that means more to me than words can explain. Every moment with you has become a beautiful part of my story. Thank you for being you, for loving me and for making life more special. If I had to choose all over again, I’d still choose you. Here’s to us, to everything we’ve been through and to all the beautiful moments still waiting for us.",

  // Timeline: edit the "when" and "text" for each milestone.
  timeline: [
    { title: "The day we met", when: "[09.04.2024]", text: "[it all started with a birthday wish.]" },
    { title: "The beginning of our relationship", when: "02.12.2024", text: "[When you where mobing.]" },
    { title: "Our favourite memories", when: "[02.12.2025]", text: "[Let me just say last years today.]" },
    { title: "Our happiest moments", when: "[evryday]", text: "[everytime with you has a happy moment.]" },
    { title: "Challenges we overcame together", when: "[]", text: "[A whole lot .]" },
    { title: "Today: Two years of loving each other", when: "02.12.2026", text: "Two years in, and I’d still choose you, Strong Woman." }
  ],

  // Gallery: photos are in assets/images/. Swap a file or edit the caption.
  photos: [
    { src: "assets/images/photo-09.jpg", caption: "My Strong Woman ❤️" },
    { src: "assets/images/photo-11.jpg", caption: "Two little hearts, one big love" },
    { src: "assets/images/photo-04.jpg", caption: "Roses for my rose" },
    { src: "assets/images/photo-01.jpg", caption: "Just us, close" },
    { src: "assets/images/photo-05.jpg", caption: "Smiles that make my day" },
    { src: "assets/images/photo-10.jpg", caption: "Every time, yes, every time" },
    { src: "assets/images/photo-03.jpg", caption: "Held by you" },
    { src: "assets/images/photo-06.jpg", caption: "Reggie, number 7 ❤️" },
    { src: "assets/images/photo-08.jpg", caption: "Together in the quiet" },
    { src: "assets/images/photo-02.jpg", caption: "Little marks, big feelings" },
    { src: "assets/images/photo-07.jpg", caption: "Me, thinking of you" }
  ],

  reasons: [
    "Your beautiful smile", "The way you make me happy", "Your personality",
    "How you make ordinary moments special", "The way you care", "Your beautiful heart",
    "The memories we create", "How comfortable I feel around you",
    "The happiness you bring into my life", "Simply because you’re YOU"
  ],

  letter: [
    "My Strong Woman,",
    "I don’t know if I’ll ever find the perfect words to explain just how much you mean to me. These two years have given me memories I will always treasure.",
    "We’ve laughed, learned, grown and experienced so many things together. I know we’re not perfect, but I wouldn’t trade what we have for anything.",
    "Thank you for being part of my life. Thank you for the love, the patience, the happiness and even the little moments that might seem ordinary but mean so much to me.",
    "I hope we continue growing together, supporting each other and creating memories worth looking back on.",
    "If there’s one thing I want you to remember, it’s this: I am grateful for you, I appreciate you and I will keep choosing you.",
    "Happy 2nd Anniversary, baby."
  ],
  letterSign: "Forever yours, Reginald. ❤️",

  future: [["🧭","More adventures"],["😂","More laughter"],["📸","More memories"],["🌠","More dreams"],["🎂","More anniversaries"],["💞","More love"]],
  futureEnd: "Two years down, forever to go. ❤️",

  finalIntro: "One Last Thing, My Love…",
  finalMessage: "If I could go back to the beginning and live these two years all over again, I’d still choose you. Every single time.",
  finalLove: "I LOVE YOU, BABY! ❤️",
  finalSign: "Forever yours, Reginald. ❤️"
};
/* ===================== ENGINE ===================== */
const $ = id => document.getElementById(id);
const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

// Fill text
$("wTitle").textContent = CONFIG.welcomeTitle;
$("sTitle").textContent = CONFIG.anniversaryTitle;
$("dateBig").textContent = CONFIG.dateDisplay;
$("sMsg").textContent = CONFIG.anniversaryMessage;
$("futEnd").textContent = CONFIG.futureEnd;
$("fMsg").textContent = CONFIG.finalMessage;
document.querySelector("#final .eyebrow").textContent = CONFIG.finalIntro;
$("iLove").textContent = CONFIG.finalLove;
$("sign").textContent = CONFIG.finalSign;

// Timeline (tap to open)
$("tl").innerHTML = CONFIG.timeline.map(t =>
  `<li class="rv"><div class="card"><div class="when">${esc(t.when)}</div><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p></div></li>`).join("");
$("tl").querySelectorAll("li").forEach((li, i, all) => {
  li.onclick = () => li.classList.toggle("open");
  if (i === all.length - 1) li.classList.add("open");
});

// Gallery + lightbox
$("grid").innerHTML = CONFIG.photos.map((p, i) =>
  `<figure class="ph rv" data-i="${i}"><img src="${esc(p.src)}" alt="${esc(p.caption)}" loading="lazy"><p>${esc(p.caption)}</p></figure>`).join("");
let cur = 0;
const lb = $("lb");
function show(i) {
  cur = (i + CONFIG.photos.length) % CONFIG.photos.length;
  $("lbImg").src = CONFIG.photos[cur].src;
  $("lbCap").textContent = CONFIG.photos[cur].caption;
  lb.hidden = false;
}
$("grid").onclick = e => { const f = e.target.closest(".ph"); if (f) show(+f.dataset.i); };
$("lbX").onclick = () => lb.hidden = true;
$("lbP").onclick = () => show(cur - 1);
$("lbN").onclick = () => show(cur + 1);
lb.onclick = e => { if (e.target === lb) lb.hidden = true; };
addEventListener("keydown", e => {
  if (lb.hidden) return;
  if (e.key === "Escape") lb.hidden = true;
  if (e.key === "ArrowLeft") show(cur - 1);
  if (e.key === "ArrowRight") show(cur + 1);
});
let sx = 0;
lb.addEventListener("touchstart", e => sx = e.touches[0].clientX, { passive: true });
lb.addEventListener("touchend", e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) show(cur + (d < 0 ? 1 : -1)); });

// Reason cards
$("cards").innerHTML = CONFIG.reasons.map((r, i) =>
  `<button class="rc rv"><i><u class="f"><span>${i + 1}<small>TAP ME ❤</small></span></u><u class="b">${esc(r)}</u></i></button>`).join("");
$("cards").onclick = e => { const c = e.target.closest(".rc"); if (c) { c.classList.toggle("flip"); burst(e.clientX, e.clientY); } };

// Letter
$("ltxt").innerHTML = CONFIG.letter.map(p => `<p>${esc(p)}</p>`).join("") + `<p class="sg">${esc(CONFIG.letterSign)}</p>`;
const env = $("env");
const toggleEnv = () => { env.classList.toggle("open"); if (env.classList.contains("open")) setTimeout(() => env.scrollIntoView({ behavior: "smooth", block: "center" }), 300); };
env.onclick = toggleEnv;
env.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleEnv(); } };

// Future
$("fut").innerHTML = CONFIG.future.map(f => `<div class="rv"><span>${f[0]}</span>${esc(f[1])}</div>`).join("");

// Counter: calendar years/months/days + live hours/min/sec
const start = new Date(CONFIG.startDate);
function tick() {
  const n = new Date();
  let y = n.getFullYear() - start.getFullYear(), m = n.getMonth() - start.getMonth();
  let anchor = new Date(start); anchor.setFullYear(start.getFullYear() + y, start.getMonth() + m);
  if (anchor > n) { m--; if (m < 0) { m += 12; y--; } anchor = new Date(start); anchor.setFullYear(start.getFullYear() + y, start.getMonth() + m); }
  let diff = Math.max(0, Math.floor((n - anchor) / 1000));
  const d = Math.floor(diff / 86400), h = Math.floor(diff % 86400 / 3600), mi = Math.floor(diff % 3600 / 60), s = diff % 60;
  const cell = (v, l) => `<div><b>${v}</b><span>${l}</span></div>`;
  $("counter").innerHTML = cell(y, "years") + cell(m, "months") + cell(d, "days") + cell(h, "hours") + cell(mi, "minutes") + cell(s, "seconds");
}
tick(); setInterval(tick, 1000);

// Floating hearts (kept light for mobile)
const hs = $("hearts"), glyphs = ["❤", "💗", "💕", "♡"];
for (let i = 0; i < 16; i++) {
  const h = document.createElement("span");
  h.className = "fh"; h.textContent = glyphs[i % 4];
  h.style.cssText = `left:${Math.random() * 100}%;font-size:${12 + Math.random() * 22}px;animation-duration:${9 + Math.random() * 9}s;animation-delay:${-Math.random() * 14}s`;
  hs.appendChild(h);
}
function burst(x, y) {
  for (let i = 0; i < 6; i++) {
    const s = document.createElement("span");
    s.className = "spark"; s.textContent = "❤";
    s.style.left = x + (Math.random() * 60 - 30) + "px"; s.style.top = y + (Math.random() * 30 - 15) + "px";
    document.body.appendChild(s); setTimeout(() => s.remove(), 900);
  }
}
let last = 0;
if (matchMedia("(hover:hover)").matches) addEventListener("mousemove", e => {
  const t = Date.now(); if (t - last < 90) return; last = t;
  const s = document.createElement("span"); s.className = "spark"; s.textContent = "❤";
  s.style.left = e.clientX + "px"; s.style.top = e.clientY + "px";
  document.body.appendChild(s); setTimeout(() => s.remove(), 900);
});
$("bigHeart").onclick = e => burst(e.clientX, e.clientY);

// Scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
function watch() { document.querySelectorAll("#main .sec > *, .rv").forEach(el => { if (!el.classList.contains("rv")) el.classList.add("rv"); io.observe(el); }); }

// Music (OFF by default)
const audio = new Audio(CONFIG.music); audio.loop = true;
$("music").onclick = () => {
  if (audio.paused) audio.play().then(() => $("music").classList.add("on")).catch(() => alert("Add your song at " + CONFIG.music + " (see README)."));
  else { audio.pause(); $("music").classList.remove("on"); }
};

// Welcome → main
$("open").onclick = e => {
  burst(e.clientX, e.clientY);
  $("main").hidden = false; watch();
  $("welcome").classList.add("out");
  document.body.classList.remove("locked");
  setTimeout(() => { $("welcome").style.display = "none"; scrollTo(0, 0); }, 1000);
};
addEventListener("load", () => setTimeout(() => $("loader").classList.add("gone"), 900));
