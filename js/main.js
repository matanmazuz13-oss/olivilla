/* אוליוילה, מע'אר | אתר לדוגמה
   הטקסטים, חוות הדעת והתמונות מהמודעה ב-Weekend */

const photo = (k) => `img/photos/${k}.webp`;
const thumb = (k) => `img/thumbs/${k}.webp`;

// ---------- הגדרות ----------
const BIZ = {
  key: "olivilla",
  phone: "052-888-0529",   // המספר בכפתור הוואטסאפ של המודעה
  wa: "972528880529",
  name: "אוליוילה",
  place: "מע'אר",   // אין כתובת במודעה. כשיש מיקום מדויק: להוסיף lat ו-lng
};

// שם קובץ: [רוחב, גובה, כיתוב לפי מה שרואים בתמונה]
const PHOTOS = {
  "pool": [1350, 900, "הבריכה והנוף ממול"],
  "pool-2": [1200, 899, "הבריכה ומיטות השיזוף"],
  "lawn": [1200, 900, "המדשאה ומיטות השיזוף"],
  "spout": [1200, 900, "מפל המים בבריכה"],
  "tiles": [1199, 900, "הבריכה מול הבית"],
  "side": [675, 900, "הבריכה מהצד"],
  "night": [1200, 900, "הבר המואר בלילה"],
  "beer": [720, 900, "ברז הבירה בבר"],
  "dinner": [1200, 900, "פינת האוכל בחצר, בערב"],
  "snooker": [1197, 900, "שולחן הסנוקר"],
  "snooker-2": [1196, 900, "שולחן הסנוקר והמנגל בחצר"],
  "salon": [1449, 900, "הסלון וקיר השיש"],
  "salon-2": [1200, 900, "הסלון מול הבריכה"],
  "kitchen": [1200, 900, "המטבח ושולחן האוכל"],
  "logo": [1200, 900, "שולחן האוכל והלוגו על הקיר"],
  "bedroom": [1200, 900, "חדר שינה עם כיסא תלוי"],
  "bathroom": [1344, 900, "חדר הרחצה"],
  "plant": [1200, 900, "מדף בסלון, והבריכה ברקע"],
  "wine": [675, 900, "בקבוק יין, והבריכה ברקע"],
};

// הגלריה: [שם, קבוצה]
const GALLERY = [
  ["pool", "out"], ["salon", "in"], ["snooker", "out"], ["bedroom", "in"], ["night", "out"], ["kitchen", "in"],
  ["pool-2", "out"], ["logo", "in"], ["lawn", "out"], ["salon-2", "in"], ["snooker-2", "out"], ["tiles", "out"],
  ["beer", "out"], ["bathroom", "in"], ["dinner", "out"], ["spout", "out"], ["plant", "in"], ["side", "out"], ["wine", "in"],
];
const GAL_TABS = [["all", "הכל"], ["out", "בחצר"], ["in", "בפנים"]];

// חוות דעת מהמודעה ב-Weekend, מילה במילה: [שם, תאריך, כותרת, טקסט]
const REVIEWS = [
  ["לילך", "15.03.2024", "וואו", "המקום מהמם . ממוקם בכפר מרער כפר דרוזי ליד הכנרת , וילה מהממת ביופיה. חדרים גדולים מרווחים עם אמבטיה ושירותים ,מטבח מאובזר עם תנור כלים ומקרר ומקפיאים. בריכה מחוממת עם ג'קוזי שולחן ביליארד טניס שולחן. נוף מהמם אוירה מקסימה והכי חשוב שירות מהמם מאדי הבעלים . כל דבר שהיה חסר דאג לספק . תודה על אירוח מהמם בוודאות נחזור."],
  ["יגאל ד.", "31.07.2025", "היה סופש מעולה - חדרים מרווחים - חופשה משפחתית", "מרווח שקט נעים נקי נוף. חדרים נקיים שולחן ביליארד מטבח מאובזר למעט מדיח (לא נורא) פינת גריל מרווחת עם שולחן וכסאות"],
  ["שירה B.", "04.04.2024", "מושלם! וילה מדהימה, אירוח בסטנדרט גבוה", "הוילה מדהימה, יש בה הכל, מתוחזקת, נקייה, מרווחת, מאובזרת בכל הפינוקים. האירוח של בעלי הוילה היה מדהים תוך תשומת לב לפרטים הקטנים, זמינים לכל צורך. מומלץ בחום, אירוח מושלם!"],
  ["אילנית א.", "25.08.2024", "הנאה עד הגג", "היינו בחודש אוגוסט ופשוט נהנינו כל רגע ורגע ניקיון פצצה יחס אישי מהבעלים לכל דבר פשוט נהנינו אין חסרונות"],
  ["טליה ת.", "23.09.2023", "מומלץ בחום", "המקום מקסים . כל מה שמובטח מקווים בעלים אחלה היה לנו חופשה משפחתית מעולה"],
];

// ---------- עזרים ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = (text) => `https://wa.me/${BIZ.wa}${text ? "?text=" + encodeURIComponent(text) : ""}`;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pic = (k, size = "") => { const [w, h, c] = PHOTOS[k]; return `<img src="${thumb(k)}" width="${w}" height="${h}" alt="${esc(c)}" loading="lazy" ${size}>`; };

$$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
$$("[data-tel]").forEach((a) => { a.href = "tel:" + BIZ.phone.replace(/-/g, ""); });
const WHERE = BIZ.lat ? `${BIZ.lat},${BIZ.lng}` : encodeURIComponent(BIZ.place);
$("#waze").href = `https://waze.com/ul?${BIZ.lat ? "ll" : "q"}=${WHERE}&navigate=yes`;
$("#gmaps").href = `https://www.google.com/maps/search/?api=1&query=${WHERE}`;

// ---------- the opening: a few photos that fade into each other ----------
(() => {
  const hero = $(".hero"), imgs = $$(".slides img"), nav = $(".dots"), HOLD = 5500, FADE = 1500;
  let cur = 0, want = 0, z = 1, timer = 0, stopped = reduce, seen = true;
  nav.innerHTML = imgs.map((im, i) => `<button type="button" data-i="${i}" aria-label="${esc(im.alt)}"></button>`).join("")
    + (reduce ? "" : `<button type="button" class="hold"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p1" d="M9 6v12M15 6v12"/><path class="p2" d="M9 6.500v11l8.500-5.500z"/></svg></button>`);
  const hold = $(".hold", nav), dots = $$("[data-i]", nav);
  const mark = (n) => dots.forEach((b, i) => b.setAttribute("aria-pressed", i === n));
  const load = (n) => { const im = imgs[n]; if (im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } return im.decode().catch(() => {}); };
  const settle = () => imgs.forEach((im, i) => { im.classList.toggle("on", i === cur); i === cur ? im.removeAttribute("aria-hidden") : im.setAttribute("aria-hidden", "true"); });
  const go = async (n) => {
    want = n; clearTimeout(timer);
    await load(n);
    if (want !== n) return;
    mark(n);
    if (n !== cur) {
      cur = n; const im = imgs[n];
      im.style.zIndex = ++z; im.classList.add("on");       // the new photo fades in over the old one
      if (!reduce) await im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FADE, easing: "ease-in-out" }).finished;
      if (cur !== n) return;
      settle();
    }
    next();
  };
  const next = () => {
    clearTimeout(timer);
    if (stopped || !seen || document.hidden) return;
    const n = (cur + 1) % imgs.length; load(n);
    timer = setTimeout(() => go(n), HOLD);
  };
  const label = () => { if (hold) { hold.setAttribute("aria-label", stopped ? "המשך החלפת התמונות" : "עצירת החלפת התמונות"); hold.classList.toggle("off", stopped); } };
  nav.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b === hold) { stopped = !stopped; label(); next(); } else go(+b.dataset.i);
  });
  let x0 = null, y0 = 0;
  hero.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  hero.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) go((want + (dx > 0 ? 1 : -1) + imgs.length) % imgs.length);
  });
  document.addEventListener("visibilitychange", next);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; next(); }).observe(hero);
  mark(0); settle(); label();
})();

// ---------- header + drawer ----------
const io = new IntersectionObserver(([e]) => document.body.classList.toggle("past-hero", !e.isIntersecting), { rootMargin: "-120px 0px 0px" });
io.observe($(".hero h1"));
const drawer = $(".drawer");
const openDrawer = (o) => { drawer.classList.toggle("open", o); document.body.classList.toggle("no-scroll", o); $(".burger").setAttribute("aria-expanded", o); if (o) $(".drawer .x").focus(); };
$(".burger").onclick = () => openDrawer(true);
$(".drawer .x").onclick = () => { openDrawer(false); $(".burger").focus(); };
drawer.addEventListener("click", (e) => { if (e.target === drawer || e.target.closest("a")) openDrawer(false); });
addEventListener("keydown", (e) => { if (e.key !== "Escape") return; if (drawer.classList.contains("open")) openDrawer(false); closeLb(); });

// ---------- a frame with photos that change ----------
const frame = (box, onShow, enter = (im) => im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: "ease" })) => {
  let list = [], at = 0, z = 0;
  const show = async (n) => {
    const me = ++z; at = (n + list.length) % list.length;
    const [w, h, c] = PHOTOS[list[at]], im = new Image(w, h);
    onShow(c, at, list.length);
    im.alt = c; im.src = photo(list[at]);
    await im.decode().catch(() => {});
    if (me !== z) return;
    const old = $$("img", box); box.prepend(...old, im);
    if (old.length && !reduce) await enter(im, box).finished;
    old.forEach((o) => o.remove());
  };
  box.addEventListener("click", (e) => {
    const d = e.target.closest("[data-d]"), zoom = e.target.closest(".zoom");
    if (d) show(at + +d.dataset.d); else if (zoom) openLb(list, at, zoom);
  });
  let x0 = null, y0 = 0;
  box.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  box.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5 && list.length > 1) show(at + (dx > 0 ? 1 : -1)); });
  return (l) => { list = l; const s = $(".steps", box); if (s) s.hidden = l.length < 2; show(0); };
};
const near = (el, fn) => new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); fn(); } }, { rootMargin: "700px" }).observe(el);

$$("[data-open]").forEach((b) => (b.onclick = () => openLb(b.dataset.open.split(","), 0, b)));

// ---------- reviews ----------
if ($(".revs")) $(".revs").innerHTML = REVIEWS.map(([n, d, h, t]) => `<article><h3>${esc(h)}</h3><p>${esc(t)}</p><footer><b>${esc(n)}</b> <span>${esc(d)}</span></footer></article>`).join("");

// ---------- gallery + lightbox ----------
const gal = $(".gal"), FIRST = 10, tabs = $(".gallery .gal-tabs"), moreBtn = $("#more");
let shown = [], expanded = false;
tabs.innerHTML = GAL_TABS.map(([id, t], i) => `<button type="button" data-tab="${id}" aria-pressed="${i === 0}">${t}</button>`).join("");
const drawGal = (tab) => {
  shown = GALLERY.filter((g) => tab === "all" || g[1] === tab).map(([k]) => k);
  const cut = expanded || tab !== "all" ? shown.length : FIRST;
  gal.innerHTML = shown.map((k, i) => `<button type="button" data-i="${i}" ${i >= cut ? "hidden" : ""} aria-label="הגדלה: ${esc(PHOTOS[k][2])}">${pic(k)}</button>`).join("");
  moreBtn.parentElement.hidden = cut >= shown.length;
};
tabs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; $$("button", tabs).forEach((x) => x.setAttribute("aria-pressed", x === b)); drawGal(b.dataset.tab); });
moreBtn.onclick = () => { expanded = true; $$(".gal [hidden]").forEach((b) => (b.hidden = false)); moreBtn.parentElement.hidden = true; };
drawGal("all");
gal.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) openLb(shown, +b.dataset.i, b); });

const lb = $(".lb"), lbImg = $(".lb img"), lbCap = $(".lb figcaption");
let lbList = [], li = 0, lbFrom = null;
function showLb(n) { li = (n + lbList.length) % lbList.length; const k = lbList[li]; lbImg.src = photo(k); lbImg.alt = PHOTOS[k][2]; lbCap.textContent = `${PHOTOS[k][2]} (${li + 1} מתוך ${lbList.length})`; }
function openLb(list, i, from) { lbList = list; lbFrom = from; showLb(i); lb.classList.add("open"); document.body.classList.add("no-scroll"); $(".lb .x").focus(); }
function closeLb() { if (!lb.classList.contains("open")) return; lb.classList.remove("open"); document.body.classList.remove("no-scroll"); lbFrom && lbFrom.focus(); }
$(".lb .x").onclick = closeLb;
$(".lb .pv").onclick = () => showLb(li - 1);
$(".lb .nx").onclick = () => showLb(li + 1);
lb.addEventListener("click", (e) => { if (e.target === lb || e.target.tagName === "FIGURE") closeLb(); });
addEventListener("keydown", (e) => { if (!lb.classList.contains("open")) return; if (e.key === "ArrowLeft") showLb(li + 1); if (e.key === "ArrowRight") showLb(li - 1); });
let lx = null;
lb.addEventListener("touchstart", (e) => (lx = e.touches[0].clientX), { passive: true });
lb.addEventListener("touchend", (e) => { if (lx === null) return; const dx = e.changedTouches[0].clientX - lx; if (Math.abs(dx) > 40) showLb(li + (dx > 0 ? 1 : -1)); lx = null; });

// ---------- date picker for the contact form (opens on click) ----------
const DAY = 864e5;
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const parse = (d) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10));
const heDate = (d) => d.split("-").reverse().join(".");
(() => {
  const dp = $(".dp"), root = $(".dp-box", dp), months = $(".cal-months", root), sum = $(".cal-sum", root);
  const ok = $(".dp-ok", root), clr = $(".cal-clear", root);
  const MONTHS = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
  const now = new Date(), first = iso(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const last = iso(Date.UTC(now.getFullYear() + 1, now.getMonth(), now.getDate()));
  let y = +first.slice(0, 4), m = +first.slice(5, 7) - 1, cin = null, cout = null, lastFocus, closeT;
  const count = () => (innerWidth <= 700 ? 1 : 2);
  const monthHtml = (yy, mm) => {
    const start = Date.UTC(yy, mm, 1), days = new Date(Date.UTC(yy, mm + 1, 0)).getUTCDate(), pad = new Date(start).getUTCDay();
    let h = `<div class="cal-m"><h3>${MONTHS[mm]} ${yy}</h3><div class="cal-g"><b>א</b><b>ב</b><b>ג</b><b>ד</b><b>ה</b><b>ו</b><b>ש</b>${"<span></span>".repeat(pad)}`;
    for (let i = 0; i < days; i++) {
      const d = iso(start + i * DAY), cls = [], out = d < first || d > last;
      const canOut = cin && !cout && d > cin;
      if (out) cls.push("off");
      if (canOut) cls.push("can-out");
      if (d === cin) cls.push("cin"); if (d === cout) cls.push("cout");
      if (cin && cout && d > cin && d < cout) cls.push("mid");
      h += `<button type="button" data-d="${d}" class="${cls.join(" ")}" ${out ? "disabled" : ""} aria-label="${heDate(d)}" aria-pressed="${d === cin || d === cout}">${i + 1}${d === cin ? "<em>הגעה</em>" : d === cout ? "<em>עזיבה</em>" : ""}</button>`;
    }
    return h + "</div></div>";
  };
  const fill = () => {
    $("#cin").value = cin || ""; $("#cout").value = cout || "";
    $$(".date-field").forEach((b) => {
      const v = b.dataset.dp === "cin" ? cin : cout;
      $("span", b).textContent = v ? heDate(v) : "בחרו תאריך";
      b.classList.toggle("has", !!v);
    });
  };
  const draw = () => {
    let h = "", yy = y, mm = m;
    for (let k = 0; k < count(); k++) { h += monthHtml(yy, mm); mm++; if (mm > 11) { mm = 0; yy++; } }
    months.innerHTML = h;
    $(".cal-prev", root).disabled = `${y}-${String(m + 1).padStart(2, "0")}` <= first.slice(0, 7);
    $(".cal-next", root).disabled = `${yy}-${String(mm + 1).padStart(2, "0")}` > last.slice(0, 7);
    const n = cin && cout ? (parse(cout) - parse(cin)) / DAY : 0;
    sum.innerHTML = !cin ? "" : !cout ? `הגעה: <b>${heDate(cin)}</b>, בחרו תאריך עזיבה`
      : `הגעה: <b>${heDate(cin)}</b>, עזיבה: <b>${heDate(cout)}</b>, ${n === 1 ? "לילה אחד" : n + " לילות"}`;
    ok.hidden = !(cin && cout); clr.hidden = !cin;
    const stIn = $(".st-in", root), stOut = $(".st-out", root);
    stIn.className = "st-in " + (cin ? "done" : "now");
    stOut.className = "st-out " + (cout ? "done" : cin ? "now" : "");
    $("small", stIn).textContent = cin ? heDate(cin) : "בחרו יום";
    $("small", stOut).textContent = cout ? heDate(cout) : cin ? "עכשיו בחרו יום" : "בחרו יום";
    root.classList.toggle("picking-out", !!(cin && !cout));
  };
  const open = (which, from) => {
    lastFocus = from; clearTimeout(closeT);
    if (which === "cin" && cin && cout) { cin = null; cout = null; }   // start over from the arrival day
    if (which === "cout" && cin) cout = null;
    const at = (which === "cout" && cin) || cin || first;
    y = +at.slice(0, 4); m = +at.slice(5, 7) - 1;
    draw(); fill();
    dp.hidden = false; document.body.classList.add("no-scroll");
    requestAnimationFrame(() => dp.classList.add("open"));
    $(".dp-x", root).focus();
  };
  const close = () => {
    clearTimeout(closeT);
    if (cin && !cout) { cin = null; fill(); }   // an arrival day alone is not kept
    dp.classList.remove("open"); if ($(".bk").hidden) document.body.classList.remove("no-scroll");
    setTimeout(() => (dp.hidden = true), 250);
    lastFocus && lastFocus.focus();
  };
  $$(".date-field").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); open(b.dataset.dp, b); }));
  // the label text above each field opens it too
  $$(".form .lbl").forEach((l) => l.addEventListener("click", (e) => { if (!e.target.closest(".date-field")) $(".date-field", l).click(); }));
  months.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-d]"); if (!b || b.disabled) return;
    const d = b.dataset.d;
    if (cin && !cout && d > cin) { cout = d; fill(); draw(); closeT = setTimeout(close, 900); }
    else { cin = d; cout = null; fill(); draw(); const st = $(".st-out", root); st.classList.remove("pulse"); void st.offsetWidth; st.classList.add("pulse"); }
  });
  months.addEventListener("mouseover", (e) => {
    const b = e.target.closest("button[data-d]");
    $$(".pv", months).forEach((x) => x.classList.remove("pv"));
    if (!b || !cin || cout || !b.classList.contains("can-out")) return;
    $$("button[data-d]", months).forEach((x) => { if (x.dataset.d > cin && x.dataset.d <= b.dataset.d) x.classList.add("pv"); });
  });
  months.addEventListener("mouseleave", () => $$(".pv", months).forEach((x) => x.classList.remove("pv")));
  const step = (k) => { m += k * count(); while (m > 11) { m -= 12; y++; } while (m < 0) { m += 12; y--; } draw(); };
  $(".cal-prev", root).onclick = () => step(-1);
  $(".cal-next", root).onclick = () => step(1);
  clr.onclick = () => { clearTimeout(closeT); cin = null; cout = null; fill(); draw(); };
  ok.onclick = close;
  $(".dp-x", root).onclick = close;
  dp.addEventListener("click", (e) => { if (e.target === dp) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !dp.hidden) close(); });
  let w = innerWidth; addEventListener("resize", () => { if ((w <= 700) !== (innerWidth <= 700)) { w = innerWidth; if (!dp.hidden) draw(); } });
})();

// ---------- "בדיקת זמינות" opens the same form in a dialog ----------
(() => {
  const bk = $(".bk"), box = $(".bk-box", bk), form = $(".form-box"), home = $(".form-home");
  let from = null;
  const open = (a) => {
    from = a;
    home.style.minHeight = home.offsetHeight + "px";       // the page keeps its height while the form is away
    box.appendChild(form);
    bk.hidden = false; document.body.classList.add("no-scroll");
    requestAnimationFrame(() => bk.classList.add("open"));
    $(".bk-x", bk).focus();
  };
  const close = () => {
    if (bk.hidden) return;
    bk.classList.remove("open"); document.body.classList.remove("no-scroll");
    setTimeout(() => { bk.hidden = true; home.appendChild(form); home.style.minHeight = ""; }, 250);
    from && from.focus();
  };
  $$("[data-book]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); open(a); }));
  $(".bk-x", bk).onclick = close;
  bk.addEventListener("click", (e) => { if (e.target === bk) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && $(".dp").hidden) close(); });
})();

// ---------- form -> WhatsApp ----------
$(".form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const lines = [`שלום, אשמח לבדוק זמינות ב${BIZ.name}`];
  if (f.get("villa")) lines.push("וילה: " + f.get("villa"));
  if (f.get("name")) lines.push("שם: " + f.get("name"));
  if (f.get("cin")) lines.push(`תאריכים: ${heDate(f.get("cin"))}${f.get("cout") ? " עד " + heDate(f.get("cout")) : ""}`);
  if (f.get("adults")) lines.push("מבוגרים: " + f.get("adults"));
  if (f.get("kids")) lines.push("ילדים: " + f.get("kids"));
  if (f.get("msg")) lines.push(f.get("msg"));
  open(waLink(lines.join("\n")), "_blank", "noopener");
});

// ---------- cookie notice ----------
(() => {
  const c = $(".cookie"), KEY = BIZ.key + "-cookies-2";
  let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved) return;
  document.body.classList.add("cookie-open");
  setTimeout(() => { c.hidden = false; requestAnimationFrame(() => c.classList.add("in")); }, 1200);
  const close = (v) => { try { localStorage.setItem(KEY, v); } catch (e) {} c.classList.remove("in"); document.body.classList.remove("cookie-open"); setTimeout(() => (c.hidden = true), 400); };
  $(".ok", c).onclick = () => close("yes");
  $(".no", c).onclick = () => close("no");
})();

// ---------- accessibility ----------
const a11y = $(".a11y");
$(".a11y-btn").onclick = () => { const o = a11y.classList.toggle("open"); $(".a11y-btn").setAttribute("aria-expanded", o); };
$$(".a11y [data-cls]").forEach((b) => (b.onclick = () => { const on = document.body.classList.toggle(b.dataset.cls); b.setAttribute("aria-pressed", on); }));


// ---------- the bar turns solid after the opening ----------
new IntersectionObserver(([e]) => $(".head").classList.toggle("solid", !e.isIntersecting), { rootMargin: "-110px 0px 0px" }).observe($(".hero"));

// ---------- the lamps above the table light up one after the other ----------
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); $(".play").classList.add("on"); } }, { threshold: 0.12 }).observe($(".play"));

// ---------- the table: real balls that roll, collide and drop ----------
(() => {
  const box = $(".table"), cv = $("canvas", box), g = cv.getContext("2d"), hit = $(".cue", box), tray = $(".tray"), say = $(".t-say");
  const COLORS = ["#f6f0e0", "#f3b417", "#1c46ad", "#d1272b", "#5c2c8c", "#ee6c1b", "#0b6a45", "#7d1a20", "#17171b"].map((c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)));
  const ORDER = [1, 9, 2, 10, 8, 3, 11, 4, 12, 5, 13, 6, 14, 7, 15], RAIL = 0.1, TAU = Math.PI * 2;
  let W = 2, H = 1, R = 0.034, PR = 0.065, S = 1, k = 1, dpr = 1, tall = false, base = null, balls = [], pockets = [], raf = 0, last = 0, rolling = false, ang = Math.PI, power = 0.75, pull = 0, drag = false, moved = false, potted = 0, shots = 0, width = 0;
  const cue = () => balls[0], live = () => balls.filter((b) => !b.in && b.sink === undefined);

  // numbers, drawn once and then wrapped around the balls
  const digits = ORDER.concat(0).sort((a, b) => a - b).map((n) => {
    const c = document.createElement("canvas"); c.width = c.height = 64;
    const x = c.getContext("2d"); x.font = "700 45px Arial,sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; if (n) x.fillText(n, 32, 34);
    const d = x.getImageData(0, 0, 64, 64).data, a = new Float32Array(4096); for (let i = 0; i < 4096; i++) a[i] = d[i * 4 + 3] / 255; return a;
  });
  // m is the ball's own rotation: every point on the ball is turned back to find its colour
  const paint = (c, n, m) => {
    const D = c.width, x = c.getContext("2d"), im = x.createImageData(D, D), d = im.data, r = D / 2, col = COLORS[n > 8 ? n - 8 : n], ivory = COLORS[0], tx = digits[n];
    for (let j = 0; j < D; j++) for (let i = 0; i < D; i++) {
      const nx = (i + 0.5 - r) / (r - 0.5), ny = (j + 0.5 - r) / (r - 0.5), q = nx * nx + ny * ny; if (q > 1.15) continue;
      const nz = Math.sqrt(Math.max(0, 1 - q)), mx = m[0] * nx + m[3] * ny + m[6] * nz, my = m[1] * nx + m[4] * ny + m[7] * nz, mz = m[2] * nx + m[5] * ny + m[8] * nz;
      let c0 = n > 8 && Math.abs(my) > 0.58 ? ivory : col, ink = 0;
      if (n && Math.abs(mz) > 0.88) { c0 = ivory; const u = (((mz > 0 ? mx : -mx) / 0.475) * 32 + 32) | 0, v = ((my / 0.475) * 32 + 32) | 0; if (u >= 0 && v >= 0 && u < 64 && v < 64) ink = tx[v * 64 + u]; }
      const light = 0.4 + 0.72 * Math.max(0, -0.22 * nx - 0.42 * ny + 0.88 * nz), s = Math.max(0, -0.16 * nx - 0.36 * ny + 0.92 * nz), sp = Math.pow(s, 70) * 215, o = (j * D + i) * 4;
      for (let z = 0; z < 3; z++) d[o + z] = c0[z] * (1 - ink) * light + 14 * ink + sp * (z === 2 ? 0.86 : 1);
      d[o + 3] = 255 * Math.min(1, Math.max(0, (1 - Math.sqrt(q)) * r + 0.6));
    }
    x.putImageData(im, 0, 0);
  };
  const spin = (m, wx, wy) => {
    const a = Math.hypot(wx, wy); if (!a) return m; const x = wx / a, y = wy / a, c = Math.cos(a), s = Math.sin(a), t = 1 - c;
    const r = [c + x * x * t, x * y * t, y * s, x * y * t, c + y * y * t, -x * s, -y * s, x * s, c], o = new Array(9);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o[i * 3 + j] = r[i * 3] * m[j] + r[i * 3 + 1] * m[3 + j] + r[i * 3 + 2] * m[6 + j];
    return o;
  };
  const make = (n, x, y) => {
    const c = document.createElement("canvas"); c.width = c.height = Math.max(8, Math.round(2 * R * k));
    const b = { n, x, y, vx: 0, vy: 0, c, m: spin([1, 0, 0, 0, 1, 0, 0, 0, 1], (Math.random() - 0.5) * 1.5, (Math.random() - 0.5) * 1.5), dirty: true }; return b;
  };

  const rack = () => {
    balls = [tall ? make(0, W / 2, H * 0.78) : make(0, W * 0.76, H / 2)];
    let i = 0; const gap = R * 2.006;
    for (let row = 0; row < 5; row++) for (let j = 0; j <= row; j++) {
      const a = row * gap * 0.867, s = (j - row / 2) * gap, e = () => (Math.random() - 0.5) * R * 0.02, p = (tall ? H : W) * 0.33 - a;
      balls.push(tall ? make(ORDER[i++], W / 2 + s + e(), p + e()) : make(ORDER[i++], p + e(), H / 2 + s + e()));
    }
    potted = 0; shots = 0; ang = tall ? -Math.PI / 2 : Math.PI; tray.innerHTML = "<li></li>".repeat(15); say.textContent = ""; rolling = false; state(); draw();
  };
  const state = () => { box.dataset.state = rolling ? "rolling" : "still"; box.dataset.shots = shots; box.dataset.potted = potted; const c = cue(); hit.style.transform = `translate(${(RAIL + c.x) * S}px,${(RAIL + c.y) * S}px)`; };

  // the table itself: frame, cloth under three lamps, cushions, pockets
  const table = () => {
    base = document.createElement("canvas"); base.width = cv.width; base.height = cv.height; const x = base.getContext("2d"), w = W + 2 * RAIL, h = H + 2 * RAIL; x.scale(k, k);
    const round = (a, b, c, d, r) => { x.beginPath(); x.roundRect(a, b, c, d, r); };
    round(0, 0, w, h, 0.07); let f = x.createLinearGradient(0, 0, 0, h); f.addColorStop(0, "#3b3e45"); f.addColorStop(0.5, "#24262b"); f.addColorStop(1, "#141518"); x.fillStyle = f; x.fill();
    round(0.006, 0.006, w - 0.012, h - 0.012, 0.066); x.lineWidth = 0.004; x.strokeStyle = "rgba(255,255,255,.2)"; x.stroke();
    x.save(); x.translate(RAIL, RAIL);
    x.fillStyle = "#0d6e22"; x.fillRect(-0.046, -0.046, W + 0.092, H + 0.092);
    x.fillStyle = "#17912c"; x.fillRect(0, 0, W, H);
    x.save(); x.beginPath(); x.rect(-0.046, -0.046, W + 0.092, H + 0.092); x.clip();
    for (let i = 0; i < 3; i++) { const t = (i + 0.5) / 3, cx = tall ? W / 2 : W * t, cy = tall ? H * t : H / 2, l = x.createRadialGradient(cx, cy, 0, cx, cy, 0.62); l.addColorStop(0, "rgba(214,255,120,.36)"); l.addColorStop(0.55, "rgba(150,235,90,.12)"); l.addColorStop(1, "rgba(120,220,90,0)"); x.fillStyle = l; x.fillRect(-0.1, -0.1, W + 0.2, H + 0.2); }
    const v = x.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.4, W / 2, H / 2, Math.hypot(W, H) * 0.56); v.addColorStop(0, "rgba(0,30,8,0)"); v.addColorStop(1, "rgba(0,30,8,.5)"); x.fillStyle = v; x.fillRect(-0.1, -0.1, W + 0.2, H + 0.2);
    for (let i = 0; i < 5200; i++) { x.fillStyle = i % 2 ? "rgba(255,255,255,.05)" : "rgba(0,0,0,.06)"; x.fillRect(Math.random() * W, Math.random() * H, 0.0045, 0.0022); }
    x.restore();
    // cushions: the edge toward the cloth catches the light, with a soft shadow on the cloth
    const cut = PR * 1.12, edge = (len, mid, tf) => { x.save(); tf(); (mid ? [[cut, len / 2 - cut * 0.9], [len / 2 + cut * 0.9, len - cut]] : [[cut, len - cut]]).forEach(([a, b]) => {
      const sh = x.createLinearGradient(0, 0, 0, 0.03); sh.addColorStop(0, "rgba(0,25,6,.42)"); sh.addColorStop(1, "rgba(0,25,6,0)"); x.fillStyle = sh; x.fillRect(a, 0, b - a, 0.03);
      x.beginPath(); x.moveTo(a - 0.034, -0.046); x.lineTo(b + 0.034, -0.046); x.lineTo(b, 0); x.lineTo(a, 0); x.closePath(); const c = x.createLinearGradient(0, -0.046, 0, 0); c.addColorStop(0, "#0c6420"); c.addColorStop(0.75, "#27a83c"); c.addColorStop(1, "#4cc75c"); x.fillStyle = c; x.fill(); }); x.restore(); };
    edge(W, !tall, () => {}); edge(W, !tall, () => { x.translate(W, H); x.rotate(Math.PI); });
    edge(H, tall, () => { x.translate(W, 0); x.rotate(Math.PI / 2); }); edge(H, tall, () => { x.translate(0, H); x.rotate(-Math.PI / 2); });
    pockets.forEach(([a, b]) => { x.beginPath(); x.arc(a, b, PR * 0.95, 0, TAU); x.fillStyle = "#6d727b"; x.fill(); x.beginPath(); x.arc(a, b, PR * 0.86, 0, TAU); const p = x.createRadialGradient(a, b + 0.012, PR * 0.2, a, b, PR); p.addColorStop(0, "#000"); p.addColorStop(1, "#101114"); x.fillStyle = p; x.fill(); });
    x.restore();
  };

  // where the white ball would land if you shoot now
  const ray = () => {
    const c = cue(), dx = Math.cos(ang), dy = Math.sin(ang); let t = 9, who = null;
    if (dx > 0) t = Math.min(t, (W - R - c.x) / dx); if (dx < 0) t = Math.min(t, (R - c.x) / dx); if (dy > 0) t = Math.min(t, (H - R - c.y) / dy); if (dy < 0) t = Math.min(t, (R - c.y) / dy);
    live().forEach((b) => { if (b === c) return; const px = b.x - c.x, py = b.y - c.y, a = px * dx + py * dy, q = px * px + py * py - a * a; if (a > 0 && q < 4 * R * R) { const u = a - Math.sqrt(4 * R * R - q); if (u < t) { t = u; who = b; } } });
    return [c.x + dx * t, c.y + dy * t, who];
  };
  const draw = () => {
    if (!base) return;
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(base, 0, 0); g.setTransform(k, 0, 0, k, RAIL * k, RAIL * k);
    const on = balls.filter((b) => !b.in);
    on.forEach((b) => { const s = 1 - (b.sink || 0); g.fillStyle = `rgba(0,28,6,${0.42 * s})`; g.beginPath(); g.ellipse(b.x + R * 0.12, b.y + R * 0.42, R * 1.02, R * 0.92, 0, 0, TAU); g.fill(); });
    if (!rolling) {
      const c = cue(), [ex, ey, who] = ray(), dx = Math.cos(ang), dy = Math.sin(ang);
      g.lineWidth = 0.0055; g.strokeStyle = "rgba(255,255,255,.78)"; g.setLineDash([0.016, 0.014]); g.beginPath(); g.moveTo(c.x + dx * R * 1.3, c.y + dy * R * 1.3); g.lineTo(ex, ey); g.stroke(); g.setLineDash([]);
      g.beginPath(); g.arc(ex, ey, R, 0, TAU); g.stroke();
      if (who) { const a = Math.atan2(who.y - ey, who.x - ex); g.beginPath(); g.moveTo(who.x + Math.cos(a) * R * 1.1, who.y + Math.sin(a) * R * 1.1); g.lineTo(who.x + Math.cos(a) * R * 3.4, who.y + Math.sin(a) * R * 3.4); g.stroke(); }
    }
    on.forEach((b) => { if (b.dirty) { paint(b.c, b.n, b.m); b.dirty = false; } const s = b.sink || 0, r = R * (1 - s * 0.35); g.globalAlpha = 1 - s * s; g.drawImage(b.c, b.x - r, b.y - r, 2 * r, 2 * r); }); g.globalAlpha = 1;
    if (!rolling) { // the cue stick
      const c = cue(), dx = -Math.cos(ang), dy = -Math.sin(ang), o = R * 1.35 + pull * 0.24;
      const seg = (a, b, w1, w2, col) => { const p = (t, w) => [c.x + dx * (o + t) - dy * w, c.y + dy * (o + t) + dx * w]; g.beginPath(); g.moveTo(...p(a, w1)); g.lineTo(...p(b, w2)); g.lineTo(...p(b, -w2)); g.lineTo(...p(a, -w1)); g.closePath(); g.fillStyle = col; g.fill(); };
      g.save(); g.shadowColor = "rgba(0,20,4,.5)"; g.shadowBlur = 0.02 * k; g.shadowOffsetY = 0.018 * k; seg(0, 1.5, 0.0075, 0.0165, "#d9a765"); g.restore();
      seg(0.02, 0.62, 0.0076, 0.0112, "#e2b476"); seg(0, 0.008, 0.0074, 0.0075, "#2c6fc4"); seg(0.008, 0.032, 0.0075, 0.0077, "#f3eee0"); seg(0.62, 0.64, 0.0112, 0.0113, "#f3eee0"); seg(0.64, 1.5, 0.0113, 0.0165, "#26181a");
    }
  };

  const step = (dt) => {
    balls.forEach((b) => {
      if (b.in) return;
      if (b.sink !== undefined) { b.sink = Math.min(1, b.sink + dt / 0.2); b.x += (b.to[0] - b.x) * Math.min(1, dt * 18); b.y += (b.to[1] - b.y) * Math.min(1, dt * 18); if (b.sink === 1) drop(b); return; }
      const v = Math.hypot(b.vx, b.vy); if (!v) return;
      const n = Math.max(0, v - (0.24 + 0.5 * v) * dt), q = n < 0.006 ? 0 : n / v, mx = b.vx * dt, my = b.vy * dt;
      b.x += mx; b.y += my; b.m = spin(b.m, -my / R, mx / R); b.dirty = true; b.vx *= q; b.vy *= q;
      let near = false;
      for (const p of pockets) { const d = Math.hypot(b.x - p[0], b.y - p[1]); if (d < PR * 0.98) { b.sink = 0; b.to = p; return; } if (d < PR * 1.5) near = true; }
      if (b.x < -0.05 || b.y < -0.05 || b.x > W + 0.05 || b.y > H + 0.05) { b.sink = 0; b.to = pockets.reduce((a, p) => (Math.hypot(b.x - p[0], b.y - p[1]) < Math.hypot(b.x - a[0], b.y - a[1]) ? p : a)); return; }
      if (near) return;
      if (b.x < R) { b.x = R; b.vx = Math.abs(b.vx) * 0.8; } if (b.x > W - R) { b.x = W - R; b.vx = -Math.abs(b.vx) * 0.8; }
      if (b.y < R) { b.y = R; b.vy = Math.abs(b.vy) * 0.8; } if (b.y > H - R) { b.y = H - R; b.vy = -Math.abs(b.vy) * 0.8; }
    });
    const l = live();
    for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) {
      const a = l[i], b = l[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy); if (d >= 2 * R || !d) continue;
      const nx = dx / d, ny = dy / d, o = (2 * R - d) / 2, u = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
      a.x -= nx * o; a.y -= ny * o; b.x += nx * o; b.y += ny * o; if (u <= 0) continue;
      const e = u * 0.97; a.vx -= e * nx; a.vy -= e * ny; b.vx += e * nx; b.vy += e * ny;
    }
  };
  const drop = (b) => {
    if (!b.n) { b.back = true; b.in = true; return; }
    b.in = true; potted++;
    const li = tray.children[potted - 1], c = document.createElement("canvas"); c.width = c.height = 60; paint(c, b.n, [1, 0, 0, 0, 1, 0, 0, 0, 1]); li.append(c);
    say.textContent = potted === 15 ? "כל הכדורים בפנים" : potted === 1 ? "כדור אחד בפנים" : `${potted} כדורים בפנים`;
  };
  // the white ball comes back to its spot, moved aside if someone is standing there
  const home = (c) => { c.in = false; c.back = false; c.sink = undefined; c.vx = c.vy = 0; const s = tall ? [W / 2, H * 0.78] : [W * 0.76, H / 2]; for (let i = 0; i < 60; i++) { const a = i * 2.4, r = i * R * 0.35; c.x = s[0] + Math.cos(a) * r; c.y = s[1] + Math.sin(a) * r; if (live().every((b) => b === c || Math.hypot(b.x - c.x, b.y - c.y) > 2.05 * R)) break; } };
  const aim = () => { const c = cue(), l = live().filter((b) => b !== c); if (!l.length) return; const t = l.reduce((a, b) => (Math.hypot(b.x - c.x, b.y - c.y) < Math.hypot(a.x - c.x, a.y - c.y) ? b : a)); ang = Math.atan2(t.y - c.y, t.x - c.x); };
  const frame = (t) => {
    const dt = Math.min(0.034, (t - last) / 1000 || 0.016); last = t; for (let i = 0; i < 5; i++) step(dt / 5);
    if (balls.some((b) => !b.in && (b.sink !== undefined || b.vx || b.vy))) { draw(); raf = requestAnimationFrame(frame); return; }
    rolling = false; if (cue().back) home(cue()); aim(); state(); draw();
  };
  const shoot = (p) => {
    if (rolling || !live().includes(cue())) return;
    hit.classList.add("used"); shots++; const c = cue(), a = ang, v = 0.35 + p * 5.1; pull = 0; rolling = true; c.vx = Math.cos(a) * v; c.vy = Math.sin(a) * v; state(); last = performance.now(); raf = requestAnimationFrame(frame);
  };

  const from = (e) => { const r = box.getBoundingClientRect(), c = cue(); return [(e.clientX - r.left) / S - RAIL - c.x, (e.clientY - r.top) / S - RAIL - c.y]; };
  hit.addEventListener("pointerdown", (e) => { if (rolling || e.button) return; drag = true; moved = false; try { hit.setPointerCapture(e.pointerId); } catch {} });
  hit.addEventListener("pointermove", (e) => { if (!drag) return; const [x, y] = from(e), d = Math.hypot(x, y); if (d < R * 1.4 && !moved) return; moved = true; hit.classList.add("used"); pull = Math.min(1, Math.max(0, d - R) / 0.42); ang = Math.atan2(-y, -x); draw(); });
  hit.addEventListener("pointerup", () => { if (!drag) return; drag = false; if (!moved) shoot(power); else if (pull > 0.05) shoot(pull); else { pull = 0; draw(); } });
  hit.addEventListener("pointercancel", () => { drag = false; pull = 0; draw(); });
  hit.addEventListener("click", (e) => { if (!e.detail) shoot(power); }); // keyboard
  hit.addEventListener("keydown", (e) => { const a = { ArrowLeft: -0.035, ArrowRight: 0.035 }[e.key], p = { ArrowUp: 0.1, ArrowDown: -0.1 }[e.key]; if (!a && !p) return; e.preventDefault(); if (rolling) return; if (a) ang += a; if (p) power = Math.min(1, Math.max(0.1, power + p)); pull = power; draw(); });
  hit.addEventListener("blur", () => { if (!drag && !rolling) { pull = 0; draw(); } });
  $(".rack").onclick = () => { cancelAnimationFrame(raf); pull = 0; rack(); };

  const layout = () => {
    const w = box.clientWidth; if (!w || w === width) return; width = w; const was = tall; tall = w < 620; [W, H] = tall ? [1, 1.7] : [2, 1]; R = tall ? 0.044 : 0.034; PR = R * 1.9;
    const c = 0.014; pockets = [[-c, -c], [W + c, -c], [-c, H + c], [W + c, H + c], ...(tall ? [[-c * 2.2, H / 2], [W + c * 2.2, H / 2]] : [[W / 2, -c * 2.2], [W / 2, H + c * 2.2]])];
    dpr = Math.min(devicePixelRatio || 1, 2); S = w / (W + 2 * RAIL); k = S * dpr; cv.width = Math.round(w * dpr); cv.height = Math.round((H + 2 * RAIL) * k); table();
    if (!balls.length || was !== tall) { cancelAnimationFrame(raf); rack(); } else { balls.forEach((b) => { b.c.width = b.c.height = Math.max(8, Math.round(2 * R * k)); b.dirty = true; }); state(); draw(); }
  };
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); new ResizeObserver(layout).observe(box); } }, { rootMargin: "600px 0px" }).observe(box);
})();
