import { at, blob, C, circ, clip, D, L, P, R, smooth, T } from "./lib.mjs";

const range = (n, fn) => [...Array(n)].map((_, i) => fn(i)).join("");
const leafD = (l, w) => `M0 0C${w} ${-l * 0.2} ${w} ${-l * 0.7} 0 ${-l}C${-w} ${-l * 0.7} ${-w} ${-l * 0.2} 0 0Z`;
export const leaf = (l, w, c, v, n = 4) =>
  P(leafD(l, w), c) +
  L(`M0 -4L0 ${-l * 0.88}`, v, 3) +
  range(n, (i) => {
    const y = -l * (0.18 + i * 0.16),
      x = w * 0.5;
    return L(`M0 ${y}L${x} ${y - l * 0.12}M0 ${y}L${-x} ${y - l * 0.12}`, v, 2, 0.8);
  });
export const basil = () => leaf(95, 42, "#4d8a3d", "#8fbf6a");
export const sorrel = () => L("M0 0L0 45", "#b3204a", 8) + leaf(170, 58, "#5f9a44", "#b3204a", 5);
export const coriander = (k = 3) =>
  T("M0 90C4 50 -4 20 0 0", "#6fa24a", 5) +
  range(k, (i) => {
    const a = (i - (k - 1) / 2) * 62;
    return `<g transform="rotate(${a}) translate(0 -8)">${L("M0 8L0 -20", "#6fa24a", 5)}<g transform="translate(0 -44)">${P(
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
      "#4f9a43",
    )}${L("M0 24L0 -10M0 8L18 0M0 8L-18 0", "#a4d27c", 2.5)}</g></g>`;
  });
export const onion = () =>
  P(blob(92, 86, 0.02), "#c98a4b") +
  P(blob(82, 76, 0.02), "#fbf3e2", { line: 0 }) +
  [66, 51, 36, 20].map((r) => L(circ(r), "#c9b98f", 4)).join("") +
  D(0, 0, 8, "#cfe0a0");
export const sprout = (l = 90) =>
  T(`M0 0C${l * 0.2} ${-l * 0.3} ${-l * 0.15} ${-l * 0.7} ${l * 0.12} ${-l}`, "#fbf8ea", 8) +
  P(blob(13, 9, 0.05, 8, l * 0.14, -l), "#e8cf69", { sw: 3 });
export const cress = (l = 110) =>
  T(`M0 0Q12 ${-l * 0.5} 0 ${-l}`, "#e79ab0", 5) +
  `<g transform="translate(0 ${-l})">${P("M0 4C-10 -26 -40 -22 -34 -4C-30 8 -10 10 0 4Z", "#4f9a43", { sw: 3 })}${P("M0 4C10 -26 40 -22 34 -4C30 8 10 10 0 4Z", "#64ad50", { sw: 3 })}</g>`;
export const ring = () => C(0, 0, 17, "#5fa243", { sw: 3 }) + D(0, 0, 11, "#d8ecae") + D(0, 0, 5, "#8dbb5e");
export const beef = () =>
  P(blob(118, 66, 0.13, 12), "#a5796a") +
  P(blob(96, 48, 0.14, 11), "#c98579", { line: 0 }) +
  P(blob(66, 28, 0.18, 10), "#d9938a", { line: 0 }) +
  range(5, (i) => L(`M${-76 + i * 32} ${R(-24, -8)}q${R(8, 20)} 14 ${R(0, 14)} ${R(22, 34)}`, "#f1d8cb", 4, 0.8));
export const herb = () => {
  const l = R(9, 17);
  return P(
    `M${-l} 0Q${-l * 0.2} ${-l * 0.7} ${l} ${-l * 0.1}Q${l * 0.3} ${l * 0.6} ${-l} 0Z`,
    ["#3f8f45", "#5aa648", "#2f7a4a"][Math.floor(R(3))],
    { sw: 2 },
  );
};
export const raspberry = () => {
  let o = P(blob(40, 46, 0.03), "#b81f46");
  for (const [y, n] of [
    [-28, 3],
    [-10, 4],
    [10, 4],
    [28, 3],
  ])
    for (let i = 0; i < n; i++)
      o +=
        C((i - (n - 1) / 2) * 20, y, 12, i % 2 ? "#d63a62" : "#c62a52", { sw: 2.5 }) +
        D((i - (n - 1) / 2) * 20 - 4, y - 4, 3.5, "#ffc4d2");
  return o;
};
export const egg = () =>
  P("M0 -86C44 -86 66 -10 66 22C66 62 36 84 0 84C-36 84 -66 62 -66 22C-66 -10 -44 -86 0 -86Z", "#e9bf94") +
  range(12, () => D(R(-40, 40), R(-40, 56), 2.5, "#b98457", 0.7));
export const bowl = (rim, fill, r = 100, extra = "") => C(0, 0, r, rim) + C(0, 0, r * 0.82, fill, { sw: 3.5 }) + extra;
export const strawberry = () =>
  P("M0 78C-54 40 -66 -8 -50 -34Q0 -62 50 -34C66 -8 54 40 0 78Z", "#d42a3a") +
  range(16, (i) => {
    const y = -22 + (i % 4) * 21,
      w = [34, 36, 26, 12][i % 4];
    return `<ellipse cx="${(((i >> 2) - 1.5) / 1.5) * w}" cy="${y}" rx="3" ry="5" fill="#ffd98a"/>`;
  }) +
  range(
    6,
    (i) => `<g transform="translate(0 -42) rotate(${i * 36 - 90})">${P(leafD(38, 10), "#4d8a3d", { sw: 3 })}</g>`,
  ) +
  L("M0 -44Q4 -66 16 -78", "#6fa24a", 7);
export const berryHalf = () =>
  P("M0 62C-42 32 -52 -8 -38 -32Q0 -52 38 -32C52 -8 42 32 0 62Z", "#d42a3a") +
  P("M0 46C-28 24 -34 -4 -26 -22Q0 -34 26 -22C34 -4 28 24 0 46Z", "#f0736f", { line: 0 }) +
  P("M0 30C-12 14 -14 0 -9 -14Q0 -20 9 -14C14 0 12 14 0 30Z", "#fde0d4", { line: 0 }) +
  range(6, (i) => L(`M${(i % 2 ? 1 : -1) * 12} ${-10 + (i >> 1) * 13}l${(i % 2 ? 1 : -1) * 12} -3`, "#fbc6bd", 2.5));
export const asp = () => T("M-34 0L34 0", "#79ab47", 27, "#b7d67f") + C(35, 0, 12, "#dbe9b6", { sw: 3 });
export const aspTip = () =>
  T("M-40 0L0 0", "#79ab47", 26, "#b7d67f") +
  P("M62 0C40 -20 10 -20 -8 -13L-8 13C10 20 40 20 62 0Z", "#5c8c3f") +
  L("M6 -12L22 0L6 12M26 -11L40 0L26 11", "#8d5f86", 4);
export const penne = () =>
  P("M-66 -20L52 -22L74 20L-44 22Z", "#f0cb74") +
  L("M-52 -8L58 -9M-46 4L64 3M-42 14L66 12", "#cf9c40", 2.5, 0.85) +
  P("M52 -22Q76 -10 74 20Q50 10 52 -22Z", "#a66f25", { sw: 3 });
export const parm = () => {
  const l = R(48, 74),
    h = R(13, 20),
    c = R(-22, 22);
  return (
    P(
      `M${-l} ${-h * 0.5}Q0 ${c - h * 1.4} ${l} ${-h}L${l - 9} ${h * 0.3}L${l - 3} ${h}Q${l * 0.2} ${c + h * 0.9} ${-l * 0.5} ${h}L${-l + 6} ${h * 0.7}Z`,
      "#fdf2c8",
      { sw: 3 },
    ) + L(`M${-l * 0.7} 0Q0 ${c - h * 0.4} ${l * 0.8} 0`, "#e2cb86", 3)
  );
};
export const chili = () =>
  P("M-90 -30C-40 -44 40 -24 104 40C40 22 -40 22 -88 6Z", "#c9202c") +
  T("M-90 -13Q-116 -20 -126 -44", "#5b8d3b", 11) +
  L("M-64 -20Q0 -22 50 8", "#ff9c8c", 5, 0.8);
export const avocado = () =>
  P("M0 -128C40 -128 46 -60 74 -10C104 50 66 112 0 112C-66 112 -104 50 -74 -10C-46 -60 -40 -128 0 -128Z", "#3f5a2c") +
  P("M0 -114C32 -114 38 -54 62 -6C88 46 56 98 0 98C-56 98 -88 46 -62 -6C-38 -54 -32 -114 0 -114Z", "#a9c45a", {
    line: 0,
  }) +
  P("M0 -98C24 -98 30 -48 50 -2C72 42 46 84 0 84C-46 84 -72 42 -50 -2C-30 -48 -24 -98 0 -98Z", "#ecebA0", { line: 0 }) +
  C(0, 32, 38, "#80502c") +
  D(-12, 20, 9, "#c58f5e", 0.9);
export const pea = () =>
  P("M-130 0C-80 -50 80 -50 130 0C80 44 -80 44 -130 0Z", "#5f9f45") +
  P("M-108 0C-70 -28 70 -28 108 0C70 24 -70 24 -108 0Z", "#3f7a34", { line: 0 }) +
  range(5, (i) => C(-68 + i * 34, -1, 19, "#93c95a", { sw: 3 }) + D(-73 + i * 34, -7, 5, "#e0f3b4")) +
  T("M-130 0Q-152 -6 -160 -22", "#5f9f45", 8);
const sc = (n, r, fn, sz = "s") => {
  let o = "";
  for (let i = 0; i < n; i++) {
    const a = R(6.283),
      d = Math.sqrt(R()) * r;
    o += at(Math.cos(a) * d, Math.sin(a) * d, R(360), R(0.85, 1.1), fn(i), sz);
  }
  return o;
};
export const pho = () => {
  const r = 430;
  let n = "";
  for (let b = 0; b < 9; b++) {
    const a = [10, 130, 250, 60, 185, 310, 30, 150, 275][b],
      q = b < 6 ? 1 : 0.6;
    let g = "";
    const n0 = 5;
    for (let i = 0; i < n0; i++) {
      const w = 31,
        k = (i - n0 / 2) * w,
        e = R(-26, 26);
      g += T(
        `M${-250 + e} ${120 + k * 0.5}C${-190 + e} ${-70 + k} ${60 + e} ${-150 + k} ${130} ${-20 + k * 0.8}S${30 + e} ${130 + k * 0.4} ${-60 + e} ${90 + k * 0.5}`,
        i % 2 ? "#fdf7e6" : "#f3e9cd",
        20,
        "#fffdf4",
      );
    }
    n += at(Math.cos(a / 57.3) * 150 * q, Math.sin(a / 57.3) * 150 * q, a + 90, q, g);
  }
  const inner =
    C(0, 0, r, "#c98a3d", { line: 0 }) +
    D(-40, -30, 300, "#dda050", 0.7) +
    range(26, () => {
      const a = R(6.28),
        d = R(230, 350);
      return D(Math.cos(a) * d, Math.sin(a) * d, R(5, 15), "#f6cf7a", 0.75);
    });
  return (
    at(0, 0, 0, 1, C(0, 0, r, "#4f6f58") + C(0, 0, r - 20, "#f1ece0") + C(0, 0, r - 52, "#a9713a"), "l") +
    clip(
      "phoC",
      circ(r - 54),
      inner +
        n +
        at(-180, -120, -24, 1.05, beef(), "m") +
        at(-70, -190, 14, 1.05, beef(), "m") +
        at(-215, 10, 40, 0.95, beef(), "m") +
        at(60, -150, -30, 0.95, beef(), "m") +
        [
          [210, 90, 30],
          [240, 60, 70],
          [190, 130, 10],
          [250, 120, 50],
          [170, 70, 95],
          [220, 170, 60],
          [150, 120, -20],
        ]
          .map(([x, y, a]) => at(x, y, a, 1.15, sprout(120)))
          .join("") +
        [...Array(24)]
          .map(() => {
            const a = R(6.28),
              d = R(40, 300);
            return at(Math.cos(a) * d - 10, Math.sin(a) * d + 30, 0, R(0.8, 1.15), ring());
          })
          .join("") +
        sc(80, 250, herb) +
        sc(40, 120, herb),
    )
  );
};
export const linzer = () => {
  const r = 400;
  const fork = (l, n) =>
    range(n, (i) => {
      const x = -l + ((i + 0.5) * 2 * l) / n;
      return L(`M${x} -13L${x} 13`, "#7d4520", 4, 0.75);
    });
  const strip = (o, a) => {
    const h = Math.sqrt(355 ** 2 - o * o);
    return (
      `<g transform="rotate(${a}) translate(0 ${o})">` +
      at(
        0,
        0,
        0,
        1,
        P(`M${-h} -22L${h} -22L${h} 22L${-h} 22Z`, "#c07c40") +
          range(Math.round(h / 5), () => D(R(-h, h), R(-16, 16), R(2, 4), R() > 0.5 ? "#8a4e26" : "#e3b27a", 0.8)) +
          L(`M${-h} -13L${h} -13`, "#eab878", 5, 0.6) +
          fork(h, Math.round(h / 11)),
      ) +
      "</g>"
    );
  };
  return (
    at(
      0,
      0,
      0,
      1,
      P(
        smooth(
          [...Array(56)].map((_, i) => {
            const a = (i / 56) * 6.2832,
              k = i % 2 ? r + 14 : r - 6;
            return [Math.cos(a) * k, Math.sin(a) * k];
          }),
        ),
        "#a8642f",
      ),
      "l",
    ) +
    at(0, 0, 0, 1, C(0, 0, 350, "#a5143c"), "m") +
    clip(
      "lz",
      circ(350),
      range(60, () => {
        const a = R(6.28),
          d = R(340);
        return D(Math.cos(a) * d, Math.sin(a) * d, R(4, 14), R() > 0.5 ? "#d23a63" : "#7f0d2e", 0.7);
      }) +
        [-230, -115, 0, 115, 230].map((o) => strip(o, 35)).join("") +
        [-230, -115, 0, 115, 230].map((o) => strip(o, -35)).join(""),
    ) +
    at(
      0,
      0,
      0,
      1,
      `<path fill-rule="evenodd" d="${circ(r - 6)}${circ(r - 66)}" fill="#c07c40" ${'stroke="#3a2028" stroke-width="4.5"'}/>` +
        range(
          84,
          (i) => `<g transform="rotate(${(i * 360) / 84})">${L(`M0 ${-r + 18}L0 ${-r + 54}`, "#7d4520", 5, 0.8)}</g>`,
        ) +
        L(circ(r - 24), "#eab878", 6, 0.35),
      "m",
    )
  );
};
export const pasta = () => {
  const r = 430,
    p = [];
  const add = (n, rad, fn, sz) => {
    for (let i = 0; i < n; i++) {
      const a = R(6.283),
        d = Math.sqrt(R()) * rad;
      p.push([d + R(-90, 90), at(Math.cos(a) * d, Math.sin(a) * d, R(360), 1.05, fn(), sz)]);
    }
  };
  add(80, 325, penne);
  const base = p
    .splice(0)
    .map((q) => q[1])
    .join("");
  add(46, 300, penne);
  add(30, 310, berryHalf);
  add(24, 310, asp);
  add(18, 300, aspTip);
  return (
    at(0, 0, 0, 1, C(0, 0, r, "#fbf7ee"), "l") +
    C(0, 0, r - 92, "#f3ecdf") +
    L(circ(r - 24), "#b3204a", 5, 0.7) +
    range(9, () => {
      const a = R(6.28);
      return D(Math.cos(a) * 350, Math.sin(a) * 350, R(4, 9), "#6b1c26", 0.75);
    }) +
    base +
    p
      .sort((a, b) => b[0] - a[0])
      .map((q) => q[1])
      .join("") +
    [...Array(22)]
      .map(() => {
        const a = R(6.28),
          d = R(260);
        return at(Math.cos(a) * d, Math.sin(a) * d, R(360), 1, P(blob(8, 5, 0.2, 6), "#d8242c", { sw: 2 }));
      })
      .join("") +
    sc(12, 270, parm) +
    [-60, 0, 65, 180].map((a, i) => at([0, 0, 4, 0][i], 10, a, 1.05, basil())).join("") +
    at(-190, -120, -70, 0.8, basil()) +
    at(180, 120, 110, 0.8, basil()) +
    at(150, -170, 20, 0.7, basil())
  );
};
export const burger = () => {
  let o = "";
  const W = 330;
  o += at(
    0,
    372,
    0,
    1,
    P("M-520 -34Q-520 -58 -490 -58L490 -58Q520 -58 520 -34L520 14Q520 40 490 40L-490 40Q-520 40 -520 14Z", "#b9824c") +
      L("M-480 -30Q-200 -44 60 -28T480 -34M-470 6Q-100 -8 200 10T470 4", "#8a5a2e", 4, 0.7),
    "l",
  );
  o += at(
    0,
    236,
    0,
    1,
    P(
      `M${-W} -50Q0 -66 ${W} -50C${W + 18} 30 ${W - 30} 80 ${W - 90} 82L${-W + 90} 82C${-W + 30} 80 ${-W - 18} 30 ${-W} -50Z`,
      "#d9964a",
    ) + P(`M${-W + 4} -50Q0 -66 ${W - 4} -50Q0 -22 ${-W + 4} -50Z`, "#f7e0b0", { line: 0 }),
    "l",
  );
  for (let i = 0; i < 9; i++)
    o += at(
      -300 + i * 75,
      184 + R(-5, 5),
      R(-9, 9),
      1,
      P("M-66 16C-56 -34 56 -34 66 16C36 0 -36 0 -66 16Z", "#a9c45a") +
        P("M-54 8C-40 -20 40 -20 54 8C30 -6 -30 -6 -54 8Z", "#eceba0", { line: 0 }),
    );
  for (let i = 0; i < 26; i++)
    o += at(-325 + i * 26, 166 + R(-6, 6), (i - 13) * 7 + R(-24, 24), R(0.5, 0.62), cress(120));
  o += at(
    0,
    102,
    0,
    1,
    P(
      smooth([
        [-345, -10],
        [-310, -52],
        [-200, -60],
        [-60, -56],
        [90, -62],
        [230, -56],
        [322, -46],
        [348, 0],
        [320, 46],
        [190, 56],
        [30, 52],
        [-140, 58],
        [-310, 46],
      ]),
      "#86502e",
    ) +
      range(70, () => {
        const x = R(-315, 315);
        return D(x, R(-38, 38), R(3, 9), ["#5d3219", "#b98048", "#7ca04a", "#c96a34"][Math.floor(R(4))], 0.85);
      }) +
      range(5, (i) => L(`M${-250 + i * 120} -46l34 86`, "#40200f", 11, 0.55)),
    "m",
  );
  for (let i = 0; i < 9; i++)
    o += at(
      -300 + i * 75,
      34 + R(-6, 6),
      (i - 4) * 4 + 180 + R(-14, 14),
      0.72,
      `<g transform="scale(1.5 .9) translate(0 80)">${sorrel()}</g>`,
    );
  const _top = (y) => `M-338 ${y}Q0 ${y - 26} 338 ${y}`;
  o += at(
    0,
    0,
    0,
    1,
    P(
      "M-330 14Q0 -22 330 14L322 30Q300 34 292 52Q284 92 262 88Q244 82 246 48Q180 28 128 38Q118 118 92 116Q68 112 74 44Q-20 24 -120 40Q-126 84 -148 82Q-170 78 -166 42Q-240 34 -262 48Q-268 108 -288 104Q-306 96 -300 40Q-326 38 -330 14Z",
      "#f4dc8e",
    ) + range(24, () => D(R(-290, 290), R(12, 30), 3, "#c78a20")),
  );
  for (let i = 0; i < 8; i++)
    o += at(
      -280 + i * 80,
      0 + R(-5, 5),
      R(-6, 6),
      1,
      P("M-56 10Q-50 -20 0 -22Q50 -20 56 10Q0 24 -56 10Z", "#c92558") +
        P("M-48 5Q-40 -14 0 -15Q40 -14 48 5Q0 14 -48 5Z", "#fdf3f3", { line: 0 }),
    );
  o += at(
    0,
    -18,
    0,
    1,
    P("M-345 -6C-356 -170 -180 -290 0 -290C180 -290 356 -170 345 -6C330 22 -330 22 -345 -6Z", "#d9923f") +
      "" +
      L("M-250 -130Q-190 -222 -80 -248", "#ffe2a4", 20, 0.55) +
      range(58, () => {
        const a = R(-1, 1),
          y = R(-268, -70),
          w = Math.sqrt(Math.max(0, 1 - ((y + 0) / 292) ** 2)) * 300;
        return `<g transform="translate(${a * w} ${y}) rotate(${R(180)})">${P("M-11 0Q0 -8 11 0Q0 8 -11 0Z", R() > 0.45 ? "#fdf3d8" : "#33221c", { sw: 2 })}</g>`;
      }),
    "l",
  );
  return o;
};

export const linzerCut = () => {
  const a0 = -8,
    a1 = 37,
    rr = 470,
    pt = (a) => [Math.cos(a / 57.2958) * rr, Math.sin(a / 57.2958) * rr],
    [x0, y0] = pt(a0),
    [x1, y1] = pt(a1);
  const w = `M0 0L${x0} ${y0}A${rr} ${rr} 0 0 1 ${x1} ${y1}Z`,
    rest = `M0 0L${x1} ${y1}A${rr} ${rr} 0 1 1 ${x0} ${y0}Z`;
  const k = 0.85,
    cut = L(`M${x0 * k} ${y0 * k}L0 0L${x1 * k} ${y1 * k}`, "#3a2028", 7),
    T0 = linzer();
  return (
    at(0, 0, 0, 1, C(0, 0, 505, "#fbf7ee") + L(circ(484), "#4f6f58", 6, 0.7), "l") +
    range(26, () => D(R(60, 330), R(-20, 170), R(3, 7), "#a8642f", 0.8)) +
    `<g filter="url(#${"w"}m)">${clip("cR", rest, T0)}${cut}</g><g filter="url(#${"w"}m)"><g transform="translate(62 17)">${clip("cW", w, T0)}${cut}</g></g>`
  );
};
export const chopsticks = () =>
  [0, 1]
    .map(
      (i) =>
        `<g transform="translate(${i * 46} 0) rotate(${i * 2.5})">${P("M-15 -430L15 -430L7 430L-7 430Z", i ? "#a82a4c" : "#8c1838")}${P("M-15 -430L15 -430L13 -350L-13 -350Z", "#e9c98c")}</g>`,
    )
    .join("");
export const rest = () => P("M-62 -20Q0 -34 74 -20Q88 0 74 20Q0 8 -62 20Q-76 0 -62 -20Z", "#4f6f58");
export const fork = () =>
  P(
    "M-44 -300L-36 -300L-30 -170L-20 -170L-17 -300L-9 -300L-5 -170L5 -170L9 -300L17 -300L20 -170L30 -170L36 -300L44 -300C48 -190 50 -120 14 -90C10 40 20 200 20 300Q0 326 -20 300C-20 200 -10 40 -14 -90C-50 -120 -48 -190 -44 -300Z",
    "#c9ccc6",
  ) + L("M-4 -70L-6 280", "#fff", 5, 0.6);
// Nudelnest: q = Radius-Faktor
const nest = (cols, w, sp, n0, hi, N = 9) => {
  let n = "";
  for (let b = 0; b < N; b++) {
    const a = [10, 130, 250, 60, 185, 310, 30, 150, 275, 95, 220, 340][b],
      q = b < 6 ? 1 : 0.6;
    let g = "";
    for (let i = 0; i < n0; i++) {
      const e = R(-26, 26),
        k = (i - n0 / 2) * sp;
      g += T(
        `M${-250 + e} ${120 + k * 0.5}C${-190 + e} ${-70 + k} ${60 + e} ${-150 + k} ${130} ${-20 + k * 0.8}S${30 + e} ${130 + k * 0.4} ${-60 + e} ${90 + k * 0.5}`,
        cols[i % cols.length],
        w,
        hi,
      );
    }
    n += at(Math.cos(a / 57.3) * 150 * q, Math.sin(a / 57.3) * 150 * q, a + 90, q, g);
  }
  return n;
};
const plate = (r, line, fill = "#fbf7ee") =>
  at(0, 0, 0, 1, C(0, 0, r, fill) + L(circ(r - 22), line, 6, 0.7), "l") +
  at(0, 0, 0, 1, C(0, 0, r - 95, "#f4eee1"), "m");
const pepper = (n, r) =>
  range(n, () => {
    const a = R(6.28),
      d = Math.sqrt(R()) * r;
    return D(Math.cos(a) * d, Math.sin(a) * d, R(2, 4.5), "#4a342a", 0.8);
  });
export const sage = () => {
  const l = R(105, 135);
  return (
    P(
      smooth([
        [0, 0],
        [20, -l * 0.2],
        [27, -l * 0.5],
        [19, -l * 0.8],
        [0, -l],
        [-19, -l * 0.8],
        [-27, -l * 0.5],
        [-20, -l * 0.2],
      ]),
      "#8a9c62",
    ) +
    L(`M0 18L0 ${-l * 0.88}`, "#c5cf9c", 4) +
    range(5, (i) => {
      const y = -l * (0.16 + i * 0.14);
      return L(`M0 ${y}L16 ${y - 13}M0 ${y}L-16 ${y - 13}`, "#bcc892", 2.2, 0.9);
    })
  );
};
export const salbei = () =>
  plate(430, "#4f6f58") +
  nest(["#f2cf73", "#eac05c", "#f7dc8f"], 16, 23, 6, "#fff0b8", 8) +
  range(14, () => {
    const a = R(6.28),
      d = R(60, 280);
    return D(Math.cos(a) * d, Math.sin(a) * d, R(5, 12), "#f8d55e", 0.55);
  }) +
  [
    [-150, -90, -60],
    [-40, -170, 20],
    [130, -130, 60],
    [190, 20, 120],
    [90, 150, 160],
    [-80, 170, 215],
    [-200, 60, 280],
    [10, 40, -20],
    [60, -20, 75],
    [-60, 10, -100],
  ]
    .map(([x, y, a]) => at(x, y, a, 1.1, sage()))
    .join("") +
  sc(9, 240, parm) +
  pepper(60, 290);
export const maronen = () => {
  const r = 430;
  return (
    at(0, 0, 0, 1, C(0, 0, r, "#8c1838") + C(0, 0, r - 20, "#f1ece0") + C(0, 0, r - 52, "#a87443"), "l") +
    clip(
      "mrC",
      circ(r - 54),
      C(0, 0, r, "#c79663", { line: 0 }) +
        D(-50, -40, 300, "#d3a574", 0.7) +
        range(5, (i) => L(circ(330 - i * 26, R(-8, 8), R(-8, 8)), "#b98450", 3, 0.25)) +
        (() => {
          let o = "";
          for (let i = 0; i < 1100; i++) {
            const u = i / 1099,
              a = u * 11.5 + 0.6,
              d = 36 + u * 205,
              w = 30 * Math.sin(Math.PI * Math.min(1, u * 1.02 + 0.04)) ** 0.8 + 5;
            o += D(Math.cos(a) * d, Math.sin(a) * d * 0.94, w * 0.62, "#fbf3e0");
          }
          return (
            `<g opacity=".93">${o}${P(blob(62, 54, 0.12, 10), "#fdf7e8", { line: 0 })}</g>` +
            L("M-26 -14Q0 -34 28 -12", "#ffffff", 8, 0.9)
          );
        })() +
        pepper(46, 300),
    ) +
    [
      [10, 6, -38, 1.15],
      [46, 30, 14, 0.95],
    ]
      .map(([x, y, a, k]) => at(x, y, a, k, thyme(), "s"))
      .join("")
  );
};
export const thyme = () =>
  T("M0 110Q14 0 -4 -120", "#7d6a45", 5) +
  range(9, (i) => {
    const y = 95 - i * 24;
    return [1, -1]
      .map(
        (s) =>
          `<g transform="translate(${4 - Math.abs(i - 4)} ${y}) rotate(${s * 58})">${P("M0 0C12 -8 12 -28 0 -36C-12 -28 -12 -8 0 0Z", i % 2 ? "#5f8f4e" : "#74a55c", { sw: 3 })}</g>`,
      )
      .join("");
  }) +
  `<g transform="translate(-4 -118)">${P("M0 0C12 -8 12 -28 0 -36C-12 -28 -12 -8 0 0Z", "#74a55c", { sw: 3 })}</g>`;
export const dill = (n = 7) => {
  let o = L("M0 95Q16 20 -6 -88", "#4b8a3a", 5);
  for (let i = 0; i < n; i++) {
    const y = 62 - i * 22,
      x = 11 - Math.abs(i - 2) * 3,
      ln = 62 - i * 6;
    for (const s of [1, -1]) {
      const ex = x + s * ln,
        ey = y - ln * 0.85;
      o += L(`M${x} ${y}Q${x + s * ln * 0.7} ${y - ln * 0.25} ${ex} ${ey}`, "#4b8a3a", 3.4);
      for (let k = 1; k < 5; k++) {
        const u = k / 5,
          qx = x + s * ln * (1.4 * u * (1 - u) + u * u),
          qy = y - ln * (0.5 * u * (1 - u) + 0.85 * u * u);
        o += L(
          `M${qx} ${qy}q${s * 4} ${-9} ${s * 2} ${-19 + k * 2}M${qx} ${qy}q${s * 10} ${-1} ${s * (18 - k * 2)} ${-5}`,
          k % 2 ? "#5f9f48" : "#4b8a3a",
          2.6,
        );
      }
    }
  }
  return o;
};
export const tzatziki = () => {
  const r = 430;
  let g = "";
  for (let i = 0; i < 4; i++) {
    const q = 300 - i * 74;
    g +=
      L(
        `M${-q} ${q * 0.25}C${-q * 0.95} ${-q * 0.95} ${q * 0.7} ${-q * 1.1} ${q} ${-q * 0.1}C${q * 1.1} ${q * 0.6} ${q * 0.2} ${q * 1.0} ${-q * 0.5} ${q * 0.72}`,
        "#d3cfb8",
        20,
        0.6,
      ) +
      L(
        `M${-q + 12} ${q * 0.25 + 8}C${-q * 0.9} ${-q * 0.86} ${q * 0.66} ${-q * 1.0} ${q - 14} ${-q * 0.06}C${q * 1.02} ${q * 0.55} ${q * 0.2} ${q * 0.92} ${-q * 0.46} ${q * 0.66}`,
        "#ffffff",
        12,
        0.9,
      );
  }
  return (
    at(0, 0, 0, 1, C(0, 0, r, "#3f6f86") + C(0, 0, r - 22, "#f1ece0") + C(0, 0, r - 54, "#ddd8c6"), "l") +
    clip(
      "tzC",
      circ(r - 56),
      C(0, 0, r, "#f7f5ea", { line: 0 }) +
        g +
        range(170, () => {
          const a = R(6.28),
            d = Math.sqrt(R()) * 365,
            l = R(14, 34),
            x = Math.cos(a) * d,
            y = Math.sin(a) * d;
          return `<g transform="translate(${x} ${y}) rotate(${R(360)})" opacity="${R(0.6, 1)}">${L(`M${-l} 0Q0 ${R(-14, 14)} ${l} 0`, "#7fae55", 10)}${L(`M${-l + 2} -1Q0 ${R(-8, 8)} ${l - 2} -1`, "#cfe6a6", 6)}</g>`;
        }) +
        range(60, () => {
          const a = R(6.28),
            d = Math.sqrt(R()) * 340,
            x = Math.cos(a) * d,
            y = Math.sin(a) * d;
          return L(`M${x} ${y}l${R(-12, 12)} ${R(-12, 12)}`, "#3f7d35", 3.5);
        }),
    ) +
    at(30, -70, 28, 1.25, dill()) +
    at(-60, -60, -34, 1.05, dill()) +
    pepper(46, 320)
  );
};
export const mailaender = () => {
  const m = {
    "#a8642f": "#dba055",
    "#c07c40": "#ecc27e",
    "#8a4e26": "#dda75c",
    "#e3b27a": "#f9e0ab",
    "#eab878": "#fdeabb",
    "#7d4520": "#b87832",
    "#a5143c": "#ef9a2c",
    "#d23a63": "#fbc66a",
    "#7f0d2e": "#d27a1c",
  };
  return (
    at(0, 0, 0, 1, C(0, 0, 448, "#8b8f8c") + L(circ(438), "#d5d8d4", 7, 0.8), "l") +
    linzer()
      .replace(/#[0-9a-f]{6}/g, (c) => m[c] || c)
      .replaceAll('"lz"', '"ml"')
      .replaceAll("#lz)", "#ml)")
  );
};
const rucola = () =>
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
    R() > 0.5 ? "#4d8f3c" : "#3f7d35",
    { sw: 3.5 },
  ) + L("M0 84L0 -78", "#a9d080", 4);
const ham = () => {
  const p = [],
    q = [];
  for (let i = 0; i <= 8; i++) {
    p.push([-150 + i * 37, -38 + (i % 2 ? -20 : 14) + R(-6, 6)]);
    q.unshift([-150 + i * 37, 42 + (i % 2 ? -12 : 18) + R(-6, 6)]);
  }
  const d = smooth([...p, ...q]);
  return (
    P(d, "#d9626a") +
    range(7, (i) =>
      L(
        `M${-128 + i * 37} ${-30 + R(-6, 6)}Q${-118 + i * 37 + R(-14, 14)} 4 ${-130 + i * 37} 40`,
        i % 2 ? "#f3b3ae" : "#b8434f",
        i % 2 ? 9 : 5,
        0.75,
      ),
    ) +
    L(smooth(p).replace("Z", "").split("C").slice(0, 9).join("C"), "#fbe6dc", 10, 0.95)
  );
};
const tomQ = () =>
  P("M-48 -8Q0 -46 48 -8Q34 40 0 42Q-34 40 -48 -8Z", "#d5301f") +
  P("M-34 -4Q0 -26 34 -4Q22 26 0 28Q-22 26 -34 -4Z", "#ee6a45", { line: 0 }) +
  range(5, (i) => `<ellipse cx="${-20 + i * 10}" cy="${4 + (i % 2) * 9}" rx="3" ry="5" fill="#ffe0a0"/>`);
export const pizza = () =>
  at(0, 0, 0, 1, P(blob(462, 456, 0.018, 16), "#d99c50"), "l") +
  range(20, () => {
    const a = R(6.28);
    return at(Math.cos(a) * 425, Math.sin(a) * 422, R(360), 1, D(0, 0, R(9, 22), "#9a5a26", 0.55));
  }) +
  at(0, 0, 0, 1, P(blob(388, 384, 0.02, 16), "#c23a22"), "m") +
  range(46, () => {
    const a = R(6.28),
      d = Math.sqrt(R()) * 335;
    return at(Math.cos(a) * d, Math.sin(a) * d, 0, 1, P(blob(R(40, 76), R(34, 60), 0.16, 9), "#f3cf7e", { sw: 2.5 }));
  }) +
  range(12, (i) => {
    const a = i * 2.4,
      d = 80 + i * 22;
    return at(
      Math.cos(a) * d,
      Math.sin(a) * d,
      0,
      1,
      P(blob(56, 50, 0.08, 10), "#fdf6e4") + D(R(-16, 16), R(-12, 12), R(8, 14), "#dfa860", 0.5),
    );
  }) +
  [
    [-190, -190, -30],
    [150, -225, 25],
    [250, 40, 80],
    [30, 20, -12],
    [-245, 80, 70],
    [-70, 255, 10],
    [180, 225, -35],
  ]
    .map(([x, y, a]) => at(x, y, a, 1.05, ham(), "m"))
    .join("") +
  range(13, (i) => {
    const a = i * 2.4 + 1,
      d = 110 + i * 19;
    return at(Math.cos(a) * d, Math.sin(a) * d, R(360), 1.05, tomQ());
  }) +
  range(28, (i) => {
    const a = i * 2.4,
      d = Math.sqrt(i / 28) * 335;
    return at(Math.cos(a) * d, Math.sin(a) * d, R(360), R(0.85, 1.15), rucola());
  }) +
  sc(10, 310, () => `<g transform="scale(.8)">${parm()}</g>`);
const berry = () => {
  const k = R();
  return k < 0.35
    ? C(0, 0, 30, "#35427e") + D(0, -6, 9, "#7481b8", 0.8)
    : k < 0.7
      ? raspberry()
      : C(0, 0, 28, "#8f1431") + D(-9, -9, 7, "#f08aa2", 0.8);
};
export const tiramisu = () => {
  const W = (y) => 262 - y * 0.075; // Glas y -430..430
  const g = `M${-W(-430)} -430L${-W(430)} 400Q${-W(430)} 440 ${-W(430) + 40} 440L${W(430) - 40} 440Q${W(430)} 440 ${W(430)} 400L${W(-430)} -430Z`,
    inn = `M${-W(-430) + 18} -400L${-W(430) + 18} 370Q${-W(430) + 20} 398 ${-W(430) + 50} 398L${W(430) - 50} 398Q${W(430) - 20} 398 ${W(430) - 18} 370L${W(-430) - 18} -400Z`;
  const wave = (y, h, c) =>
    P(
      `M-340 ${y}` +
        range(8, (i) => `Q${-297 + i * 85} ${y + R(-22, 22)} ${-255 + i * 85} ${y + R(-6, 6)}`) +
        `L340 ${y + h}L-340 ${y + h}Z`,
      c,
    );
  const layer = (y0) =>
    at(0, 0, 0, 1, wave(y0 + 240, 200, "#fbf3e2"), "l") +
    at(0, 0, 0, 1, wave(y0 + 110, 150, "#8f1838")) +
    range(11, (i) => at(-270 + i * 54 + R(-8, 8), y0 + 185 + R(-22, 20), R(360), 1.0, berry())) +
    at(0, 0, 0, 1, wave(y0 + 58, 66, "#a8652f")) +
    range(70, () =>
      at(
        R(-300, 300),
        y0 + R(56, 112),
        R(360),
        1,
        P(blob(R(6, 14), R(5, 10), 0.2, 6), ["#c98a4b", "#8a4e22", "#b87338"][Math.floor(R(3))], { sw: 2 }),
      ),
    );
  return (
    at(0, 0, 0, 1, P(g, "#e3ece7"), "l") +
    clip("tiC", inn, `${layer(0) + layer(-372)}`) +
    at(
      0,
      0,
      0,
      1,
      L(`M${-W(-430) + 34} -385L${-W(380) + 38} 340`, "#fff", 16, 0.6) +
        L(`M${W(-430) - 44} -370L${W(0) - 46} -40`, "#fff", 9, 0.5) +
        L(`M${-W(-430)} -430L${W(-430)} -430`, "#fff", 9, 0.9) +
        `<path d="${g}" fill="none" stroke="#3a2028" stroke-width="6"/>`,
    )
  );
};
export const jar = () => {
  const g =
      "M-250 -270C-330 -250 -345 -200 -345 -130L-345 350Q-345 430 -265 430L265 430Q345 430 345 350L345 -130C345 -200 330 -250 250 -270Z",
    inn =
      "M-232 -175C-300 -165 -315 -150 -315 -100L-315 340Q-315 400 -255 400L255 400Q315 400 315 340L315 -100C315 -150 300 -165 232 -175Q0 -190 -232 -175Z";
  return (
    at(0, 0, 0, 1, P(g, "#e3ece7"), "l") +
    at(0, 0, 0, 1, P(inn, "#701a3c"), "m") +
    clip(
      "jaC",
      inn,
      range(
        40,
        () =>
          `<g transform="translate(${R(-290, 290)} ${R(-140, 380)}) rotate(${R(360)})" opacity="${R(0.35, 0.75)}">${P(blob(R(24, 58), R(18, 42), 0.14, 9), ["#8d2450", "#4f0f2a", "#a53a5a"][Math.floor(R(3))], { line: 0 })}</g>`,
      ) + range(26, () => D(R(-290, 290), R(-150, 380), R(4, 8), "#e8c98a", 0.7)),
    ) +
    at(
      0,
      0,
      0,
      1,
      P(
        "M-272 -400Q-272 -424 -248 -424L248 -424Q272 -424 272 -400L272 -290Q272 -268 248 -268L-248 -268Q-272 -268 -272 -290Z",
        "#c9a24a",
      ) +
        range(26, (i) => L(`M${-252 + i * 20} -372L${-252 + i * 20} -286`, "#94712a", 4, 0.5)) +
        L("M-250 -396Q0 -410 250 -396", "#f6e0a0", 9, 0.8),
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
const cakeSq = (w = 330, h = 130) => {
  const dx = 120,
    dy = -95;
  return (
    P(`M0 0L${w} 0L${w} ${h}L0 ${h}Z`, "#f3d36b") +
    range(46, () => D(R(14, w - 14), R(34, h - 10), R(2.5, 6), R() > 0.5 ? "#ddb344" : "#fbe9a6", 0.8)) +
    L(`M4 ${h - 7}L${w - 4} ${h - 7}`, "#c98f3a", 12, 0.7) +
    P(`M${w} 0L${w + dx} ${dy}L${w + dx} ${h + dy}L${w} ${h}Z`, "#dfb74e") +
    range(14, () => {
      const u = R(0.1, 0.9);
      return D(w + dx * u, dy * u + R(40, h - 14), R(2.5, 5), "#c79a35", 0.7);
    }) +
    P(
      `M${dx} ${dy - 14}L${w + dx} ${dy - 14}L${w + dx} ${dy + 16}Q${w + dx - 16} ${dy + 58} ${w + dx - 36} ${dy + 42}Q${w + dx - 52} ${dy + 30} ${w + 44} ${dy + 72}Q${w + 24} ${dy + 104} ${w} 24Q${w - 22} 64 ${w - 48} 26Q${w - 90} 18 ${w - 112} 44Q${w - 136} 74 ${w - 156} 28Q110 16 90 50Q66 82 48 26Q18 18 0 18L0 -14Z`,
      "#fffdf6",
    ) +
    L(`M18 -12L${w - 4} -12L${w + dx - 14} ${dy - 4}`, "#ded6c0", 4, 0.8) +
    L(`M${dx + 30} ${dy + 14}L${w + 20} ${dy + 14}`, "#fff", 10, 0.9)
  );
};
export const zitrone = () =>
  at(
    0,
    350,
    0,
    1,
    P("M-600 0C-600 -70 600 -70 600 0C600 60 340 92 0 92C-340 92 -600 60 -600 0Z", "#fbf7ee") +
      L("M-560 14C-480 66 480 66 560 14", "#b3204a", 5, 0.6),
    "l",
  ) +
  [
    [-505, 215],
    [25, 215],
    [-245, -13],
  ]
    .map(([x, y]) => at(x, y, 0, 1.08, cakeSq(), "m"))
    .join("");
