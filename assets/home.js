(function () {
  const C = window.CATALOG;
  const byId = Object.fromEntries(C.tps.map(t => [t.id, t]));
  const NS = "http://www.w3.org/2000/svg";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const el = (tag, attrs = {}, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- Totaux ---------- */
  const nS = C.tps.reduce((a, t) => a + t.slides, 0), nC = C.tps.reduce((a, t) => a + t.commands, 0);
  document.getElementById("totals").textContent =
    `${C.tps.length} TP, ${nS} diapositives, ${nC} commandes et valeurs à saisir et ${C.tps.reduce((a, t) => a + (t.clicks || 0), 0)} clics à l'écran, sans rien installer.`;

  /* ---------- Topologie animée ---------- */
  const svg = document.getElementById("topo");
  const P = Object.fromEntries(C.tps.map(t => [t.id, t.pos]));
  const L = C.links;
  (C.zones || []).forEach(z => {
    el("rect", { x: z.x, y: z.y, width: z.w, height: z.h, rx: 10, class: "zone zone-" + z.part }, svg);
    el("text", { x: z.x + 12, y: z.y + 20, class: "zone-label zl-" + z.part }, svg).textContent = z.name;
  });

  const links = el("g", {}, svg), dots = el("g", {}, svg), packets = el("g", {}, svg), nodes = el("g", {}, svg);
  L.forEach(([a, b], i) => {
    const [x1, y1] = P[a], [x2, y2] = P[b];
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len, nx = -uy, ny = ux;
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    const pts = [[x1, y1], [mx - ux * 14, my - uy * 14], [mx + nx * 11 - ux * 2, my + ny * 11 - uy * 2],
                 [mx - nx * 11 + ux * 2, my - ny * 11 + uy * 2], [mx + ux * 14, my + uy * 14], [x2, y2]];
    const d = "M" + pts.map(p => p.map(v => v.toFixed(1)).join(",")).join(" L");
    const path = el("path", { d, id: "lk" + i, class: "link" + (reduce ? "" : " draw"), pathLength: 1 }, links);
    path.style.animationDelay = (0.15 + i * 0.09) + "s";
    [[x1 + ux * 30, y1 + uy * 30], [x2 - ux * 30, y2 - uy * 30]].forEach(([cx, cy]) => {
      const c = el("circle", { cx, cy, r: 3.6, class: "portdot" }, dots);
      c.style.animationDelay = (1.3 + i * 0.05) + "s";
      if (reduce) c.style.opacity = 1;
    });
    if (!reduce) {
      [0, 1].forEach(k => {
        const pk = el("circle", { r: 3.2, class: "packet" }, packets);
        const am = el("animateMotion", { dur: (3.4 + (i % 4) * 0.7) + "s", repeatCount: "indefinite",
          begin: (2 + i * 0.37 + k * 1.9) + "s", keyPoints: k ? "1;0" : "0;1", keyTimes: "0;1", calcMode: "linear" }, pk);
        el("mpath", { href: "#lk" + i }, am);
        pk.setAttribute("cx", -20); pk.setAttribute("cy", -20);
      });
    }
  });
  Object.entries(P).forEach(([id, [x, y]], i) => {
    const t = byId[id];
    const a = el("a", { href: "#" + id, class: "node", "aria-label": `${t.num} : ${t.title}` }, nodes);
    a.style.animationDelay = (0.5 + i * 0.08) + "s";
    if (reduce) a.style.opacity = 1;
    const g = el("g", { transform: `translate(${x},${y})` }, a);
    const b = el("g", { class: "body" }, g);
    const dark = t.part === "net" ? "#7a3b8f" : "#1f5d63", mid = t.part === "net" ? "#a05bb5" : "#2e7f86", light = t.part === "net" ? "#c48bd6" : "#4aa7ae";
    el("path", { d: "M0,-19 L16,-13 V-1 C16,9 9,15.5 0,19 C-9,15.5 -16,9 -16,-1 V-13 Z", fill: dark }, b);
    el("path", { d: "M0,-15.5 L12.5,-10.6 V-1 C12.5,7 7,12.4 0,15.3 C-7,12.4 -12.5,7 -12.5,-1 V-10.6 Z", fill: light }, b);
    el("rect", { x: -6.5, y: -3, width: 13, height: 10, rx: 1.8, fill: "#fff" }, b);
    el("path", { d: "M-4,-3 V-6 a4,4 0 0 1 8,0 V-3", fill: "none", stroke: "#fff", "stroke-width": 2.2 }, b);
    el("circle", { cx: 0, cy: 1.2, r: 1.6, fill: dark }, b);
    el("rect", { x: -0.7, y: 1.6, width: 1.4, height: 3.2, fill: dark }, b);
    void mid;
    el("text", { x: 0, y: 33 }, g).textContent = t.num.split(" · ")[0];
    el("text", { x: 0, y: 46, class: "sub" }, g).textContent = t.short;
  });

  /* ---------- Liste des TP ---------- */
  const ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>',
    doc: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2.8h8l4.2 4.2v14.2H6z M14 2.8V7h4.2 M8.8 12h6.4 M8.8 15.5h6.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    dl: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5v11 M7.5 10.5 12 15l4.5-4.5 M4.5 19.5h15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };
  const main = document.getElementById("tps");
  C.parts.forEach(p => {
   const ps = document.createElement("section");
   ps.className = "part part-" + p.key; ps.id = "part-" + p.key;
   const nC = C.tps.filter(t => t.part === p.key).reduce((a, t) => a + t.commands, 0);
   ps.innerHTML = `<div class="parthead"><span class="parttag">Partie ${p.key === "sys" ? "1" : "2"}</span><h2>${esc(p.name)}</h2>
     <p>${esc(p.lead)}</p><p class="partfacts">${p.count} TP · ${p.slides} diapositives · ${nC} saisies</p></div>`;
   main.appendChild(ps);
   p.groups.forEach(gr => {
    const gk = gr.key;
    const sec = document.createElement("section");
    sec.className = "group";
    sec.innerHTML = `<h2>${esc(gr.name)}</h2><p class="gdesc">${esc(gr.desc)}</p>`;
    C.tps.filter(t => t.group === gk).forEach(t => {
      const [n1, n2] = t.num.split(" · ");
      const art = document.createElement("article");
      art.className = "tp"; art.id = t.id;
      art.innerHTML = `
        <div class="num${n1.length > 8 ? " long" : ""}">${esc(n1)}<small>${n2 ? esc(n2) + ", " : ""}${esc(t.tool)}</small></div>
        <div>
          <h3>${esc(t.title)}</h3>
          <p>${esc(t.desc)}</p>
          <div class="cmds">${t.cmds.map(c => `<code>${esc(c)}</code>`).join("")}</div>
          <div class="facts"><span>${t.slides} diapositives</span><span>${t.commands} saisies</span>${t.clicks ? `<span>${t.clicks} clics à l'écran</span>` : ""}
            <span class="badge">Écrans reconstitués</span></div>
        </div>
        <div class="actions">
          <a class="btn btn-primary" href="simulation.html?tp=${t.id}">${ICON.play}Lancer la simulation</a>
          <a class="btn" href="${t.cr}" target="_blank" rel="noopener">${ICON.doc}Compte rendu (PDF)</a>
          <a class="btn btn-quiet" href="${t.approj}" download>${ICON.dl}Projet ActivePresenter</a>
        </div>`;
      sec.appendChild(art);
    });
    ps.appendChild(sec);
   });
  });
})();
