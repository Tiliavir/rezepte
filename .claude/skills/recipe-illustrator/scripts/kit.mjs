// Bausteine für die Rezeptbilder (Tusche & Aquarell)

import * as F from "./food.mjs";
import { at, blob, C, circ, D, INK, L, P, R, smooth } from "./lib.mjs";
export const rep = (n, f) => [...Array(n)].map((_, i) => f(i)).join("");
export const pick = (a) => a[Math.floor(R(a.length))];
export const pl = (x, y, a, k, c) =>
  `<g transform="translate(${(+x).toFixed(1)} ${(+y).toFixed(1)}) rotate(${(+a).toFixed(1)}) scale(${(+k).toFixed(3)})">${c}</g>`;
export const grp = (c, s = "s") => `<g filter="url(#w${s})">${c}</g>`;
let id = 0;
export const clipTo = (d, c) => {
  const n = `k${++id}`;
  return `<clipPath id="${n}"><path d="${d}"/></clipPath><g clip-path="url(#${n})">${c}</g>`;
};
const pol = (r) => {
  const a = R(6.283),
    d = Math.sqrt(R()) * r;
  return [Math.cos(a) * d, Math.sin(a) * d];
};
// Haufen: spec = [[anzahl, zeichenfunktion, skalierung?], ...], gut gemischt
export const pile = (r, spec, sq = 1) => {
  const o = [];
  for (const [n, f, k = 1] of spec) for (let i = 0; i < n; i++) o.push([f, k]);
  for (let i = o.length - 1; i > 0; i--) {
    const j = Math.floor(R(i + 1));
    [o[i], o[j]] = [o[j], o[i]];
  }
  // Sonnenblumen-Verteilung mit Streuung: gleichmässig, aber nicht starr; Zeichenreihenfolge gemischt
  const N = o.length,
    p = R(6.28),
    e = r / Math.sqrt(N),
    q = o.map(([f, k], i) => {
      const a = i * 2.39996 + p,
        d = Math.sqrt((i + 0.5) / N) * r;
      return [
        R(),
        pl(Math.cos(a) * d + R(-e, e) * 0.7, (Math.sin(a) * d + R(-e, e) * 0.7) * sq, R(360), k * R(0.88, 1.12), f()),
      ];
    });
  return grp(
    q
      .sort((a, b) => a[0] - b[0])
      .map((x) => x[1])
      .join(""),
  );
};
export const ring = (n, r, f, k = 1, a0 = 0) =>
  rep(n, (i) => {
    const a = a0 + (i / n) * 6.283;
    return grp(pl(Math.cos(a) * r, Math.sin(a) * r, a * 57.3, k, f(i)));
  });
export const bowl = (rim, base, c, r = 430) =>
  at(0, 0, 0, 1, C(0, 0, r, rim) + C(0, 0, r - 20, "#f6f1e6") + C(0, 0, r - 50, base), "l") + clipTo(circ(r - 53), c);
export const plate = (line = "#4f6f58", r = 430) =>
  at(0, 0, 0, 1, C(0, 0, r, "#fdfaf2") + L(circ(r - 22), line, 6, 0.7) + C(0, 0, r - 92, "#f8f3e8", { sw: 3 }), "l");
export const pot = (col, base, c, r = 430) =>
  at(
    0,
    0,
    0,
    1,
    P(`M${-r - 92} -80Q${-r - 112} 0 ${-r - 92} 80L${-r + 40} 96L${-r + 40} -96Z`, col) +
      P(`M${r + 92} -80Q${r + 112} 0 ${r + 92} 80L${r - 40} 96L${r - 40} -96Z`, col) +
      P(`M${-r - 60} -42Q${-r - 72} 0 ${-r - 60} 42L${-r - 14} 46L${-r - 14} -46Z`, "#fbf7ee") +
      P(`M${r + 60} -42Q${r + 72} 0 ${r + 60} 42L${r + 14} 46L${r + 14} -46Z`, "#fbf7ee") +
      C(0, 0, r, col) +
      C(0, 0, r - 22, "#f3ede0") +
      C(0, 0, r - 46, base),
    "l",
  ) + clipTo(circ(r - 49), c);
export const pan = (c, r = 430) =>
  at(
    0,
    0,
    0,
    1,
    P(`M${r - 40} -44L${r + 420} -34Q${r + 450} 0 ${r + 420} 34L${r - 40} 44Z`, "#4a4d50") +
      C(0, 0, r, "#4a4d50") +
      C(0, 0, r - 26, "#63676a") +
      L(`M${-r + 80} -120Q${-r + 130} -280 -80 ${-r + 70}`, "#8d9194", 9, 0.6),
    "l",
  ) + c;
export const board = (w = 620, h = 440, c = "#c9955c") =>
  at(
    0,
    0,
    0,
    1,
    P(
      `M${-w + 40} ${-h}L${w - 40} ${-h}Q${w} ${-h} ${w} ${-h + 40}L${w} ${h - 40}Q${w} ${h} ${w - 40} ${h}L${-w + 40} ${h}Q${-w} ${h} ${-w} ${h - 40}L${-w} ${-h + 40}Q${-w} ${-h} ${-w + 40} ${-h}Z`,
      c,
    ) +
      rep(9, (i) =>
        L(
          `M${-w + 30} ${-h + 60 + (i * (2 * h - 120)) / 8}Q0 ${-h + 60 + (i * (2 * h - 120)) / 8 + R(-26, 26)} ${w - 30} ${-h + 60 + (i * (2 * h - 120)) / 8}`,
          "#9a683a",
          3.5,
          0.35,
        ),
      ),
    "l",
  );
export const parchment = (w = 640, h = 470) =>
  at(
    0,
    0,
    0,
    1,
    P(`M${-w} ${-h + 14}L${w - 10} ${-h}L${w} ${h - 10}L${-w + 14} ${h}Z`, "#f6ecd6") +
      rep(5, () => L(`M${R(-w + 40, w - 200)} ${R(-h + 40, h - 40)}l${R(90, 190)} ${R(-40, 40)}`, "#d9c9a4", 4, 0.6)),
    "l",
  );
export const dish = (w = 600, h = 420, col = "#4f6f58", base = "#f6efe0") => {
  const rr = (w, h, r) =>
    `M${-w + r} ${-h}L${w - r} ${-h}Q${w} ${-h} ${w} ${-h + r}L${w} ${h - r}Q${w} ${h} ${w - r} ${h}L${-w + r} ${h}Q${-w} ${h} ${-w} ${h - r}L${-w} ${-h + r}Q${-w} ${-h} ${-w + r} ${-h}Z`;
  return {
    back: at(
      0,
      0,
      0,
      1,
      P(rr(w, h, 90), col) + P(rr(w - 24, h - 24, 74), "#f3ede0") + P(rr(w - 44, h - 44, 60), base),
      "l",
    ),
    path: rr(w - 47, h - 47, 58),
  };
};
export const smallBowl = (rim, fill, deco = "", r = 135) =>
  at(0, 0, 0, 1, C(0, 0, r, rim) + C(0, 0, r - 14, "#f6f1e6") + C(0, 0, r - 30, fill), "m") +
  clipTo(circ(r - 32), deco);
export const ovalPlate = (y = 0, w = 640, c = "#b3204a") =>
  at(
    0,
    y,
    0,
    1,
    P(`M${-w} 0C${-w} -74 ${w} -74 ${w} 0C${w} 62 ${w * 0.56} 94 0 94C${-w * 0.56} 94 ${-w} 62 ${-w} 0Z`, "#fdfaf2") +
      L(`M${-w + 44} 14C${-w * 0.8} 68 ${w * 0.8} 68 ${w - 44} 14`, c, 6, 0.6),
    "l",
  );
// --- Stücke ---
export const dice =
  (c, hi, s = 26) =>
  () => {
    const j = () => R(-s * 0.16, s * 0.16);
    return (
      P(
        `M${-s + j()} ${-s + j()}Q0 ${-s * 1.12} ${s + j()} ${-s + j()}Q${s * 1.12} 0 ${s + j()} ${s + j()}Q0 ${s * 1.12} ${-s + j()} ${s + j()}Q${-s * 1.12} 0 ${-s + j()} ${-s + j()}Z`,
        c,
        { sw: 3.5 },
      ) +
      P(`M${-s * 0.6} ${-s * 0.62}L${s * 0.5} ${-s * 0.66}L${s * 0.36} ${-s * 0.1}L${-s * 0.55} ${-s * 0.05}Z`, hi, {
        line: 0,
        op: 0.75,
      })
    );
  };
export const mango = dice("#f3a62c", "#fbd173"),
  avo = dice("#a9c45a", "#e4e9a0"),
  tom = dice("#d8382a", "#f28a6c"),
  pepR = dice("#cf2a2a", "#f07a62", 20),
  pepY = dice("#f0c02e", "#fbe58a"),
  cuke = dice("#b9d88a", "#eef5cf", 22),
  carD = dice("#ee8a2c", "#f9bd78", 17),
  celD = dice("#a7cb74", "#dcedb6", 18),
  lyoner = dice("#eba6a0", "#fad3cc", 24),
  onR = () => P(`M-20 6Q0 -22 20 6Q0 -4 -20 6Z`, "#a8386e", { sw: 3 }),
  onW = () => P(`M-20 6Q0 -22 20 6Q0 -4 -20 6Z`, "#f7efd8", { sw: 3 }),
  tofu = () => dice("#eccb8c", "#fdf3d6", 32)();
export const pea = () => C(0, 0, 17, "#79b544", { sw: 3 }) + D(-5, -5, 5, "#d0eb9c");
export const chick = () => P(blob(23, 20, 0.05, 8), "#e8c884", { sw: 3 }) + D(-6, -6, 6, "#f9e7bb");
export const carS = () => C(0, 0, 31, "#ee8a2c", { sw: 3.5 }) + L(circ(17), "#f9bd78", 5, 0.9);
export const chTom = () =>
  C(0, 0, 37, "#d5301f", { sw: 3.5 }) +
  D(0, 0, 28, "#ee6a45") +
  rep(3, (i) => {
    const a = i * 2.09;
    return `<ellipse cx="${Math.cos(a) * 14}" cy="${Math.sin(a) * 14}" rx="8" ry="6" fill="#f9b071"/>`;
  });
export const spr = () => F.ring();
export const cor = () =>
  pl(
    0,
    0,
    0,
    0.62,
    P(
      smooth([
        [0, 30],
        [14, 16],
        [34, 18],
        [28, 2],
        [36, -14],
        [16, -14],
        [10, -32],
        [0, -20],
        [-10, -32],
        [-16, -14],
        [-36, -14],
        [-28, 2],
        [-34, 18],
        [-14, 16],
      ]),
      pick(["#4f9a43", "#5fae4e", "#3f8a3f"]),
      { sw: 5 },
    ) + L("M0 26L0 -10", "#b4dd8c", 4),
  );
export const par = () =>
  pl(
    0,
    0,
    0,
    0.5,
    P(
      smooth([
        [0, 34],
        [10, 12],
        [36, 14],
        [24, -2],
        [34, -20],
        [12, -12],
        [0, -36],
        [-12, -12],
        [-34, -20],
        [-24, -2],
        [-36, 14],
        [-10, 12],
      ]),
      pick(["#3f8a3f", "#57a048"]),
      { sw: 5 },
    ),
  );
export const cashew = () =>
  L("M-20 10Q-6 -20 22 4", INK, 27) + L("M-20 10Q-6 -20 22 4", "#eccf98", 20) + L("M-16 6Q-4 -14 14 0", "#fbecc8", 5);
export const pine = () => P("M-19 0Q-6 -12 19 0Q-6 12 -19 0Z", "#ecc987", { sw: 3 });
export const mush = () =>
  P("M-46 6C-50 -40 50 -40 46 6C40 20 22 14 14 12L16 44Q0 54 -16 44L-14 12C-22 14 -40 20 -46 6Z", "#e3c79c", {
    sw: 3.5,
  }) + P("M-34 4C-30 -16 30 -16 34 4Q18 4 10 2L-10 2Q-18 4 -34 4Z", "#8f6a49", { line: 0, op: 0.75 });
export const mushC = () =>
  P(
    "M-46 6C-50 -40 50 -40 46 6C40 20 22 14 14 12L16 44Q0 54 -16 44L-14 12C-22 14 -40 20 -46 6Z",
    pick(["#c98f52", "#b27a44", "#d8a468"]),
    { sw: 3.5 },
  ) + P("M-34 4C-30 -16 30 -16 34 4Q18 4 10 2L-10 2Q-18 4 -34 4Z", "#7a5232", { line: 0, op: 0.75 });
export const rice =
  (c = "#fdf8ea") =>
  () =>
    L("M-13 0Q0 -4 13 0", "#b5a588", 14) + L("M-13 0Q0 -4 13 0", c, 9);
export const grain =
  (c, b = "#a77a3c", r = 7) =>
  () =>
    D(0, 0, r + 2, b, 0.8) + D(0, 0, r, c);
export const spin = () =>
  pl(
    0,
    0,
    0,
    0.72,
    P(
      smooth([
        [0, 50],
        [22, 30],
        [36, 0],
        [24, -36],
        [0, -54],
        [-24, -36],
        [-36, 0],
        [-22, 30],
      ]),
      pick(["#3f7d35", "#4d8f3c", "#357038"]),
      { sw: 5 },
    ) + L("M0 78L0 -36M0 10L18 -8M0 10L-18 -8", "#a4cf7c", 4),
  );
export const ruc = () =>
  pl(
    0,
    0,
    0,
    0.95,
    P(
      smooth([
        [0, 60],
        [6, 20],
        [26, 14],
        [10, -2],
        [36, -22],
        [14, -28],
        [34, -58],
        [16, -84],
        [0, -92],
        [-16, -84],
        [-34, -58],
        [-14, -28],
        [-36, -22],
        [-10, -2],
        [-26, 14],
        [-6, 20],
      ]),
      pick(["#4d8f3c", "#3f7d35"]),
      { sw: 4 },
    ) + L("M0 84L0 -78", "#a9d080", 4),
  );
export const strip =
  (c, hi, l = 62, w = 17) =>
  () => {
    const b = R(-22, 22);
    return (
      L(`M${-l} 0Q0 ${b} ${l} 0`, INK, w + 8) +
      L(`M${-l} 0Q0 ${b} ${l} 0`, c, w) +
      L(`M${-l + 8} -2Q0 ${b - 3} ${l - 8} -2`, hi, w * 0.3, 0.8)
    );
  };
export const sugar = () =>
  P("M-58 0C-34 -28 40 -26 60 -4C36 26 -34 26 -58 0Z", "#79b544", { sw: 3.5 }) + L("M-44 0Q0 -8 46 -2", "#c8e69a", 4);
export const chili = () =>
  P("M-52 -8C-20 -20 30 -12 56 14C24 8 -20 10 -50 8Z", "#b5161d", { sw: 3.5 }) +
  L("M-52 0L-66 -6", "#6b7d36", 7) +
  L("M-34 -6Q0 -8 26 2", "#f07a62", 3.5, 0.8);
export const floret = () =>
  L("M0 44L0 8", INK, 24) +
  L("M0 44L0 8", "#a9cf72", 16) +
  P(blob(40, 32, 0.1, 10, 0, -10), "#4f8f3d", { sw: 3.5 }) +
  rep(12, () => D(R(-28, 28), R(-32, 10), 5, "#7dbb58", 0.9));
export const pepper = (n, r) =>
  rep(n, () => {
    const [x, y] = pol(r);
    return D(x, y, R(2, 4.5), "#4a342a", 0.8);
  });
export const spots = (n, r, cs, a, b, op = 0.8, sq = 1) =>
  rep(n, () => {
    const [x, y] = pol(r);
    return D(x, y * sq, R(a, b), pick(cs), op);
  });
export const dust = (n, r, x0 = 0, y0 = 0, sq = 1) =>
  rep(n, () => {
    const [x, y] = pol(r);
    return D(x0 + x, y0 + y * sq, R(2.5, 8), "#ffffff", R(0.45, 0.95));
  });
export const salmon = (w = 170, h = 84) =>
  P(
    smooth([
      [-w, -h * 0.5],
      [-w * 0.4, -h],
      [w * 0.5, -h * 0.94],
      [w, -h * 0.45],
      [w * 0.98, h * 0.5],
      [w * 0.4, h],
      [-w * 0.5, h * 0.96],
      [-w * 1.02, h * 0.4],
    ]),
    "#f0906a",
  ) +
  rep(5, (i) => L(`M${-w * 0.72 + i * w * 0.34} ${-h * 0.7}q${w * 0.18} ${h * 0.7} 0 ${h * 1.4}`, "#fbd0b4", 7, 0.85));
export const patty = (c, sear, fl = [], rx = 118, ry = 106) =>
  P(blob(rx, ry, 0.045, 14), c) +
  P(blob(rx * 0.78, ry * 0.76, 0.1, 12), sear, { line: 0, op: 0.5 }) +
  rep(fl.length ? 26 : 0, () => {
    const [x, y] = pol(rx * 0.82);
    return D(x, y * 0.9, R(4, 10), pick(fl), 0.9);
  }) +
  L(`M${-rx * 0.55} ${-ry * 0.5}Q0 ${-ry * 0.86} ${rx * 0.5} ${-ry * 0.5}`, "#ffffff", 7, 0.28);
export const swirl = (c, r = 200) =>
  [1, 0.68, 0.38]
    .map((k) =>
      L(
        `M${-r * k} ${r * k * 0.3}C${-r * k} ${-r * k * 1.1} ${r * k * 0.8} ${-r * k * 1.1} ${r * k} ${-r * k * 0.05}C${r * k * 1.05} ${r * k * 0.7} ${-r * k * 0.1} ${r * k} ${-r * k * 0.4} ${r * k * 0.55}`,
        c,
        20 * k + 8,
        0.8,
      ),
    )
    .join("");
// --- Kuchen von oben, angeschnitten ---
export const cutCake = (cake, crumb = "#a8642f", line = "#4f6f58") => {
  const rr = 470,
    pt = (a) => [Math.cos(a / 57.2958) * rr, Math.sin(a / 57.2958) * rr],
    [x0, y0] = pt(-8),
    [x1, y1] = pt(37),
    k = 0.85;
  const w = `M0 0L${x0} ${y0}A${rr} ${rr} 0 0 1 ${x1} ${y1}Z`,
    rest = `M0 0L${x1} ${y1}A${rr} ${rr} 0 1 1 ${x0} ${y0}Z`,
    cut = L(`M${x0 * k} ${y0 * k}L0 0L${x1 * k} ${y1 * k}`, INK, 7);
  return (
    at(0, 0, 0, 1, C(0, 0, 505, "#fdfaf2") + L(circ(484), line, 6, 0.7), "l") +
    rep(24, () => D(R(60, 330), R(-20, 170), R(3, 7), crumb, 0.8)) +
    grp(clipTo(rest, cake) + cut, "m") +
    `<g filter="url(#wm)"><g transform="translate(62 17)">${clipTo(w, cake)}${cut}</g></g>`
  );
};
export const round = (rim, top, deco, r = 400) =>
  at(0, 0, 0, 1, P(blob(r, r, 0.012, 20), rim) + C(0, 0, r - 26, top, { sw: 3 }), "l") + clipTo(circ(r - 28), deco);
// --- Kuchenstück von der Seite --- layers von oben nach unten: {h,c,d(u,v)=>deko,n}
export const slice = ({ layers, top, topDeco = "", crust, plateC }) => {
  const X = (u) => -400 + 700 * u,
    Y = (u, v) => 70 * u + v;
  let v = 0,
    o = "";
  const H = layers.reduce((a, l) => a + l.h, 0),
    y0 = -H + 215;
  for (const l of layers) {
    const q = (a, b) => `M${X(0)} ${Y(0, a)}L${X(1)} ${Y(1, a)}L${X(1)} ${Y(1, b)}L${X(0)} ${Y(0, b)}Z`;
    o +=
      P(q(v, v + l.h), l.c) +
      P(`M${X(1)} ${Y(1, v)}L390 ${-120 + v}L390 ${-120 + v + l.h}L${X(1)} ${Y(1, v + l.h)}Z`, crust || l.s || l.c);
    o += clipTo(
      `M${X(0)} ${Y(0, v)}L${X(1)} ${Y(1, v)}L390 ${-120 + v}L390 ${-120 + v + l.h}L${X(1)} ${Y(1, v + l.h)}L${X(0)} ${Y(0, v + l.h)}Z`,
      rep(l.n || 0, () => {
        const u = R(0.02, 1.1);
        return pl(X(u), Y(u, v + R(0.12, 0.88) * l.h), R(360), 1, l.d());
      }) +
        P(`M${X(1)} ${Y(1, v)}L390 ${-120 + v}L390 ${-120 + v + l.h}L${X(1)} ${Y(1, v + l.h)}Z`, "#5a2c10", {
          line: 0,
          op: 0.14,
        }),
    );
    v += l.h;
  }
  const tri = `M${X(0)} 0L${X(1)} 70L390 -120Z`;
  return `${ovalPlate(300, 600, plateC)}<g transform="translate(0 ${y0})">${grp(o + P(tri, top) + topDeco, "m")}</g>`;
};
export const inTri = (m = 0.1) => {
  for (;;) {
    const u = R(0.12, 0.98),
      t = R(m, 1 - m);
    const x = -400 + (700 + 90 * t) * u,
      y = 70 * u - 190 * t * u;
    return [x, y];
  }
};
// --- Runder Kuchen von der Seite ---
export const cakeSide = ({ side, top, h = 190, deco = "", sideDeco = "", topH = 0, topC, plateC }) => {
  const r = 430,
    ry = 125,
    body = (a, b) =>
      `M${-r} ${a}L${-r} ${b}C${-r} ${b + ry * 1.33} ${r} ${b + ry * 1.33} ${r} ${b}L${r} ${a}C${r} ${a + ry * 1.33} ${-r} ${a + ry * 1.33} ${-r} ${a}Z`,
    el = (y) =>
      `M${-r} ${y}C${-r} ${y - ry * 1.33} ${r} ${y - ry * 1.33} ${r} ${y}C${r} ${y + ry * 1.33} ${-r} ${y + ry * 1.33} ${-r} ${y}Z`;
  return (
    ovalPlate(235, 640, plateC) +
    `<g transform="translate(0 ${30 - h / 2 + 40})">` +
    grp(
      P(body(0, h), side) +
        clipTo(body(0, h), sideDeco) +
        (topH
          ? P(
              `M${-r} 0` +
                `C${-r} ${ry * 1.33} ${r} ${ry * 1.33} ${r} 0L${r} ${topH}Q${r - 20} ${topH + 44} ${r - 60} ${topH + 46}Q${r - 110} ${topH + 40} ${r - 130} ${topH + 92}Q${r - 170} ${topH + 126} ${r - 215} ${topH + 76}Q240 ${topH + 72} 130 ${topH + 96}Q80 ${topH + 150} 30 ${topH + 108}Q-40 ${topH + 84} -120 ${topH + 92}Q-170 ${topH + 140} -215 ${topH + 80}Q${-r + 130} ${topH + 50} ${-r + 90} ${topH + 56}Q${-r + 40} ${topH + 70} ${-r} ${topH}Z`,
              topC || top,
            )
          : "") +
        P(el(0), top),
      "m",
    ) +
    deco +
    "</g>"
  );
};
// --- Burger ---
export const burgerStack = (layers, { bun = "#d9923f", crumb = "#f7e0b0", seeds = ["#fdf3d8"], n = 50 } = {}) => {
  const yb = 330;
  let y = 0,
    o = "";
  o += at(
    0,
    yb + 136,
    0,
    1,
    P("M-520 -34Q-520 -58 -490 -58L490 -58Q520 -58 520 -34L520 14Q520 40 490 40L-490 40Q-520 40 -520 14Z", "#b9824c") +
      L("M-480 -30Q-200 -44 60 -28T480 -34M-470 6Q-100 -8 200 10T470 4", "#8a5a2e", 4, 0.7),
    "l",
  );
  o += at(
    0,
    yb,
    0,
    1,
    P("M-330 -40Q0 -56 330 -40C348 30 300 80 240 82L-240 82C-300 80 -348 30 -330 -40Z", bun) +
      P("M-326 -40Q0 -56 326 -40Q0 -14 -326 -40Z", crumb, { line: 0 }),
    "l",
  );
  y = yb - 40;
  for (const [h, f] of layers) {
    o += `<g transform="translate(0 ${y - h / 2})">${f()}</g>`;
    y -= h;
  }
  o += at(
    0,
    y,
    0,
    1,
    P("M-345 4C-356 -150 -180 -262 0 -262C180 -262 356 -150 345 4C330 26 -330 26 -345 4Z", bun) +
      L("M-250 -112Q-190 -198 -80 -222", "#ffe9bd", 18, 0.5) +
      rep(n, () => {
        const a = R(-1, 1),
          yy = R(-242, -52),
          w = Math.sqrt(Math.max(0, 1 - (yy / 264) ** 2)) * 300;
        return pl(a * w, yy, R(180), 1, P("M-11 0Q0 -8 11 0Q0 8 -11 0Z", pick(seeds), { sw: 2 }));
      }),
    "l",
  );
  return o;
};
export const B = {
  patty:
    (c = "#7a4426") =>
    () =>
      grp(
        P(
          smooth([
            [-345, -6],
            [-310, -46],
            [-200, -54],
            [-60, -50],
            [90, -56],
            [230, -50],
            [322, -40],
            [346, 2],
            [318, 42],
            [190, 50],
            [30, 46],
            [-140, 52],
            [-310, 42],
          ]),
          c,
        ) + rep(60, () => D(R(-315, 315), R(-34, 34), R(4, 10), pick(["#5d3219", "#a06a40", "#4a2412"]), 0.7)),
        "m",
      ),
  cheese: () =>
    grp(P("M-338 -6L338 -6L342 8L250 12L214 58L176 14L40 14L-6 66L-52 14L-190 12L-226 48L-262 12L-342 8Z", "#f3a92c")),
  salad: () =>
    grp(
      P(
        `M-352 0` +
          rep(14, (i) => `Q${-327 + i * 50} ${i % 2 ? -34 : -22} ${-302 + i * 50} ${R(-6, 4)}`) +
          `L352 6` +
          rep(14, (i) => `Q${327 - i * 50} ${i % 2 ? 46 : 26} ${302 - i * 50} ${R(6, 18)}`) +
          "Z",
        "#7dba4a",
      ) + rep(12, (i) => L(`M${-310 + i * 56} -10q10 14 ${R(-6, 12)} 28`, "#cbe89a", 4, 0.8)),
    ),
  tomato: () =>
    grp(
      rep(4, (i) =>
        pl(
          -240 + i * 160,
          R(-4, 4),
          R(-3, 3),
          1,
          P("M-100 -14Q0 -24 100 -14Q112 0 100 14Q0 24 -100 14Q-112 0 -100 -14Z", "#d5301f") +
            L("M-84 -6Q0 -14 84 -6", "#f59a7c", 6, 0.8),
        ),
      ),
    ),
  pickle: () =>
    grp(
      rep(7, (i) =>
        pl(
          -270 + i * 90,
          R(-4, 4),
          R(-6, 6),
          1,
          P("M-54 -9Q0 -20 54 -9Q62 0 54 10Q0 20 -54 10Q-62 0 -54 -9Z", "#7f9c3c") +
            L("M-42 -3Q0 -10 42 -3", "#c9dc8c", 5, 0.9),
        ),
      ),
    ),
  bacon: () =>
    grp(
      [0, 1]
        .map((k) => {
          const d = `M${-350 + k * 20} ${k * 12 - 6}${rep(12, (i) => `q29 ${(i + k) % 2 ? -34 : 34} 58 0`)}`;
          return L(d, INK, 34) + L(d, "#a8322c", 26) + L(d, "#f3c3a8", 7);
        })
        .join(""),
    ),
  onionC: () =>
    grp(rep(34, () => pl(R(-300, 300), R(-14, 14), R(-28, 28), 1, strip("#8a4a22", "#d49a5a", R(36, 66), 10)()))),
  onion: () =>
    grp(
      rep(8, (i) =>
        pl(
          -280 + i * 80,
          R(-3, 3),
          R(-4, 4),
          1,
          P("M-56 -7Q0 -18 56 -7Q64 0 56 8Q0 18 -56 8Q-64 0 -56 -7Z", "#fbf4e4") +
            L("M-44 -2Q0 -9 44 -2", "#c9b98f", 3),
        ),
      ),
    ),
  sauce:
    (c = "#e9925e") =>
    () =>
      grp(
        P(
          "M-326 -4Q0 -14 326 -4Q330 8 292 12Q284 50 262 46Q244 42 246 12L128 12Q118 66 92 62Q68 58 74 12L-120 12Q-126 48 -148 46Q-170 42 -166 12L-262 12Q-268 60 -288 56Q-306 50 -300 12Q-330 8 -326 -4Z",
          c,
        ),
      ),
  avo: () =>
    grp(
      rep(9, (i) =>
        pl(
          -300 + i * 75,
          R(-4, 4),
          R(-8, 8),
          1,
          P("M-66 16C-56 -34 56 -34 66 16C36 0 -36 0 -66 16Z", "#a9c45a") +
            P("M-54 8C-40 -20 40 -20 54 8C30 -6 -30 -6 -54 8Z", "#eceba0", { line: 0 }),
        ),
      ),
    ),
  shreds: () =>
    grp(
      rep(150, () =>
        pl(
          R(-316, 316),
          R(-40, 40),
          R(-34, 34),
          1,
          strip(pick(["#a8431f", "#c25a2a", "#8e3517", "#d27a3c"]), "#f0a868", R(28, 58), 13)(),
        ),
      ),
    ),
};
// --- Gläser ---
export const jar = ({ fill, bits, lid = "#c9a24a", lidD = "#94712a", wash = "" }) => {
  const inn =
    "M-232 -175C-300 -165 -315 -150 -315 -100L-315 340Q-315 400 -255 400L255 400Q315 400 315 340L315 -100C315 -150 300 -165 232 -175Q0 -190 -232 -175Z";
  return (
    at(
      0,
      0,
      0,
      1,
      P(
        "M-250 -270C-330 -250 -345 -200 -345 -130L-345 350Q-345 430 -265 430L265 430Q345 430 345 350L345 -130C345 -200 330 -250 250 -270Z",
        "#e3ece7",
      ),
      "l",
    ) +
    at(0, 0, 0, 1, P(inn, fill), "m") +
    clipTo(inn, wash + grp(rep(bits[0], () => pl(R(-290, 290), R(-150, 385), R(360), 1, bits[1]())))) +
    at(
      0,
      0,
      0,
      1,
      P(
        "M-272 -400Q-272 -424 -248 -424L248 -424Q272 -424 272 -400L272 -290Q272 -268 248 -268L-248 -268Q-272 -268 -272 -290Z",
        lid,
      ) +
        rep(26, (i) => L(`M${-252 + i * 20} -372L${-252 + i * 20} -286`, lidD, 4, 0.5)) +
        L("M-250 -396Q0 -410 250 -396", "#ffffff", 9, 0.45),
      "m",
    ) +
    at(
      0,
      0,
      0,
      1,
      L("M-278 -110L-278 330", "#fff", 20, 0.5) +
        L("M-240 -80L-240 60", "#fff", 9, 0.4) +
        L("M282 60L282 320", "#fff", 10, 0.35),
    )
  );
};
export const glass = (c, W0 = 300, W1 = 235) => {
  const g = `M${-W0} -430L${-W1} 400Q${-W1} 440 ${-W1 + 40} 440L${W1 - 40} 440Q${W1} 440 ${W1} 400L${W0} -430Z`,
    inn = `M${-W0 + 18} -405L${-W1 + 17} 370Q${-W1 + 20} 400 ${-W1 + 50} 400L${W1 - 50} 400Q${W1 - 20} 400 ${W1 - 17} 370L${W0 - 18} -405Z`;
  return (
    at(0, 0, 0, 1, P(g, "#e3ece7"), "l") +
    clipTo(inn, c) +
    at(
      0,
      0,
      0,
      1,
      L(`M${-W0 + 36} -385L${-W1 + 40} 330`, "#fff", 16, 0.55) +
        L(`M${W0 - 46} -370L${W0 - 66} -60`, "#fff", 9, 0.5) +
        `<path d="${g}" fill="none" stroke="${INK}" stroke-width="6"/>`,
    )
  );
};
export { INK };
