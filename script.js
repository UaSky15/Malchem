/* ===== MALCHEM website interactivity ===== */

/* ---------- Full project list (edit here to add new projects) ---------- */
const PROJECTS = [
  ["Upgrade of hollow fibre spinning system, Phase 2: membrane fibre spinning and take-up system", "Petronas Research Sdn Bhd"],
  ["Manpower supply for M&E installation of a chicken feed processing plant", "BNT Solution Sdn Bhd"],
  ["Upgrade of hollow fibre spinning system, Phase 1: dope solution process rig", "Petronas Research Sdn Bhd"],
  ["Membrane Test Rig 2 modification and upgrade: gas cooling double-tube heat exchanger and vacuum gas compressor", "Petronas Research Sdn Bhd"],
  ["Design, supply, installation, testing and commissioning of an automatic back pressure regulator control system", "Petronas Research Sdn Bhd"],
  ["EPCC and training for gelatin processing plant machinery and equipment, Pekan, Pahang", "UMP Green Technology Sdn Bhd"],
  ["Scaffolding manpower supply at Area 3, Package 3 (RAPID, Pengerang)", "Petrovietnam Engineering (M) Sdn Bhd"],
  ["Design, fabrication, installation and commissioning of 3 tanks, a filtration tank and a fluidising & granulating dryer", "Zymeratics Sdn Bhd"],
  ["EPCC and training for a vacuum concentrator plant", "Intran Technologies Sdn Bhd"],
  ["Engineering design of a tea leaf extraction system: extraction, vacuum concentrator, spray dryer and utilities", "Intran Technologies Sdn Bhd"],
  ["Laboratory gas service piping system, Kolej Kemahiran Tinggi MARA Lenggong", "Ace Thermal Engineering"],
  ["Air compressor system with accessories, Kolej Kemahiran Tinggi MARA Lenggong", "Ace Thermal Engineering"],
  ["Supply, installation and commissioning of a kenaf processing machine", "Lembaga Kenaf dan Tembakau Negara (LKTN)"],
  ["Training equipment, building modification, and C&S and M&E upgrade, Kolej Kemahiran Tinggi MARA Lenggong", "Meranti Business Corporation Sdn Bhd / MARA"],
  ["Phase 2: two-step membrane system performance test rig for CO₂ management", "Petronas Research Sdn Bhd"],
  ["Phase 1: design and engineering of a two-step membrane system test rig for CO₂ management", "Petronas Research Sdn Bhd"],
  ["Extraction vessel, concentrator, spray dryer, thermal oil heater, cooling tower, electrical works and air compressor", "HCA Products Sdn Bhd"],
  ["EPCC of a pilot skid-mounted mercury removal unit", "Petronas Technical Services Sdn Bhd"],
  ["Superfine grinding machine", "TPM Biotech Sdn Bhd"],
  ["Semi-refined carrageenan pilot production line", "MARDI Food Technology Research Centre"],
  ["Processing and production equipment at Pusat Biotek Herba, Perlis", "TPM Biotech Sdn Bhd"],
  ["Spray dryer (37 kg/h evaporation rate) for Pusat Biotek Herba", "TPM Biotech Sdn Bhd"],
  ["Complete 10L (2-unit) supercritical fluid extraction (SFE) line", "The Cucurbits Company Sdn Bhd"],
  ["200L extraction vessel pilot plant and concentrator system", "Universiti Malaysia Pahang"],
  ["Dry fruit production machines and equipment, Kompleks Industri & Rekreasi Chini 3", "MIGHT-METEOR Advanced Manufacturing Sdn Bhd"],
  ["GMP pharmaceutical processing and production equipment, Pusat Biotek Herba Phase 2", "Technology Park Malaysia Corporation"],
  ["Supercritical extraction tank for a chemical engineering pilot plant", "CEPP, Universiti Teknologi Malaysia"],
  ["Spray dryer for TPM's Biodiversity Research & Production Center", "Technology Park Malaysia Corporation"],
  ["Multipurpose extraction pilot plant", "Kolej Universiti Kejuruteraan & Teknologi Malaysia"],
  ["Batch & CSTR reactor system", "Kolej Universiti Kejuruteraan & Teknologi Malaysia"],
  ["EPCC of hydroprocessing pilot plant facilities", "Petronas Research & Scientific Sdn Bhd"],
  ["300L fermenter", "International Islamic University Malaysia"],
  ["Biochemical process & metabolic engineering lab: steam boiler, cooling tower, 30L fermenter and utilities piping", "International Islamic University Malaysia"],
  ["Wind tunnel", "International Islamic University Malaysia"],
  ["Steam & solvent extraction systems, thin film evaporator, spray dryer, drying oven, cooling tower, media tanks and rasper grinder", "Tropical Bioessence / Melaka Biotechnology Corporation"],
  ["Solar panel and solar water heater", "International Islamic University Malaysia"],
];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---------- Footer year ---------- */
$("#year").textContent = new Date().getFullYear();

/* ---------- Mobile menu ---------- */
const menuBtn = $("#menuBtn");
menuBtn.addEventListener("click", () => {
  const open = document.body.classList.toggle("menu-open");
  menuBtn.setAttribute("aria-expanded", open);
});
$$("#navLinks a").forEach(a => a.addEventListener("click", () => document.body.classList.remove("menu-open")));

/* ---------- Header shadow, back-to-top, active menu link ---------- */
const header = $("#header"), toTop = $("#toTop");
const sections = $$("section[id]");
function onScroll() {
  const y = window.scrollY;
  header.classList.toggle("scrolled", y > 20);
  toTop.classList.toggle("show", y > 700);
  let current = "";
  sections.forEach(s => { if (y + 120 >= s.offsetTop) current = s.id; });
  $$("#navLinks a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Reveal on scroll + animated counters ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    io.unobserve(e.target);
  });
}, { threshold: 0.12 });
$$(".reveal").forEach(el => io.observe(el));

const countIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    $$(".count", e.target).forEach(el => {
      const to = +el.dataset.to, start = performance.now(), dur = 1400;
      const tick = now => {
        const p = Math.min((now - start) / dur, 1);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    countIO.unobserve(e.target);
  });
}, { threshold: 0.5 });
countIO.observe($("#stats"));

/* ---------- Hero rotating word ---------- */
const words = ["commissioning", "completion", "production"];
let wi = 0;
const typed = $("#typed");
setInterval(() => {
  typed.classList.add("out");
  setTimeout(() => {
    wi = (wi + 1) % words.length;
    typed.textContent = words[wi];
    typed.classList.remove("out");
  }, 350);
}, 3200);

/* ---------- Service tabs ---------- */
$$(".tab").forEach(tab => tab.addEventListener("click", () => {
  $$(".tab").forEach(t => t.classList.toggle("active", t === tab));
  $$(".panel").forEach(p => p.classList.toggle("active", p.id === "tab-" + tab.dataset.tab));
}));

/* ---------- Project filter ---------- */
$$(".filter").forEach(btn => btn.addEventListener("click", () => {
  $$(".filter").forEach(b => b.classList.toggle("active", b === btn));
  const f = btn.dataset.filter;
  $$(".project").forEach(p => {
    const show = f === "all" || p.dataset.cat.split(" ").includes(f);
    p.classList.toggle("hide", !show);
  });
}));

/* ---------- Popup (projects + gallery) ---------- */
const modal = $("#modal"), mImg = $("#modalImg"), mText = $("#modalText");
let group = [], idx = 0;

function renderModal() {
  const item = group[idx];
  mImg.src = item.img; mImg.alt = item.title;
  mText.innerHTML = item.html;
  $("#modalPrev").style.display = $("#modalNext").style.display = group.length > 1 ? "" : "none";
}
function openModal(items, i) {
  group = items; idx = i; renderModal();
  modal.hidden = false; document.body.style.overflow = "hidden";
  requestAnimationFrame(() => modal.classList.add("open"));
}
function closeModal() {
  modal.classList.remove("open");
  setTimeout(() => { modal.hidden = true; document.body.style.overflow = ""; }, 200);
}
const step = d => { idx = (idx + d + group.length) % group.length; renderModal(); };

$("#modalClose").onclick = closeModal;
$("#modalPrev").onclick = () => step(-1);
$("#modalNext").onclick = () => step(1);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => {
  if (modal.hidden) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
});

const projectCards = $$(".project");
projectCards.forEach(card => {
  const open = () => {
    const visible = projectCards.filter(c => !c.classList.contains("hide"));
    const items = visible.map(c => {
      const [owner, loc, year] = c.dataset.meta.split("|");
      return {
        img: $("img", c).src, title: c.dataset.title,
        html: `<span class="pill">${$(".pill", c).textContent}</span>
               <h3>${c.dataset.title}</h3><p>${c.dataset.desc}</p>
               <dl><div><dt>Project owner</dt><dd>${owner}</dd></div>
                   <div><dt>Location</dt><dd>${loc}</dd></div>
                   <div><dt>Year</dt><dd>${year}</dd></div></dl>`
      };
    });
    openModal(items, visible.indexOf(card));
  };
  card.addEventListener("click", open);
  card.addEventListener("keydown", e => { if (e.key === "Enter") open(); });
});

const galleryFigs = $$(".gallery figure");
galleryFigs.forEach((fig, i) => fig.addEventListener("click", () => {
  openModal(galleryFigs.map(f => ({
    img: $("img", f).src, title: $("figcaption", f).textContent,
    html: `<h3>${$("figcaption", f).textContent}</h3>`
  })), i);
}));

/* ---------- Full project list with search ---------- */
const plist = $("#plist"), listCount = $("#listCount"), search = $("#projSearch");
function renderList(q = "") {
  q = q.trim().toLowerCase();
  const rows = PROJECTS.filter(([d, c]) => (d + " " + c).toLowerCase().includes(q));
  plist.innerHTML = rows.map(([d, c]) => `<li><span>${d}</span><em>${c}</em></li>`).join("");
  listCount.textContent = q ? `${rows.length} of ${PROJECTS.length} projects match "${q}"` : `${PROJECTS.length} completed projects`;
}
renderList();
search.addEventListener("input", () => renderList(search.value));
$("#toggleList").addEventListener("click", e => {
  const wrap = $("#listWrap"); wrap.hidden = !wrap.hidden;
  e.currentTarget.innerHTML = wrap.hidden ? "See full project list &#9662;" : "Hide project list &#9652;";
  if (!wrap.hidden) search.focus({ preventScroll: true });
});

/* ---------- Client logo carousel: auto-scrolls, and visitors can swipe, drag or use arrows ---------- */
const track = $("#track"), mq = $("#marquee");
const logoCount = track.children.length;
track.innerHTML += track.innerHTML;                       // second copy for a seamless loop
$$("img", track).forEach(i => i.draggable = false);
const loopWidth = () => track.children[logoCount].offsetLeft - track.children[0].offsetLeft;
const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let pos = 0, paused = false, resumeTimer;

function wrap() {                                         // keep the scroll position inside one copy
  const w = loopWidth();
  if (mq.scrollLeft >= w) mq.scrollLeft -= w;
  else if (mq.scrollLeft <= 0) mq.scrollLeft += w;
}
function pause() { paused = true; clearTimeout(resumeTimer); }
function resumeSoon(ms = 2000) {
  clearTimeout(resumeTimer);
  resumeTimer = setTimeout(() => { pos = mq.scrollLeft; paused = false; }, ms);
}
(function tick() {
  if (!paused && !still) {
    pos += 0.5;
    const w = loopWidth();
    if (pos >= w) pos -= w;
    mq.scrollLeft = pos;
  }
  requestAnimationFrame(tick);
})();
mq.addEventListener("scroll", () => { if (paused) wrap(); }, { passive: true });

// Touch: native swipe, auto-scroll pauses while the finger is down
mq.addEventListener("touchstart", pause, { passive: true });
mq.addEventListener("touchend", () => resumeSoon(2500), { passive: true });
// Mouse: hover pauses, click-and-drag moves the strip
let dragX = null, dragStart = 0;
mq.addEventListener("mouseenter", pause);
mq.addEventListener("mouseleave", () => { dragX = null; mq.classList.remove("dragging"); resumeSoon(800); });
mq.addEventListener("mousedown", e => { dragX = e.clientX; dragStart = mq.scrollLeft; mq.classList.add("dragging"); e.preventDefault(); });
window.addEventListener("mousemove", e => { if (dragX !== null) { mq.scrollLeft = dragStart - (e.clientX - dragX); wrap(); } });
window.addEventListener("mouseup", () => { if (dragX !== null) { dragX = null; mq.classList.remove("dragging"); } });
mq.addEventListener("wheel", () => { pause(); resumeSoon(1500); }, { passive: true });
// Arrows (desktop)
const nudge = dir => {
  pause(); wrap();
  mq.scrollBy({ left: dir * Math.min(600, mq.clientWidth * 0.6), behavior: "smooth" });
  resumeSoon(2500);
};
$("#lgPrev").addEventListener("click", () => nudge(-1));
$("#lgNext").addEventListener("click", () => nudge(1));

/* ---------- Toast + copy email ---------- */
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2600);
}
$$(".copy").forEach(b => b.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy); toast("Email address copied"); }
  catch { toast(b.dataset.copy); }
}));

/* ---------- Contact form: validate + send without leaving the page ---------- */
const form = $("#contactForm"), msg = $("#formMsg"), sendBtn = $("#sendBtn");
form.addEventListener("submit", async e => {
  e.preventDefault();
  let ok = true;
  $$("[required]", form).forEach(f => {
    const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
    f.classList.toggle("invalid", bad);
    if (bad) ok = false;
  });
  if (!ok) { msg.className = "form-msg error"; msg.textContent = "Please fill in the highlighted fields."; return; }

  sendBtn.disabled = true; sendBtn.textContent = "Sending…";
  msg.className = "form-msg"; msg.textContent = "";
  try {
    const res = await fetch(form.action, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
    if (!res.ok) throw new Error();
    form.reset();
    msg.className = "form-msg success";
    msg.textContent = "Thank you! Your enquiry has been sent. Our team will get back to you soon.";
  } catch {
    msg.className = "form-msg error";
    msg.innerHTML = 'Sorry, we couldn\'t send your message (are you offline?). Please email us at <a href="mailto:info@malchem.com.my">info@malchem.com.my</a>.';
  } finally {
    sendBtn.disabled = false; sendBtn.textContent = "Send Enquiry";
  }
});
$$("[required]", form).forEach(f => f.addEventListener("input", () => f.classList.remove("invalid")));

/* ---------- Phone: fold-up service lists (first one open) ---------- */
$$(".panel").forEach(panel => {
  const groups = $$(".panel-lists > div", panel);
  groups.forEach(g => $("h4", g).addEventListener("click", () => g.classList.toggle("open")));
});

/* ---------- Phone: hide the bottom bar while the contact section is on screen ---------- */
const mbar = $("#mbar");
if (mbar) {
  new IntersectionObserver(([e]) => mbar.classList.toggle("hide", e.isIntersecting), { threshold: 0.15 }).observe($("#contact"));
}
