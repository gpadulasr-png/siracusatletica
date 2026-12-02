/* Siracusatletica — pagina "Dicono di noi". I contenuti stanno in data.js (press) */
{
const S = window.SITE;
const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const BADGE = { confermato: "Verificato", societa: "Dato della società", verificare: "Da verificare", mancante: "Dato mancante" };
const badge = st => (S.settings.showStatusBadges && st && st !== "confermato") ? `<span class="badge ${esc(st)}">${BADGE[st]}</span>` : "";
const fmt = d => d ? new Date(d + "T12:00:00").toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" }) : "";

const items = [...S.press].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
const sources = [...new Set(items.map(i => i.source))];
let current = "Tutte";

$("#pressFilter").innerHTML = ["Tutte", ...sources].map(s =>
  `<button type="button" aria-pressed="${s === current}" data-s="${esc(s)}">${esc(s)} <small>${s === "Tutte" ? items.length : items.filter(i => i.source === s).length}</small></button>`).join("");

const render = () => {
  const list = items.filter(i => current === "Tutte" || i.source === current);
  $("#pressCount").textContent = `${items.length} articoli · ${sources.length} testate`;
  $("#pressList").innerHTML = list.map((i, n) => `
    <li class="press-item" style="--i:${n}">
      <a href="${esc(i.url)}" target="_blank" rel="noopener">
        <span class="press-meta"><strong>${esc(i.source)}</strong>${i.kind ? ` · ${esc(i.kind)}` : ""}${i.date ? ` · <time datetime="${esc(i.date)}">${fmt(i.date)}</time>` : ""} ${badge(i.status)}</span>
        <span class="press-title">${esc(i.title)}</span>
        <span class="press-go">Leggi su ${esc(i.source)} <b aria-hidden="true">↗</b><span class="sr"> (si apre in una nuova scheda)</span></span>
      </a>
    </li>`).join("");
};
$("#pressFilter").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  current = b.dataset.s;
  $("#pressFilter").querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
  render();
});
render();

/* Recensioni */
{
  const R = S.reviews, ex = R.examples;
  $("#revBanner").hidden = !ex;
  $("#revList").innerHTML = R.items.map((r, n) => `
    <li class="rev${ex ? " is-example" : ""}" style="--i:${n}">
      ${ex ? `<span class="rev-tag">Esempio</span>` : ""}
      <svg class="rev-q" viewBox="0 0 40 30" aria-hidden="true"><path d="M0 30V17Q0 3 15 0l2 5Q8 8 8 15h8v15ZM22 30V17q0-14 15-17l2 5q-9 3-9 10h8v15Z"/></svg>
      <blockquote><p>${esc(r.text)}</p></blockquote>
      <p class="rev-who"><strong>${esc(r.author)}</strong><span>${esc(r.role)}</span></p>
    </li>`).join("");
}

const c = S.contacts;
$("#footInfo").innerHTML = `<p><strong>${esc(S.club.name)}</strong><br>Atletica leggera a Siracusa dal ${S.club.founded}<br>Codice FIDAL ${esc(S.club.fidalCode.value)}<br>${esc(S.club.legalAddress.value)}</p><p><a href="tel:${esc(c.secretary.tel)}">Segreteria ${esc(c.secretary.phone)}</a></p>`;
$("#footLegal").textContent = `© ${new Date().getFullYear()} ${S.club.name}.`;

const lapFg = document.querySelector(".lap-fg");
const onScroll = () => { const max = document.documentElement.scrollHeight - innerHeight; lapFg.style.setProperty("--p", Math.min(100, scrollY / Math.max(max, 1) * 100)); };
addEventListener("scroll", onScroll, { passive: true }); onScroll();
}
