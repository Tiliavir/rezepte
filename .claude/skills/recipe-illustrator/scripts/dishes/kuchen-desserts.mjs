import * as F from "../food.mjs";
import * as K from "../kit.mjs";
import { at, blob, C, circ, D, L, P, R } from "../lib.mjs";

const {
  rep,
  pick,
  pl,
  grp,
  clipTo,
  plate,
  spots,
  dust,
  slice,
  cutCake,
  round,
  cakeSide,
  inTri,
  ovalPlate,
  parchment,
  INK,
} = K;
const recol = (svg, m, tag) =>
  svg
    .replace(/#[0-9a-f]{6}/g, (c) => m[c] || c)
    .replaceAll('"lz"', `"${tag}"`)
    .replaceAll("#lz)", `#${tag})`);
const whip = (k = 1) =>
  `<g transform="scale(${k})">${P("M-92 30C-120 -8 -84 -40 -60 -40C-70 -72 -34 -88 -16 -84C-14 -108 10 -124 22 -128C18 -108 30 -98 36 -82C66 -84 78 -58 66 -40C96 -38 116 -4 90 30Q0 58 -92 30Z", "#fffdf6")}${L("M-64 -12Q0 18 66 -14M-42 -52Q4 -30 46 -54", "#ddd5bf", 5, 0.9)}</g>`;
const cherry = (c = "#8e1230") => C(0, 0, 29, c) + D(-9, -9, 8, "#e88aa0", 0.85);
const crumbB =
  (cs, a = 5, b = 13) =>
  () =>
    P(blob(R(a, b), R(a, b) * 0.8, 0.2, 6), pick(cs), { sw: 1.8 });
const streusel = () => P(blob(R(16, 30), R(14, 24), 0.2, 7), pick(["#e8bd70", "#dba955", "#f1cd88"]), { sw: 2.8 });
const plum = () =>
  P("M-56 0C-40 -36 40 -36 56 0C40 36 -40 36 -56 0Z", "#5b2350") +
  P("M-46 0C-32 -26 32 -26 46 0C32 26 -32 26 -46 0Z", "#a83a55", { line: 0 }) +
  P("M-24 0Q0 -14 24 0Q0 14 -24 0Z", "#6e1c3c", { line: 0, op: 0.8 }) +
  L("M-34 -10Q0 -24 30 -12", "#e07a8a", 4, 0.7);
export default {
  "basler-leckerli": [
    "H",
    () =>
      plate("#b3204a") +
      rep(16, (i) => {
        const row = Math.floor(i / 4),
          c = i % 4;
        return at(
          -207 + c * 138 + R(-10, 10),
          -207 + row * 138 + R(-10, 10),
          R(-9, 9),
          1,
          P("M-60 -58Q0 -64 60 -58Q66 0 60 58Q0 64 -60 58Q-66 0 -60 -58Z", "#a8642f") +
            P("M-52 -50Q0 -56 52 -50Q57 0 52 50Q0 55 -52 50Q-57 0 -52 -50Z", "#c98549", { line: 0 }) +
            rep(7, () => D(R(-42, 42), R(-42, 42), R(4, 8), pick(["#e9c48a", "#8a4e26", "#e8a13c"]), 0.9)) +
            P("M-50 -48Q0 -54 50 -48Q46 -10 54 20Q30 40 20 26Q-6 50 -30 30Q-50 38 -52 10Z", "#fffaf0", {
              line: 0,
              op: 0.72,
            }) +
            L("M-38 -36Q0 -44 34 -38", "#ffffff", 6, 0.8),
        );
      }),
  ],
  feuerwehrkuchen: [
    "H",
    () =>
      slice({
        plateC: "#4f6f58",
        layers: [
          { h: 105, c: "#fffdf4" },
          { h: 70, c: "#e6bb6e", n: 46, d: streusel },
          { h: 120, c: "#a01a3c", n: 20, d: () => cherry() },
          { h: 48, c: "#e3b56c", n: 20, d: () => D(0, 0, R(3, 6), "#c99548", 0.8) },
        ],
        top: "#fffdf4",
        topDeco: rep(8, () => {
          const [x, y] = inTri(0.2);
          return L(`M${x - 36} ${y}q30 -16 64 6`, "#ded6c0", 6, 0.8);
        }),
      }),
    { side: 1, y: 660, k: 1.22 },
  ],
  "hefe-nusszopf": [
    "S",
    () => {
      const body =
        "M-600 10C-610 -90 -520 -150 -400 -168C-180 -200 180 -200 400 -168C520 -150 610 -90 600 10C606 100 520 150 400 166C180 196 -180 196 -400 166C-520 150 -604 100 -600 10Z";
      const s = (i) => {
        const x = -640 + i * 160,
          p = (o) => `M${x - 120 + o} 210C${x - 60 + o} 90 ${x + 60 + o} -90 ${x + 130 + o} -210`;
        return (
          P(
            `M${x - 150} 220C${x - 110} 60 ${x - 10} -120 ${x + 60} -220L${x + 210} -220C${x + 140} -100 ${x + 50} 70 ${x + 10} 220Z`,
            i % 2 ? "#d99a4e" : "#e0a65c",
          ) +
          [34, 84].map((o, j) => L(p(o), INK, j ? 22 : 27) + L(p(o), j ? "#7d4a28" : "#8f5630", j ? 14 : 19)).join("") +
          L(p(-10), "#f3c98c", 15, 0.75)
        );
      };
      return (
        parchment(700, 430) +
        `<g transform="rotate(-7)">` +
        at(0, 0, 0, 1, P(body, "#d99a4e"), "l") +
        grp(`${clipTo(body, rep(10, s))}<path d="${body}" fill="none" stroke="${INK}" stroke-width="6"/>`, "l") +
        grp(
          clipTo(
            body,
            rep(
              8,
              (i) =>
                L(
                  `M${-560 + i * 150} ${R(70, 100)}C${-500 + i * 150} ${R(-20, 20)} ${-470 + i * 150} ${R(-70, -40)} ${-410 + i * 150} ${R(-120, -90)}`,
                  "#fffdf6",
                  R(34, 46),
                  0.93,
                ) +
                L(`M${-540 + i * 150} ${R(-10, 20)}q70 ${R(-40, 40)} 170 ${R(-10, 20)}`, "#fffdf6", R(24, 34), 0.93),
            ),
          ) +
            rep(120, () => {
              const x = R(-540, 540);
              return pl(
                x,
                R(-135, 135) * (1 - Math.abs(x) / 1500),
                R(360),
                1,
                crumbB(["#b87338", "#dcb581", "#9a5a2b"], 9, 18)(),
              );
            }),
        ) +
        "</g>"
      );
    },
    { k: 1.1 },
  ],
  "himbeer-cheesecake": [
    "H",
    () =>
      slice({
        plateC: "#b3204a",
        layers: [
          { h: 215, c: "#fbeecb", n: 30, d: () => D(0, 0, R(2, 5), "#e6d09a", 0.8) },
          { h: 62, c: "#4a2a1c", n: 60, d: () => D(0, 0, R(4, 9), pick(["#6e4230", "#2f1810"]), 0.9) },
        ],
        top: "#f8dfa8",
        topDeco:
          P(
            "M-300 -8C-180 -20 60 -96 330 -112C372 -108 330 -20 292 44L286 96Q276 116 262 92L256 58L120 44L112 120Q98 146 84 116L80 38L-60 24L-68 70Q-80 90 -92 66L-96 20Z",
            "#b81f46",
          ) +
          L("M-140 -10Q60 -50 250 -86", "#f08aa2", 10, 0.6) +
          [
            [-60, -18],
            [60, -40],
            [150, -2],
            [190, -76],
            [270, -36],
            [290, -96],
          ]
            .map(([x, y], i) => pl(x, y - 26, i * 50, 0.98, F.raspberry()))
            .join("") +
          dust(46, 150, 130, -60, 0.4),
      }),
    { side: 1, y: 640, k: 1.22 },
  ],
  "huesinger-torte": [
    "W",
    () =>
      plate("#b3204a", 500) +
      recol(
        F.linzer(),
        {
          "#a8642f": "#c98a45",
          "#c07c40": "#dba55c",
          "#8a4e26": "#c48940",
          "#e3b27a": "#f3d59a",
          "#eab878": "#f8dca4",
          "#7d4520": "#96602a",
          "#a5143c": "#c9a77c",
          "#d23a63": "#8f6238",
          "#7f0d2e": "#a87c50",
        },
        "hu",
      ) +
      clipTo(
        circ(398),
        rep(210, () => {
          const a = R(6.28),
            d = Math.sqrt(R()) * 390;
          return D(Math.cos(a) * d, Math.sin(a) * d, R(4, 15), "#ffffff", R(0.35, 0.8));
        }),
      ),
    { k: 1.08 },
  ],
  "linzer-lindenmann": [
    "W",
    () =>
      K.board(640, 480, "#cfa066") +
      `<g transform="rotate(38)">${recol(F.linzer(), { "#a8642f": "#b87a3e", "#c07c40": "#d69a58", "#8a4e26": "#a8662f", "#e3b27a": "#f0cb94", "#eab878": "#f3cf98", "#7d4520": "#8a5426", "#a5143c": "#b81f46", "#d23a63": "#e0557a", "#7f0d2e": "#8c1838" }, "ll")}</g>`,
    { k: 1.06 },
  ],
  kaesekuchen: [
    "W",
    () =>
      slice({
        plateC: "#4f6f58",
        crust: "#c9853c",
        layers: [
          { h: 26, c: "#c98438" },
          {
            h: 255,
            c: "#fbe9b4",
            n: 26,
            d: () => (R() > 0.45 ? P(blob(18, 12, 0.14, 7), "#6e3a24", { sw: 3 }) : D(0, 0, R(2, 5), "#e8cb84", 0.8)),
          },
        ],
        top: "#d9994a",
        topDeco: rep(7, () => {
          const [x, y] = inTri(0.22);
          return P(blob(R(34, 70), R(9, 18), 0.16, 9, x, y), "#a8622a", { line: 0, op: 0.5 });
        }),
      }),
    { side: 1, y: 640, k: 1.22 },
  ],
  kuerbiskuchen: [
    "S",
    () =>
      cakeSide({
        plateC: "#4f6f58",
        side: "#c9772c",
        top: "#fffbef",
        topC: "#fffbef",
        topH: 46,
        h: 215,
        sideDeco: rep(90, () => D(R(-420, 420), R(60, 360), R(3, 8), pick(["#e8973c", "#a85a1e", "#f0b060"]), 0.85)),
        deco:
          rep(4, (i) => L(`M${-250 + i * 150} ${[10, -30, 30, -10][i]}q60 -34 130 6`, "#e0d8c0", 7, 0.8)) +
          [...Array(11)]
            .map((_, i) => {
              const a = (i / 11) * 6.28;
              return [Math.cos(a) * 300, Math.sin(a) * 82];
            })
            .sort((a, b) => a[1] - b[1])
            .map(([x, y], _i) =>
              grp(
                pl(
                  x,
                  y - 14,
                  R(-30, 30),
                  1.05,
                  P("M0 -40C30 -36 34 10 22 34Q0 48 -22 34C-34 10 -30 -36 0 -40Z", "#a8622e") +
                    L("M0 -32L0 34M-12 -22Q-18 4 -11 28M12 -22Q18 4 11 28", "#6e3a1a", 4),
                ),
              ),
            )
            .join(""),
      }),
    { side: 1, y: 690, k: 1.2 },
  ],
  "merilyns-apfelkuchen": [
    "S",
    () => {
      const apple = () => {
        const b = "M-108 0C-108 -92 108 -92 108 0C108 92 -108 92 -108 0Z";
        return (
          P(b, "#f0d383") +
          clipTo(
            b,
            rep(
              13,
              (i) =>
                L(`M${-96 + i * 16} -84Q${-90 + i * 15} 0 ${-96 + i * 16} 84`, "#a8702e", 4.5, 0.85) +
                L(`M${-90 + i * 16} -70Q${-84 + i * 15} 0 ${-90 + i * 16} 70`, "#fdf0be", 4, 0.8),
            ),
          )
        );
      };
      const c = round(
        "#a8622e",
        "#c98544",
        spots(70, 365, ["#a8622e", "#e0a866", "#8a4a20"], 4, 12, 0.5) +
          rep(5, (i) => {
            const a = i * 1.2566 - 1.57;
            return grp(pl(Math.cos(a) * 228, Math.sin(a) * 228, a * 57.3 + 90, 1.0, apple()));
          }) +
          grp(pl(0, 0, 20, 0.92, apple())) +
          dust(150, 370),
      );
      return plate("#b3204a", 505) + c;
    },
    { k: 1.07 },
  ],
  "merilyns-pflaumenkuchen": [
    "H",
    () => {
      const d = K.dish(620, 440, "#3f6f86", "#e3b368");
      return (
        d.back +
        clipTo(
          d.path,
          rep(35, (i) =>
            grp(pl(-500 + (i % 7) * 167, -330 + Math.floor(i / 7) * 165, R(-18, 18) + (i % 2 ? 90 : 0), 1.5, plum())),
          ) + grp(rep(150, () => pl(R(-570, 570), R(-390, 390), R(360), R(0.8, 1.15), streusel()))),
        )
      );
    },
    { k: 1.12 },
  ],
  "no-bake-lebkuchen-cheesecake-cups": [
    "W",
    () => {
      const cup = () =>
        at(
          0,
          0,
          0,
          1,
          P("M-150 -70L150 -70L128 130Q0 158 -128 130Z", "#efd3a4") +
            rep(26, () => D(R(-120, 120), R(-46, 40), R(2, 4), "#b9793f", 0.7)) +
            P("M-140 44Q0 72 140 44L128 130Q0 158 -128 130Z", "#a5642e") +
            rep(46, () => D(R(-120, 120), R(72, 132), R(3, 7), pick(["#7d4520", "#d39a58"]), 0.85)) +
            P("M-150 -70C-150 -106 150 -106 150 -70C150 -34 -150 -34 -150 -70Z", "#f8e5c0"),
        ) +
        at(0, -88, 0, 1.12, whip()) +
        rep(16, () => D(R(-64, 64), R(-170, -70), R(2.5, 5), "#a5602f", 0.85));
      return ovalPlate(215, 650) + pl(0, 30, 0, 1.02, cup()) + pl(-330, 96, 0, 1.1, cup()) + pl(330, 96, 0, 1.1, cup());
    },
    { side: 1, y: 690, k: 1.16 },
  ],
  "russischer-zupfkuchen": [
    "S",
    () => {
      const f = () =>
        P(blob(R(52, 78), R(38, 58), 0.2, 10), pick(["#5a3220", "#6b3e28", "#4c2818"])) +
        L("M-30 -12Q0 -26 26 -14", "#a06a4a", 6, 0.6);
      const p = [
        [0, -20],
        [-150, -80],
        [60, -190],
        [190, -60],
        [-70, 150],
        [120, 120],
        [-240, 90],
        [-110, -240],
        [250, 110],
        [20, 270],
        [-230, -190],
        [-190, 235],
        [200, -210],
        [290, 20],
      ];
      return cutCake(
        round(
          "#4c2818",
          "#f6e0a4",
          spots(16, 340, ["#dfa95c"], 16, 40, 0.35) + p.map(([x, y]) => grp(pl(x, y, R(360), 1, f()))).join(""),
        ),
        "#4c2818",
        "#b3204a",
      );
    },
    { k: 1.08 },
  ],
  schokokuchen: [
    "H",
    () =>
      cutCake(
        round(
          "#4a2616",
          "#5f3522",
          rep(8, () => {
            const a = R(6.28),
              d = R(60, 250);
            return L(
              `M${Math.cos(a) * d} ${Math.sin(a) * d}l${R(-60, 60)} ${R(-60, 60)}l${R(-40, 40)} ${R(-40, 40)}`,
              "#371a0e",
              5,
              0.7,
            );
          }) +
            spots(60, 360, ["#7d4a30", "#46240f"], 4, 12, 0.6) +
            rep(300, () => {
              const a = R(6.28),
                d = Math.sqrt(R()) * 366;
              return D(Math.cos(a) * d, Math.sin(a) * d, R(3, 13), "#ffffff", R(0.3, 0.8));
            }),
        ),
        "#4a2616",
        "#b3204a",
      ),
    { k: 1.08 },
  ],
  "veganer-cheesecake": [
    "S",
    () =>
      slice({
        plateC: "#b3204a",
        crust: "#a5713f",
        layers: [
          { h: 190, c: "#fdf6e2", n: 20, d: () => D(0, 0, R(2, 4.5), "#e8c84a", 0.8) },
          { h: 72, c: "#a5713f", n: 64, d: crumbB(["#7d4f28", "#d3a368", "#f4e8cc"], 6, 13) },
        ],
        top: "#fffaf0",
        topDeco:
          grp(pl(215, -52, 0, 1.25, whip())) +
          rep(12, () => {
            const [x, y] = inTri(0.15);
            return L(`M${x} ${y}q10 -6 22 2`, "#e8c84a", 5, 0.9);
          }),
      }),
    { side: 1, y: 645, k: 1.22 },
  ],
  "versunkener-kirschkuchen": [
    "W",
    () => {
      const p = [...Array(8)]
        .map((_, i) => [Math.cos(i * 0.785) * 285, Math.sin(i * 0.785) * 285])
        .concat(
          [...Array(6)].map((_, i) => [Math.cos(i * 1.047 + 0.4) * 165, Math.sin(i * 1.047 + 0.4) * 165]),
          [
            [0, 0],
            [62, 58],
            [-64, 40],
          ],
        );
      return cutCake(
        round(
          "#8a5028",
          "#b0713a",
          spots(80, 365, ["#4a2616"], 4, 9, 0.85) +
            spots(40, 365, ["#d39a58"], 6, 14, 0.5) +
            p
              .map(([x, y]) =>
                grp(
                  pl(x + R(-16, 16), y + R(-16, 16), 0, 1.12, C(0, 0, 38, "#8a5028", { line: 0 }) + cherry("#7a1030")),
                ),
              )
              .join("") +
            dust(120, 365),
        ),
        "#8a5028",
        "#4f6f58",
      );
    },
    { k: 1.08 },
  ],
  "toblerone-mousse": [
    "H",
    () => {
      const q = (c, h, s) =>
        P("M-205 0C-170 -128 170 -128 205 0C170 128 -170 128 -205 0Z", c) +
        L("M-170 -14C-110 -78 110 -78 170 -14", h, 18, 0.75) +
        L("M-160 26C-90 58 90 58 160 26", s, 9, 0.5) +
        L("M-120 -26C-60 -44 60 -44 118 -28", h, 7, 0.7);
      const st = (k) => pl(0, 0, 0, k, F.strawberry());
      return (
        plate("#b3204a") +
        at(-70, -120, -24, 1.02, q("#5a3220", "#8f5c40", "#2f170c"), "m") +
        at(-20, 75, -24, 1.02, q("#fbf0d2", "#ffffff", "#d9c593"), "m") +
        at(235, -120, 0, 1.0, whip(), "m") +
        at(-215, 175, -20, 0.85, st(1)) +
        at(-140, 240, 24, 0.75, st(1)) +
        at(255, 60, 0, 1, F.raspberry()) +
        at(215, 130, 40, 1, F.raspberry()) +
        at(290, 140, 10, 0.95, F.raspberry())
      );
    },
    { k: 1.2 },
  ],
  "bratapfelsorbet-mit-schokopraline-und-weisser-mousse": [
    "S",
    () => {
      const q = (c, h, s) =>
        P("M-150 0C-124 -100 124 -100 150 0C124 100 -124 100 -150 0Z", c) +
        L("M-122 -12C-80 -62 80 -62 122 -12", h, 15, 0.8) +
        L("M-114 22C-64 48 64 48 114 22", s, 8, 0.6);
      const praline = () =>
        P("M-88 -70L74 -84L92 58L-70 76Z", "#4a2616") +
        P("M-88 -70L74 -84L80 -40L-82 -24Z", "#6b3e28", { line: 0, op: 0.6 }) +
        rep(60, () => D(R(-70, 72), R(-62, 56), R(2.5, 7), pick(["#8a5a3a", "#a87850"]), 0.8));
      const nut = () =>
        P(blob(R(17, 24), R(12, 17), 0.14, 7), pick(["#c47a2c", "#a8602a", "#dc9a48"]), { sw: 3 }) +
        D(-5, -5, 4, "#fbe3b0", 0.9);
      const crumb = () => P(blob(R(13, 25), R(11, 20), 0.2, 7), pick(["#a8683a", "#bd8048", "#94562c"]), { sw: 2.6 });
      return (
        plate("#b3204a", 460) +
        `<g transform="translate(0 -10) scale(1.32)"><g transform="rotate(-14)">${K.pile(
          300,
          [
            [120, crumb],
            [34, nut],
          ],
          0.52,
        )}</g>` +
        at(-190, 0, -30, 1, q("#dfae5c", "#f8dfa0", "#a8702e"), "m") +
        at(20, -70, 8, 1.05, praline(), "m") +
        at(190, 20, -30, 1, q("#fffaf0", "#ffffff", "#d9cba8"), "m") +
        `<g transform="translate(-10 110)">${K.pile(110, [[14, nut]], 0.5)}</g></g>`
      );
    },
    { k: 1.15 },
  ],
};
