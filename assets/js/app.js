/* Siracusatletica — rendering e interazioni. I contenuti stanno in data.js */
{
const S = window.SITE;
const $ = (s, r = document) => r.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const NS = "http://www.w3.org/2000/svg";
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const BADGE = { confermato: "Verificato", societa: "Dato della società", verificare: "Da verificare", mancante: "Dato mancante" };
const badge = st => (S.settings.showStatusBadges && st) ? `<span class="badge ${esc(st)}">${BADGE[st] || esc(st)}</span>` : "";
const ph = label => `<div class="ph" role="img" aria-label="${esc(label)}"><span>Foto da inserire · ${esc(label)}</span></div>`;
const img = (src, alt) => src ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async">` : ph(alt);
const maps = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
const COL = { lime: ["#AAC80C", "#6f8300"], green: ["#07904F", "#07904F"], blue: ["#147089", "#147089"] };
const pathOf = age => S.paths.find(p => age >= p.from && age <= p.to);
const state = { age: null, day: null, gender: "all" };
if (!S.settings.showRaces) document.querySelectorAll('[data-sec="gare"]').forEach(e => e.remove());
else $("#gare").hidden = false;

/* Stadium (pista) path: parte dal traguardo, senso antiorario */
const stadium = (cx, cy, L, R) =>
  `M${cx + L / 2} ${cy + R} A${R} ${R} 0 0 0 ${cx + L / 2} ${cy - R} L${cx - L / 2} ${cy - R} A${R} ${R} 0 0 0 ${cx - L / 2} ${cy + R} Z`;

/* ---------- HERO ---------- */
{ const wide = matchMedia("(min-aspect-ratio:1/1) and (min-width:761px)"), svg = $("#heroTrack");
  const fit = () => svg.setAttribute("preserveAspectRatio", wide.matches ? "xMinYMid slice" : "xMidYMid slice");
  fit(); wide.addEventListener("change", fit); }
$("#hero-title").innerHTML = S.hero.claim.map(l => `<span><b>${esc(l)}</b></span>`).join("");
$("#heroLead").textContent = S.hero.lead;
if (S.hero.image) $("#heroPhoto").innerHTML = `<img src="${esc(S.hero.image)}" alt="${esc(S.hero.imageAlt)}" fetchpriority="high">`;
{
  const cx = 860, cy = 400, L = 470, lanes = 6, r0 = 190, w = 20;
  let h = `<path class="trk-surface" d="${stadium(cx, cy, L, r0 + w * lanes / 2)}" style="stroke-width:${w * lanes + 8}"/>`;
  for (let i = 0; i <= lanes; i++) h += `<path class="trk-lane draw" pathLength="1000" style="--len:1000;--d:${i * .12}s" d="${stadium(cx, cy, L, r0 + i * w)}"/>`;
  for (let i = 1; i <= lanes; i++) h += `<text class="trk-num" x="${cx + L / 2 - 46}" y="${cy + r0 + i * w - 5}" style="font-size:16px">${i}</text>`;
  h += `<path class="trk-runner draw" pathLength="1000" style="--len:1000;--d:.8s;animation-duration:3.4s" d="${stadium(cx, cy, L, r0 + w / 2)}"/>`;
  h += `<path class="trk-runner2 trk-loop" pathLength="1000" d="${stadium(cx, cy, L, r0 + w * 2.5)}"/>`;
  h += `<line x1="${cx + L / 2}" y1="${cy + r0}" x2="${cx + L / 2}" y2="${cy + r0 + w * lanes}" stroke="#182522" stroke-width="4"/>`;
  $("#heroTrack").innerHTML = h;
}
const total = S.stats.categories.reduce((a, c) => a + c.m + c.f, 0);
const men = S.stats.categories.reduce((a, c) => a + c.m, 0), women = total - men;
const ms = S.club.milestones;
$("#heroStrip").innerHTML = [
  ["2012", "anno di fondazione"],
  ["3ª", `squadra Under 18 in Italia — 2023 ${badge(ms[2].status)}`],
  S.stats.pending ? ["TBD", esc(S.stats.pendingLabel)] : [String(total), `atleti tesserati · FIDAL, ${esc(S.stats.checkedOn)} ${badge(S.stats.status)}`]
].map(([a, b]) => `<li><strong>${esc(a)}</strong><span>${b}</span></li>`).join("");

/* ---------- CHI SIAMO ---------- */
$("#milestones").innerHTML = ms.map(m => `<div class="ms"><b>${esc(m.year)}</b><p>${esc(m.text)} ${badge(m.status)}</p></div>`).join("");
$("#founders").innerHTML = S.club.founders.map((n, i) => { const pres = n === S.club.president.value;
  return `<li${pres ? ' class="fd-pres"' : ""}><span class="fd-lane" aria-hidden="true">${i + 1}</span><span class="fd-name">${esc(n)}</span>${pres ? `<span class="fd-role">Presidente</span>` : ""}</li>`; }).join("");
$("#values").innerHTML = S.values.map((v, i) => `<li class="reveal"><span class="ln">${i + 1}</span><span class="lv">${esc(v)}</span><span class="la" aria-hidden="true">→</span></li>`).join("");
$("#staff").innerHTML = S.staff.map(p => `<li><span><small>${esc(p.role)}</small><br><strong>${esc(p.name)}</strong></span>${badge(p.status)}</li>`).join("")
;

/* ---------- NUMERI ---------- */
if (S.stats.pending) {
  $("#totalCount").removeAttribute("data-count"); $("#totalCount").textContent = "TBD";
  $(".mega-label").textContent = S.stats.pendingLabel;
  $(".stats-grid").classList.add("pending");
} else {
$("#totalCount").dataset.count = total;
$("#totalCount").textContent = reduce ? total : 0;
}
{
  const svg = $("#genderRing"), d = stadium(110, 70, 100, 52), pm = Math.round(men / total * 1000) / 10, pf = Math.round((100 - pm) * 10) / 10;
  svg.insertAdjacentHTML("beforeend",
    `<path d="${d}" fill="none" stroke="#e3ebe8" stroke-width="20"/>
     <path id="rM" d="${d}" pathLength="100" fill="none" stroke="#147089" stroke-width="20" stroke-dasharray="${pm} 100" style="transition:opacity .3s"/>
     <path id="rF" d="${d}" pathLength="100" fill="none" stroke="#07904F" stroke-width="20" stroke-dasharray="${pf} 100" stroke-dashoffset="${-pm}" style="transition:opacity .3s"/>
     <text x="110" y="78" text-anchor="middle" style="font:900 26px Archivo,sans-serif;font-stretch:66%;fill:#182522">${pf}%</text>
     <text x="110" y="96" text-anchor="middle" style="font:600 11px Archivo,sans-serif;fill:#5B6764">donne</text>`);
  $("#genderLegend").innerHTML = [["m", "Uomini", men, pm, "#147089"], ["f", "Donne", women, pf, "#07904F"]]
    .map(([k, n, v, p, c]) => `<li><button data-g="${k}" aria-label="${n}: ${v} atleti, ${p}%"><i style="background:${c}"></i><b>${v}</b><span>${n} · ${String(p).replace(".", ",")}%</span></button></li>`).join("");
  $("#genderLegend").addEventListener("pointerover", e => { const g = e.target.closest("button")?.dataset.g; if (g) { $("#rM").style.opacity = g === "m" ? 1 : .2; $("#rF").style.opacity = g === "f" ? 1 : .2; } });
  $("#genderLegend").addEventListener("pointerleave", () => { $("#rM").style.opacity = $("#rF").style.opacity = 1; });
  $("#genderLegend").addEventListener("click", e => { const g = e.target.closest("button")?.dataset.g; if (g) setGender(g); });
}
function renderCats() {
  const k = state.gender, val = c => k === "all" ? c.m + c.f : c[k];
  const max = Math.max(...S.stats.categories.map(val), 1);
  const youthN = S.stats.categories.filter(c => c.youth).reduce((a, c) => a + val(c), 0);
  const sum = S.stats.categories.reduce((a, c) => a + val(c), 0);
  $("#cats").innerHTML = `<div class="youth-zone" style="left:0;width:calc(50% - 3px)">Settore giovanile</div>` +
    S.stats.categories.map(c => `<div class="cat${c.youth ? " youth" : ""}" title="${esc(c.name)}: ${val(c)}"><span class="val">${val(c)}</span><div class="bar" data-h="${val(c) / max * 100}"></div><span class="nm">${esc(c.name)}</span><span class="ag">${esc(c.ages)}</span></div>`).join("");
  $("#youthNote").innerHTML = `<strong>${youthN} su ${sum}</strong> (${Math.round(youthN / Math.max(sum, 1) * 100)}%) sono atleti under 18: la crescita dei giovani è il cuore della società.`;
  requestAnimationFrame(() => document.querySelectorAll(".cat .bar").forEach(b => { if ($("#cats").classList.contains("in") || reduce) b.style.height = b.dataset.h * .78 + "%"; }));
}
function setGender(g) {
  state.gender = g;
  document.querySelectorAll("#catFilter button").forEach(b => b.setAttribute("aria-pressed", b.dataset.k === g));
  renderCats();
}
$("#catFilter").addEventListener("click", e => { const b = e.target.closest("button"); if (b) setGender(b.dataset.k); });
renderCats();
$("#statsSource").innerHTML = S.stats.pending ? `Il numero di atleti sarà aggiornato con i tesserati della stagione 2027.` : `Fonte: <a href="${esc(S.stats.sourceUrl)}" rel="noopener">${esc(S.stats.source)}</a>, consultata il ${esc(S.stats.checkedOn)}. Fasce d'età indicative. ${badge(S.stats.status)}`;

/* ---------- PERCORSO ---------- */
{
  let h = "";
  for (let a = 4; a <= 17; a++) { const p = pathOf(a); h += `<button class="age" aria-pressed="false" data-age="${a}" style="--c:${COL[p.color][0]}">${a}<small>anni</small></button>`; }
  $("#ages").innerHTML = h;
  $("#ages").addEventListener("click", e => { const b = e.target.closest(".age"); if (b) setAge(+b.dataset.age === state.age ? null : +b.dataset.age); });
}
function coursesFor(from, to) { return S.schedule.courses.filter(c => c.from != null && c.from <= to && c.to >= from); }
function renderStages() {
  const sel = state.age != null ? pathOf(state.age) : null;
  $("#stages").classList.toggle("has-sel", !!sel);
  $("#stages").innerHTML = S.paths.map(p => {
    const [c, c2] = COL[p.color], list = coursesFor(state.age ?? p.from, state.age ?? p.to).filter(x => x.from <= p.to && x.to >= p.from);
    return `<article class="stage${sel === p ? " sel" : ""}" style="--c:${c};--c2:${c2}">
      ${img(p.image, p.imageAlt)}
      <div class="st-body"><div class="st-age">${p.from}–${p.to} <small>anni</small></div>
      <h3>${esc(p.name)}</h3><p>${esc(p.text)}</p>
      <ul class="tags">${p.focus.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
      <p class="st-courses">Corsi${state.age != null && sel === p ? ` per ${state.age} anni` : ""}: <strong>${list.map(x => esc(x.name)).join(", ") || "da definire"}</strong> · <a href="#corsi">vedi orari</a></p></div></article>`;
  }).join("");
}
function setAge(a) {
  state.age = a;
  document.querySelectorAll(".age").forEach(b => b.setAttribute("aria-pressed", +b.dataset.age === a));
  renderStages(); renderDay();
}
renderStages();

/* ---------- CORSI ---------- */
{
  const sc = S.schedule;
  $("#scheduleNotice").innerHTML = sc.confirmed
    ? `<div><strong>Orari stagione ${esc(sc.season)}</strong><p>Sede: ${esc(sc.venue)}.</p></div>`
    : `<div><strong>Contattaci per conoscere gli orari della stagione in corso.</strong><p>Qui sotto trovi l'organizzazione della stagione ${esc(sc.season)}, come riferimento: gli orari attuali possono essere diversi. <a href="#contatti">Chiama la segreteria</a> ${badge("verificare")}</p></div>`;
  const order = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"], full = { Lun: "Lunedì", Mar: "Martedì", Mer: "Mercoledì", Gio: "Giovedì", Ven: "Venerdì", Sab: "Sabato", Dom: "Domenica" };
  const days = order.filter(d => sc.courses.some(c => c.days.includes(d)));
  state.day = days[0];
  $("#dayTabs").innerHTML = days.map(d => `<button role="tab" id="tab-${d}" aria-selected="${d === state.day}" tabindex="${d === state.day ? 0 : -1}" data-d="${d}">${d}<small>${full[d]}</small></button>`).join("");
  const pick = d => { state.day = d; document.querySelectorAll("#dayTabs button").forEach(b => { const on = b.dataset.d === d; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; if (on) b.focus({ preventScroll: true }); }); renderDay(); };
  $("#dayTabs").addEventListener("click", e => { const b = e.target.closest("button"); if (b) pick(b.dataset.d); });
  $("#dayTabs").addEventListener("keydown", e => { const i = days.indexOf(state.day); if (e.key === "ArrowRight") pick(days[(i + 1) % days.length]); if (e.key === "ArrowLeft") pick(days[(i - 1 + days.length) % days.length]); });
}
function renderDay() {
  const list = S.schedule.courses.filter(c => c.days.includes(state.day));
  const start = c => c.time.split("-")[0], end = c => c.time.split("-")[1];
  const times = [...new Set(list.map(start))].sort();
  $("#dayBoard").setAttribute("aria-labelledby", "tab-" + state.day);
  $("#dayBoard").innerHTML = times.map(t => {
    const here = list.filter(c => start(c) === t), ends = [...new Set(here.map(end))], one = ends.length === 1 && ends[0];
    return `<div class="slot"><div class="slot-time">${esc(t)}${one ? `<small>fino alle ${esc(one)}</small>` : ""}</div><div class="slot-list">${here.map(c => {
      const known = c.from != null, p = known ? pathOf(c.from) : null, dim = known && state.age != null && !(state.age >= c.from && state.age <= c.to);
      const info = [known ? `${c.from}–${c.to} anni` : "Età da definire", !one && end(c) ? `fino alle ${end(c)}` : ""].filter(Boolean).map(esc).join(" · ");
      return `<div class="course${dim ? " dim" : ""}" style="--c:${p ? COL[p.color][0] : "#5B6764"}"><b>${esc(c.name)}</b><span>${info}</span></div>`;
    }).join("")}</div></div>`;
  }).join("");
  $("#ageFilterNote").textContent = state.age != null ? `In evidenza i corsi per ${state.age} anni. Sede: ${S.schedule.venue}.` : `Seleziona un'età nel percorso per evidenziare i corsi adatti. Sede: ${S.schedule.venue}.`;
}
renderDay();

/* ---------- SEDI ---------- */
{
  const main = S.venues.find(v => v.main), others = S.venues.filter(v => !v.main);
  $("#venueMain").innerHTML = `${img(main.image, main.name)}<div class="vm-body"><h3>${esc(main.name)}</h3><p>${main.address ? esc(main.address) + ", " : ""}${esc(main.town)} · ${esc(main.role)} ${badge(main.status)}</p><a class="btn" href="${maps(main.mapsQuery)}" target="_blank" rel="noopener">Indicazioni stradali <b aria-hidden="true">→</b></a></div>`;
  $("#venueList").innerHTML = others.map(v => `<li><span class="town">${esc(v.town)}</span><h3>${esc(v.name)}</h3><p>${esc(v.address || "Indirizzo da completare")} · ${esc(v.role)} ${badge(v.status)}</p><a href="${maps(v.mapsQuery)}" target="_blank" rel="noopener">Apri in Maps →</a></li>`).join("");
  const pos = { Melilli: [175, 70], Floridia: [80, 250], Siracusa: [310, 262] };
  const towns = [...new Set(S.venues.map(v => v.town))];
  let h = `<path class="map-coast" d="M395 20 C 330 120 360 170 340 230 S 360 320 300 350"/><text x="385" y="160" style="font:600 12px Archivo,sans-serif;fill:#147089" text-anchor="end" transform="rotate(-70 385 160)">Mar Ionio</text>`;
  h += `<path class="map-road" d="M${pos.Melilli} Q 250 160 ${pos.Siracusa}"/><path class="map-road" d="M${pos.Floridia} Q 200 280 ${pos.Siracusa}"/>`;
  towns.forEach(t => {
    const p = pos[t]; if (!p) return;
    const vs = S.venues.filter(v => v.town === t), m = vs.some(v => v.main);
    h += `<a class="map-pin" href="${maps(vs[0].mapsQuery)}" target="_blank" rel="noopener" aria-label="${esc(t)}: ${vs.length} sed${vs.length > 1 ? "i" : "e"}">
      <circle cx="${p[0]}" cy="${p[1]}" r="${m ? 26 : 20}" fill="${m ? "#07904F" : "#147089"}" opacity=".15"/>
      <circle class="core" cx="${p[0]}" cy="${p[1]}" r="11" fill="${m ? "#07904F" : "#147089"}" stroke="#fff" stroke-width="3"/>
      <text x="${p[0]}" y="${p[1] - 32}" text-anchor="middle">${esc(t)}</text>
      <text class="sub" x="${p[0]}" y="${p[1] + 40}" text-anchor="middle">${vs.length} sed${vs.length > 1 ? "i" : "e"}</text></a>`;
  });
  $("#venueMap").innerHTML += h;
}

/* ---------- MEZZOFONDO ---------- */
{
  const md = S.middleDistance, words = md.claim.split(" ");
  $("#mid-title").innerHTML = words.map(w => /ritmo/i.test(w) ? `<em>${esc(w)}</em>` : esc(w)).join(" ");
  $("#midNote").innerHTML = md.practicedText ? `${esc(md.practicedText)} ${badge(md.status)}` : md.practiced ? `Specialità praticate: ${md.practiced.map(d => esc(d) + " m").join(", ")}.` : `Distanze del mezzofondo in pista. Specialità praticate dalla società in verifica. ${badge(md.status)}`;
  const cx = 200, cy = 120, L = 170, R = 78, d = stadium(cx, cy, L, R);
  $("#lapTrack").insertAdjacentHTML("beforeend",
    `<path class="lt-surface" d="${d}"/>${[-18, -9, 9, 18].map(o => `<path class="lt-lane" d="${stadium(cx, cy, L, R + o)}"/>`).join("")}
     <path id="ltRun" class="lt-run" d="${d}" pathLength="400" stroke-dasharray="0 400"/>
     <line class="lt-line" x1="${cx + L / 2}" y1="${cy + R - 22}" x2="${cx + L / 2}" y2="${cy + R + 22}"/>
     <text x="${cx + L / 2}" y="${cy + R + 40}" text-anchor="middle" style="font:700 12px Archivo,sans-serif;fill:#5B6764">arrivo</text>
     <circle id="ltDot" class="lt-dot" r="9" cx="${cx + L / 2}" cy="${cy + R}"/>`);
  const run = $("#ltRun"), dot = $("#ltDot"), len = run.getTotalLength();
  let raf;
  const fmt = n => Number.isInteger(n) ? String(n) : String(n).replace(".", ",");
  function show(D) {
    cancelAnimationFrame(raf);
    document.querySelectorAll("#distButtons button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.d === D));
    const laps = D / 400, start = (400 - D % 400) % 400, n = Math.ceil(laps);
    $("#lapNum").textContent = fmt(laps);
    $("#lapText").textContent = `giri di pista da 400 m · ${D} m`;
    const firstLen = (400 - start) % 400 || 400;
    const segs = Array.from({ length: n }, (_, i) => i === 0 ? [0, firstLen] : [firstLen + (i - 1) * 400, 400]);
    $("#lapBars").innerHTML = segs.map(([, l]) => `<i style="flex:${l / 400}"></i>`).join("");
    const bars = [...$("#lapBars").children];
    const setAt = m => { // m = metri percorsi
      const s = (start + m) % 400, p = run.getPointAtLength(s / 400 * len);
      dot.setAttribute("cx", p.x); dot.setAttribute("cy", p.y);
      const i = segs.findIndex(([a, l]) => m < a + l), [a] = segs[i < 0 ? n - 1 : i];
      run.setAttribute("stroke-dasharray", `${m - a} 400`); run.setAttribute("stroke-dashoffset", -((start + a) % 400));
      bars.forEach((b, j) => b.style.setProperty("--f", Math.max(0, Math.min(1, (m - segs[j][0]) / segs[j][1]))));
    };
    if (reduce) { setAt(D - .01); return; }
    const dur = Math.min(900 * laps, 6000), t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / dur), e = k * k * (3 - 2 * k); setAt(e * (D - .01)); if (k < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
  }
  $("#distButtons").innerHTML = md.distances.map(D => `<button aria-pressed="false" data-d="${D}">${D} m</button>`).join("");
  $("#distButtons").addEventListener("click", e => { const b = e.target.closest("button"); if (b) show(+b.dataset.d); });
  $("#lapTrack").dataset.d = md.distances[0];
  window.__lap = show;
  // Effort chart (qualitativo)
  const ef = $("#effort"), W = 520, H = 170, base = 130;
  const pts = [[0, base], [40, 70], [80, 64], [200, 60], [270, 56], [380, 42], [440, 34], [520, 6]];
  const line = "M" + pts.map(p => p.join(" ")).join(" L");
  const lbl = [[0, "Partenza"], [130, "Ritmo gara"], [300, "Progressione"], [430, "Accelerazione finale"]];
  ef.insertAdjacentHTML("beforeend", `<defs><linearGradient id="efg" x1="0" x2="1"><stop offset="0" stop-color="#AAC80C" stop-opacity=".25"/><stop offset="1" stop-color="#07904F" stop-opacity=".35"/></linearGradient></defs>
    ${lbl.map(([x]) => `<line class="ef-tick" x1="${x + 2}" y1="0" x2="${x + 2}" y2="${base}"/>`).join("")}
    <path class="ef-area" d="${line} L${W} ${base} L0 ${base} Z"/><path class="ef-line draw" pathLength="1000" style="--len:1000;animation-play-state:paused" d="${line}"/>
    ${lbl.map(([x, t], i) => `<text class="ef-lbl" x="${i === 3 ? W - 2 : x + 6}" y="${H - 18}" text-anchor="${i === 3 ? "end" : "start"}">${t}</text>`).join("")}
    <text x="0" y="${H - 2}" style="font:600 11px Archivo,sans-serif;fill:#5B6764">sforzo →</text>`);
}

/* ---------- GARE ---------- */
$("#eventRows").innerHTML = S.events.map(e => `<tr class="${e.cancelled ? "cx" : ""}"><td class="d">${esc(e.date)}${e.year ? "/" + esc(e.year) : ""}</td><td>${esc(e.name)} ${e.festival ? '<span class="pill fest">Festival</span>' : ""} ${e.cancelled ? '<span class="pill">Annullata</span>' : ""}</td><td><span class="pill">${esc(e.type)}</span></td><td>${esc(e.level)}</td></tr>`).join("");
$("#eventsNote").innerHTML = `${esc(S.eventsNote)} <a href="${esc(S.stats.sourceUrl)}" rel="noopener">Scheda FIDAL</a>`;
$("#resultRows").innerHTML = S.results.length ? S.results.map(r => `<tr><td class="d">${esc(r.date)}</td><td>${esc(r.event)}${r.athlete ? " · " + esc(r.athlete) : ""} ${badge(r.status)}</td><td>${esc(r.discipline)}</td><td>${esc(r.category)}${r.team ? " · squadra" : ""}</td><td class="num">${esc(r.result)}</td><td class="num pos">${esc(r.position)}</td></tr>`).join("")
  : `<tr><td colspan="6" class="empty">Nessun risultato pubblicato.</td></tr>`;
{
  const f = S.festival, last = f.editions[f.editions.length - 1];
  $("#festInfo").innerHTML = `<p class="fest-ed">${last.number}ª</p><p>Ultima edizione registrata: ${esc(last.date)}${last.year ? "/" + esc(last.year) : " (anno non indicato in fonte)"} · ${esc(last.place)} ${badge(last.status)}</p>
    <p>${f.next ? `Prossima edizione: ${esc(f.next.date)}` : "Prossima edizione: data da confermare."} ${last.results ? `<a href="${esc(last.results)}">Risultati</a>` : "Risultati e archivio delle edizioni in arrivo."}</p>`;
  $("#festGallery").innerHTML = f.gallery.length ? f.gallery.map(g => `<figure style="margin:0">${img(g.src, g.alt)}</figure>`).join("")
    : [1, 2, 3].map(i => ph(`Festival del Mezzofondo ${i}`)).join("");
}

/* ---------- PROMOZIONI ---------- */
{
  const act = S.promotions.filter(p => p.active);
  if (act.length) { $("#promozioni").hidden = false; $("#promoList").innerHTML = act.map(p => `<div class="promo"><div><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div><a class="btn btn-primary" href="#contatti">Richiedi informazioni</a></div>`).join(""); }
}

/* ---------- CONTATTI ---------- */
{
  const c = S.contacts;
  $("#calls").innerHTML = [c.secretary, c.technical].map(p => `<a class="call reveal" href="tel:${esc(p.tel)}"><span class="call-role">${esc(p.label)} ${badge(p.status)}</span><span class="call-num">${esc(p.phone)}</span><span class="call-name">${esc(p.name || "Iscrizioni, corsi e orari")}</span><span class="call-go" aria-hidden="true">↗</span></a>`).join("");
  const main = S.venues.find(v => v.main);
  $("#contactExtra").innerHTML = `
    <div><h3>Come raggiungerci</h3><p>${esc(main.name)}, ${main.address ? esc(main.address) + ", " : ""}${esc(main.town)}. <a href="${maps(main.mapsQuery)}" target="_blank" rel="noopener">Indicazioni stradali</a></p></div>
    <div><h3>Email</h3><p>${c.email.value ? `<a href="mailto:${esc(c.email.value)}">${esc(c.email.value)}</a>` : "Indirizzo in aggiornamento: nel frattempo chiamaci."} ${badge(c.email.status)}</p>${c.pec?.value ? `<p><small>PEC</small> <a href="mailto:${esc(c.pec.value)}">${esc(c.pec.value)}</a></p>` : ""}</div>
    <div><h3>Sede legale</h3><p>${esc(S.club.legalAddress.value)} ${badge(S.club.legalAddress.status)}</p></div>`;
  $("#footInfo").innerHTML = `<p><strong>${esc(S.club.name)}</strong><br>Atletica leggera a Siracusa dal ${S.club.founded}<br>Codice FIDAL ${esc(S.club.fidalCode.value)}<br>${esc(S.club.legalAddress.value)}</p><p><a href="tel:${esc(c.secretary.tel)}">Segreteria ${esc(c.secretary.phone)}</a></p>`;
  $("#footLegal").innerHTML = `© ${new Date().getFullYear()} ${esc(S.club.name)}. Dati sugli atleti in forma aggregata, senza informazioni personali.` +
    (S.settings.showStatusBadges ? ` Legenda: ${["confermato", "societa", "verificare", "mancante"].map(badge).join(" ")}` : "");
}

/* ---------- NAV, SCROLL, ANIMAZIONI ---------- */
const nav = $(".nav"), burger = $("#burger"), menu = $("#menu"), lapFg = $(".lap-fg"), mcta = $(".mobile-cta");
const toggleMenu = open => { menu.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); document.body.style.overflow = open ? "hidden" : ""; };
burger.addEventListener("click", () => toggleMenu(!menu.classList.contains("open")));
menu.addEventListener("click", e => { if (e.target.closest("a")) toggleMenu(false); });
addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("open")) { toggleMenu(false); burger.focus(); } });
{ /* menu a tendina "Altro" (desktop) */
  const mb = $("#moreBtn"), mm = $("#moreMenu");
  const setMore = open => { mm.hidden = !open; mb.setAttribute("aria-expanded", open); };
  mb.addEventListener("click", e => { e.stopPropagation(); setMore(mm.hidden); if (!mm.hidden) mm.querySelector("a").focus(); });
  document.addEventListener("click", e => { if (!e.target.closest(".more")) setMore(false); });
  addEventListener("keydown", e => { if (e.key === "Escape" && !mm.hidden) { setMore(false); mb.focus(); } });
}
const onScroll = () => {
  const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
  nav.classList.toggle("scrolled", y > 30);
  lapFg.style.setProperty("--p", Math.min(100, y / Math.max(max, 1) * 100));
  mcta.classList.toggle("show", y > innerHeight * .8 && y < max - 600);
};
addEventListener("scroll", onScroll, { passive: true }); onScroll();

const links = [...document.querySelectorAll(".menu ol a[href^=\"#\"]")];
const secIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.hash === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
links.forEach(a => { const s = $(a.hash); if (s) secIO.observe(s); });

const countUp = el => {
  if (el.dataset.count == null) return;
  const to = +el.dataset.count; if (reduce) { el.textContent = to; return; }
  const t0 = performance.now(), d = 1600;
  const f = t => { const k = Math.min(1, (t - t0) / d); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f);
};
const fire = el => {
  el.classList.add("in");
  if (el.querySelector?.("#totalCount")) countUp($("#totalCount"));
  if (el.classList.contains("stats-cats")) { $("#cats").classList.add("in"); renderCats(); }
  if (el.classList.contains("lap-viz") && !el.dataset.done) { el.dataset.done = 1; window.__lap(+$("#lapTrack").dataset.d); }
  if (el.classList.contains("mid-side")) el.querySelector(".ef-line").style.animationPlayState = "running";
};
const targets = document.querySelectorAll(".reveal,.divider");
if ("IntersectionObserver" in window && !reduce) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { fire(e.target); io.unobserve(e.target); } }), { threshold: .15, rootMargin: "0px 0px -6% 0px" });
  targets.forEach(t => io.observe(t));
} else targets.forEach(fire);
}
