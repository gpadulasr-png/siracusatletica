/* Siracusatletica — pagina "I nostri campioni". Dati in data.js (champions) */
{
const S = window.SITE, C = S.champions;
const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const medal = `<svg class="medal" viewBox="0 0 64 84" role="img" aria-label="Medaglia d'oro">
  <path d="M14 0h14l10 30H24z" fill="#07904F"/><path d="M50 0H36L26 30h14z" fill="#AAC80C"/>
  <circle cx="32" cy="54" r="26" fill="#E0B43A"/><circle cx="32" cy="54" r="26" fill="url(#mg)"/>
  <circle cx="32" cy="54" r="19" fill="none" stroke="#B8892A" stroke-width="2"/>
  <text x="32" y="62" text-anchor="middle" font-family="Archivo, Arial, sans-serif" font-weight="900" font-size="22" fill="#8A6516">1</text>
  <defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF3B0" stop-opacity=".9"/><stop offset=".5" stop-color="#F2C94C" stop-opacity="0"/><stop offset="1" stop-color="#A97B1E" stop-opacity=".5"/></linearGradient></defs>
</svg>`;

$("#goldList").innerHTML = [...C.national].sort((a, b) => b.year - a.year).map((t, n) => `
  <li class="gold" style="--i:${n}">
    ${medal}
    <div class="gold-body">
      <p class="gold-title">Campione italiano · ${esc(t.year)}</p>
      <h3>${esc(t.athlete)}</h3>
      <p class="gold-ev"><strong>${esc(t.event)}</strong> · ${esc(t.category)}${t.note ? ` · ${esc(t.note)}` : ""}</p>
    </div>
    ${t.mark ? `<p class="mark">${esc(t.mark)}</p>` : ""}
  </li>`).join("");

$("#rrList").innerHTML = C.regional.map((r, n) => `
  <li class="rr" style="--i:${n}">
    <span class="rr-tag" title="Record regionale"><i></i>RR<span class="sr"> — record regionale</span></span>
    <p class="rr-ev">${esc(r.event)}</p>
    <p class="rr-who">${r.athletes.map(esc).join(" · ")}</p>
    ${r.mark ? `<p class="mark">${esc(r.mark)}</p>` : ""}
  </li>`).join("");

const c = S.contacts;
$("#footInfo").innerHTML = `<p><strong>${esc(S.club.name)}</strong><br>Atletica leggera a Siracusa dal ${S.club.founded}<br>Codice FIDAL ${esc(S.club.fidalCode.value)}<br>${esc(S.club.legalAddress.value)}</p><p><a href="tel:${esc(c.secretary.tel)}">Segreteria ${esc(c.secretary.phone)}</a></p>`;
$("#footLegal").textContent = `© ${new Date().getFullYear()} ${S.club.name}.`;

const lapFg = document.querySelector(".lap-fg");
const onScroll = () => { const max = document.documentElement.scrollHeight - innerHeight; lapFg.style.setProperty("--p", Math.min(100, scrollY / Math.max(max, 1) * 100)); };
addEventListener("scroll", onScroll, { passive: true }); onScroll();
}
