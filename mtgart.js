/* World Magic Card Atlas: a simple card drawing for each entry, shown while a card picture loads or where one is missing. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hueOf = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  // frame colours: [frame, inner box]
  const COL = { white: ["#f3eccb", "#fffbea"], blue: ["#2f6fb5", "#cfe3f5"], black: ["#3b3540", "#cfc8cf"], red: ["#c8432f", "#f6d2c7"], green: ["#2f7a43", "#cfe8d2"],
    multi: ["#c9a227", "#f7ebc2"], colorless: ["#9aa3ad", "#e5e8eb"], land: ["#8a6a43", "#eadfcd"], commander: ["#c96b1f", "#f6dfc8"] };
  const PIP = { White: "#f8f3d6", Blue: "#3b82f6", Black: "#3f3a44", Red: "#ef4444", Green: "#22c55e" };
  function frame(k, x) {
    const [c, inner] = COL[k] || COL.colorless, name = String(x[0] || ""), type = String(x[13] || x[9] || ""), cost = String(x[15] || "");
    const pips = (cost.match(/\{[^}]+\}/g) || []).slice(0, 6).map((p, i) => { const s = p.slice(1, -1), col = { W: PIP.White, U: PIP.Blue, B: PIP.Black, R: PIP.Red, G: PIP.Green }[s] || "#cbd5e1";
      return `<circle cx="${150 - i * 9}" cy="20" r="4" fill="${col}" stroke="#111" stroke-width=".6"/>${/^\d+$/.test(s) ? `<text x="${150 - i * 9}" y="22.3" text-anchor="middle" font-size="6" font-weight="700" fill="#111">${s}</text>` : ""}`; }).join("");
    const h = hueOf(name);
    return `<svg class="cardsvg" viewBox="0 0 220 160" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${esc(name)}">
      <rect x="62" y="6" width="96" height="148" rx="6" fill="#111"/><rect x="66" y="10" width="88" height="140" rx="4" fill="${c}"/>
      <rect x="69" y="13" width="82" height="13" rx="2" fill="${inner}"/>
      <text x="72" y="22.5" font-size="${name.length > 16 ? 5.5 : 7}" font-weight="700" fill="#111" font-family="Georgia, serif">${esc(name.length > 22 ? name.slice(0, 21) + "…" : name)}</text>${pips}
      <rect x="71" y="29" width="78" height="56" fill="hsl(${h} 45% 45%)"/><path d="M71 85l20-26 14 16 12-12 32 22z" fill="hsl(${h} 35% 28%)"/><circle cx="133" cy="42" r="7" fill="hsl(${(h + 60) % 360} 80% 80%)"/>
      <rect x="69" y="88" width="82" height="10" rx="2" fill="${inner}"/><text x="72" y="95.5" font-size="5.5" fill="#111" font-family="Georgia, serif">${esc(type.length > 30 ? type.slice(0, 29) + "…" : type)}</text>
      <rect x="69" y="101" width="82" height="44" rx="2" fill="${inner}"/>
      <rect x="74" y="108" width="70" height="2" fill="#111" opacity=".25"/><rect x="74" y="115" width="58" height="2" fill="#111" opacity=".25"/><rect x="74" y="122" width="66" height="2" fill="#111" opacity=".25"/><rect x="74" y="129" width="44" height="2" fill="#111" opacity=".25"/></svg>`;
  }
  function setSvg(x) {
    const h = hueOf(x[0]), name = String(x[0] || "");
    return `<svg class="cardsvg" viewBox="0 0 220 160" preserveAspectRatio="xMidYMid meet" role="img"><path d="M70 18h80l-6 10 6 10v84l-6 10 6 10H70l6-10-6-10V38l6-10z" fill="hsl(${h} 55% 35%)" stroke="#e7d9a8" stroke-width="2.5"/><circle cx="110" cy="68" r="22" fill="none" stroke="#e7d9a8" stroke-width="3"/><path d="M110 50l5 13h13l-10 8 4 13-12-8-12 8 4-13-10-8h13z" fill="#e7d9a8"/><text x="110" y="112" text-anchor="middle" font-size="${name.length > 18 ? 6 : 8}" font-weight="700" fill="#fff" font-family="Georgia, serif">${esc(name.length > 26 ? name.slice(0, 25) + "…" : name)}</text><text x="110" y="124" text-anchor="middle" font-size="7" fill="#e7d9a8" font-family="Inter, sans-serif">${esc(x[6] || "")}</text></svg>`;
  }
  function artistSvg(x) {
    const h = hueOf(x[0]);
    return `<svg class="cardsvg" viewBox="0 0 220 160" preserveAspectRatio="xMidYMid meet" role="img"><rect x="64" y="22" width="92" height="104" rx="3" fill="#7c5a3a"/><rect x="70" y="28" width="80" height="92" fill="hsl(${h} 45% 55%)"/><path d="M70 120l24-34 16 18 14-14 26 30z" fill="hsl(${h} 35% 30%)"/><circle cx="130" cy="48" r="9" fill="hsl(${(h + 50) % 360} 85% 80%)"/><path d="M98 126l-14 22M122 126l14 22" stroke="#7c5a3a" stroke-width="4"/></svg>`;
  }
  function draw(k, x) { return k === "set" ? setSvg(x) : k === "artist" ? artistSvg(x) : frame(k, x); }
  const strip = s => s.replace(/^<svg[^>]*>|<\/svg>$/g, "");
  const E = { hero: () => `<g transform="translate(-40 -6) scale(.9)">${strip(frame("red", ["Lightning Bolt", "h1", 0, "", "", 0, "", 1, "", "Instant", "", "", "", "Instant", "", "{R}"]))}</g><g transform="translate(70 10) scale(.8) rotate(8 110 80)">${strip(frame("blue", ["Counterspell", "h2", 0, "", "", 0, "", 2, "", "Instant", "", "", "", "Instant", "", "{U}{U}"]))}</g>` };
  window.MtgArt = { draw, E };
})();
