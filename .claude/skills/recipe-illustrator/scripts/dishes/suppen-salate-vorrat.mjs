import * as F from "../food.mjs";
import * as K from "../kit.mjs";
import { at, blob, C, circ, D, INK, L, P, R } from "../lib.mjs";

const { rep, pick, pl, grp, clipTo, pile, bowl, pepper, spots, swirl } = K;
// Maiskorn und Bruchstück eines Tortilla-Chips
const corn = () =>
  P("M-15 -12Q0 -24 15 -12Q19 6 4 18Q0 21 -4 18Q-19 6 -15 -12Z", pick(["#f7c93a", "#f3b92c", "#fad75e"]), { sw: 3 }) +
  D(-5, -7, 4, "#fff0b0");
const chip = (k = 1) => {
  const j = () => R(-9, 9) * k;
  return (
    P(
      `M${-34 * k + j()} ${26 * k + j()}L${j()} ${-36 * k + j()}L${36 * k + j()} ${22 * k + j()}Q0 ${32 * k} ${-34 * k} ${26 * k}Z`,
      pick(["#eeb443", "#f3c25a", "#e6a636"]),
      { sw: 3.5 },
    ) + rep(5, () => D(R(-14, 14) * k, R(-8, 18) * k, R(2, 4), "#b06f1e", 0.7))
  );
};
const soup = (rim, c, c2, deco) => bowl(rim, c, D(-50, -40, 290, c2, 0.6) + deco);
export default {
  "altlaender-apfelsuppe": [
    "S",
    () =>
      soup(
        "#4f6f58",
        "#e39a32",
        "#efb254",
        swirl("#f7cf86", 250) +
          pepper(40, 300) +
          pile(130, [[34, K.par, 0.8]]) +
          at(0, 10, -20, 1.15, F.coriander()) +
          at(40, 30, 40, 0.95, F.coriander()),
      ),
  ],
  "anti-erkaeltungssuppe": [
    "W",
    () =>
      soup(
        "#b3204a",
        "#e2b04a",
        "#edc46a",
        spots(26, 350, ["#f8e08c"], 6, 17, 0.75) +
          pile(330, [
            [
              26,
              () =>
                P("M-26 -15L26 -15Q34 0 26 15L-26 15Q-34 0 -26 -15Z", "#f5dd9c", { sw: 3.5 }) +
                C(24, 0, 9, "#a87a34", { sw: 2.5 }),
            ],
            [34, K.carD, 1.15],
            [24, K.celD, 1.1],
            [34, K.pea],
            [16, K.spr, 1.15],
            [17, K.mushC],
          ]) +
          pile(300, [[34, K.par]]),
      ),
  ],
  "tex-mex-maiscremesuppe": [
    "V",
    () => {
      const chicken = () =>
        P(blob(R(46, 62), R(24, 32), 0.14, 10), pick(["#f0d3a4", "#e9c48e", "#f5dfb8"])) +
        P(blob(R(22, 32), R(9, 14), 0.2, 8), "#c8703a", { line: 0, op: 0.5 });
      const leek = () => {
        const c = pick(["#79b544", "#9ccb62", "#5f9f45"]);
        return L("M-24 10A25 25 0 0 1 24 10", INK, 18) + L("M-24 10A25 25 0 0 1 24 10", c, 11);
      };
      return soup(
        "#b3204a",
        "#f3c566",
        "#f8d98c",
        spots(40, 360, ["#e08a3c", "#fbe6a8"], 4, 11, 0.6) +
          pile(330, [
            [17, chicken],
            [52, corn, 1.05],
            [24, leek],
          ]) +
          pl(120, 90, 0, 1, pile(170, [[22, () => chip(0.8)]])) +
          pl(
            -115,
            -95,
            0,
            1,
            grp(
              P(blob(98, 82, 0.09, 11), "#fffdf6") + L("M-58 18Q-30 -46 34 -34M-24 40Q20 44 52 2", "#ddd5bf", 8, 0.8),
            ),
          ) +
          pile(300, [[20, K.strip("#d3221c", "#f58a72", 26, 8)]]) +
          pepper(40, 340),
      );
    },
  ],
  "veganer-tex-mex-salat": [
    "H",
    () => {
      const romaine = () => {
        const c = pick(["#8fc255", "#a9d36c", "#6fae43", "#cfe59a"]);
        return (
          P(
            `M-70 ${R(-14, -6)}Q-40 ${R(-34, -20)} -8 -14Q28 ${R(-34, -18)} 70 ${R(-14, -4)}L68 14Q30 ${R(14, 30)} 0 16Q-40 ${R(16, 32)} -70 14Z`,
            c,
            { sw: 3.5 },
          ) + L("M-56 2Q0 -6 56 3", "#eef7cf", 6, 0.8)
        );
      };
      const bean = () =>
        P(
          "M-24 -4C-22 -20 20 -22 25 -4C27 12 12 17 4 11Q-2 7 -8 12C-18 17 -26 10 -24 -4Z",
          pick(["#3b2430", "#4a2c38"]),
          {
            sw: 3,
          },
        ) + L("M-12 -9Q0 -14 11 -10", "#a58794", 4, 0.8);
      const sweet = K.dice("#e8792a", "#f9b26a", 37);
      return bowl(
        "#4f6f58",
        "#b9d97e",
        pile(385, [[110, romaine]]) +
          pile(355, [
            [58, bean],
            [66, corn],
            [22, romaine, 0.8],
          ]) +
          pile(345, [
            [24, () => chip(0.95)],
            [19, sweet],
          ]) +
          pile(340, [[30, K.spr, 0.9]]) +
          pl(
            -120,
            95,
            0,
            1,
            grp(
              P(blob(128, 108, 0.08, 13), "#a3c04c") +
                rep(26, () =>
                  pl(
                    R(-84, 84),
                    R(-68, 68),
                    R(360),
                    1,
                    P(blob(R(12, 24), R(9, 16), 0.2, 8), pick(["#c3d873", "#8fb040", "#b4cc5e"]), { sw: 2 }),
                  ),
                ) +
                rep(20, () => D(R(-76, 76), R(-62, 62), R(5, 11), pick(["#dbe79c", "#84a63a"]), 0.85)),
            ),
          ) +
          pepper(40, 340),
      );
    },
  ],
  "avocado-mango-salsa": [
    "H",
    () =>
      bowl(
        "#4f6f58",
        "#e9c08a",
        pile(372, [
          [60, K.tom],
          [50, K.mango],
        ]) +
          pile(365, [
            [50, K.avo, 1.1],
            [34, K.mango],
            [34, K.tom],
            [56, K.onR],
            [24, K.cashew, 0.95],
            [40, K.cor],
            [
              14,
              () =>
                pl(
                  0,
                  0,
                  0,
                  0.55,
                  K.pepR()
                    .replace(/#cf2a2a/g, "#4f8f3d")
                    .replace(/#f07a62/g, "#a8d080"),
                ),
            ],
          ]),
      ),
  ],
  "tomaten-mango-salsa": [
    "W",
    () =>
      bowl(
        "#b3204a",
        "#e9b08a",
        pile(372, [
          [70, K.tom, 1.1],
          [60, K.mango, 1.1],
        ]) +
          pile(365, [
            [56, K.tom, 1.12],
            [52, K.mango, 1.12],
            [66, K.onR, 1.1],
            [22, K.cor],
          ]),
      ),
  ],
  "linsen-schnibbel-salat": [
    "S",
    () =>
      bowl(
        "#c9a24a",
        "#5b4034",
        pile(378, [[620, K.grain("#4a3530", "#2b1c1a", 9)]]) +
          pile(362, [
            [46, K.carD, 1.05],
            [42, K.pepR, 0.95],
            [42, K.cuke, 0.95],
            [34, () => P(blob(17, 12, 0.12, 7), "#8e1230", { sw: 3 })],
            [26, K.spr],
            [20, K.onW],
          ]) +
          pile(350, [
            [150, K.grain("#4a3530", "#2b1c1a", 9)],
            [30, F.herb],
          ]),
      ),
  ],
  "sommerlicher-reissalat": [
    "H",
    () =>
      bowl(
        "#4f6f58",
        "#efe6d0",
        pile(376, [[520, K.rice()]]) +
          pile(350, [
            [24, K.chTom],
            [32, K.avo, 1.05],
            [26, K.strip("#8e1f1a", "#d8604a", 38, 15)],
            [24, K.spr],
            [20, K.spin],
            [42, K.pine],
          ]) +
          pile(350, [[90, K.rice()]]),
      ),
  ],
  "nudelsalat-mit-avocado-mango-salsa-und-mango-dressing": [
    "W",
    () => {
      const fus = () =>
        rep(5, (i) =>
          pl(
            -44 + i * 22,
            0,
            24,
            1,
            P("M-13 -25Q15 -22 13 25Q-15 22 -13 -25Z", i % 2 ? "#f6d98a" : "#edc25e", { sw: 3.5 }),
          ),
        );
      return bowl(
        "#3f6f86",
        "#f2c766",
        pile(372, [[70, fus]]) +
          pile(355, [
            [44, fus],
            [
              17,
              () => C(0, 0, 34, "#fffdf6") + L("M-16 -14Q-2 -24 14 -16", "#ffffff", 6) + D(6, 8, 10, "#eee6d2", 0.8),
            ],
            [22, K.mango],
            [22, K.avo],
            [22, K.tom],
            [24, K.onR],
            [12, K.cashew],
            [22, K.cor],
          ]),
      );
    },
  ],
  kartoffelsalat: [
    "S",
    () => {
      const po = () => P(blob(56, 46, 0.06, 11), "#f1d779") + P(blob(42, 33, 0.08, 10), "#f8e8a4", { line: 0 });
      const egg = () => C(0, 0, 42, "#fffdf6") + C(4, 2, 21, "#f3b13a", { sw: 3 });
      const gu = () =>
        C(0, 0, 24, "#8fa845", { sw: 3.5 }) +
        D(0, 0, 16, "#c9d98a") +
        rep(4, (i) => D(Math.cos(i * 1.57) * 8, Math.sin(i * 1.57) * 8, 2.6, "#7d9438"));
      return bowl(
        "#b3204a",
        "#f7ecc4",
        pile(372, [[62, po]]) +
          pile(355, [
            [34, po],
            [13, egg],
            [32, gu],
            [34, K.lyoner],
            [26, K.onW],
          ]) +
          rep(16, () =>
            L(`M${R(-290, 240)} ${R(-290, 290)}q${R(20, 40)} ${R(-22, 22)} ${R(50, 90)} 0`, "#fffbea", 15, 0.7),
          ),
      );
    },
  ],
  "zucchini-joghurt-dip": [
    "W",
    () =>
      bowl(
        "#4f6f58",
        "#f7f5ea",
        swirl("#e2dfca", 300) +
          rep(190, () => {
            const a = R(6.28),
              d = Math.sqrt(R()) * 365;
            return pl(
              Math.cos(a) * d,
              Math.sin(a) * d,
              R(360),
              1,
              (() => {
                const l = R(14, 30),
                  b = R(-12, 12);
                return R() > 0.45
                  ? L(`M${-l} 0Q0 ${b} ${l} 0`, "#3f7a34", 9) + L(`M${-l} 2Q0 ${b + 3} ${l} 2`, "#dcebb0", 5)
                  : L(`M${-l} 0Q0 ${b} ${l} 0`, "#a9b886", 9) + L(`M${-l} 0Q0 ${b} ${l} 0`, "#f0f3cd", 5);
              })(),
            );
          }) +
          pile(330, [[60, F.herb, 0.8]]) +
          pepper(60, 330),
      ),
  ],
  suesskartoffelpuree: [
    "S",
    () =>
      bowl(
        "#c9a24a",
        "#ea8a34",
        grp(P(blob(330, 318, 0.05, 14), "#ee9440")) +
          [1, 0.76, 0.52]
            .map(
              (k) =>
                L(
                  `M${-280 * k} ${70 * k}C${-260 * k} ${-270 * k} ${210 * k} ${-300 * k} ${280 * k} ${-40 * k}C${300 * k} ${210 * k} ${40 * k} ${290 * k} ${-130 * k} ${220 * k}`,
                  "#f9bd7c",
                  26 * k + 6,
                  0.9,
                ) +
                L(
                  `M${-262 * k} ${84 * k}C${-240 * k} ${-240 * k} ${196 * k} ${-270 * k} ${262 * k} ${-24 * k}C${280 * k} ${200 * k} ${40 * k} ${268 * k} ${-116 * k} ${204 * k}`,
                  "#c96f22",
                  7,
                  0.5,
                ),
            )
            .join("") +
          D(10, 20, 92, "#f9d264", 0.55) +
          at(
            10,
            6,
            -14,
            1,
            P("M-56 -34L44 -40L62 -10L58 34L-44 40L-62 10Z", "#fbe28a") +
              P("M-56 -34L44 -40L62 -10L-44 -4Z", "#fff3bd", { line: 0 }),
            "s",
          ) +
          pepper(70, 240),
      ),
  ],
  "mango-dressing": [
    "H",
    () => {
      const g =
          "M-86 -420L86 -420L86 -230C96 -150 215 -110 215 20L215 360Q215 430 145 430L-145 430Q-215 430 -215 360L-215 20C-215 -110 -96 -150 -86 -230Z",
        i =
          "M-150 -20C-120 -70 120 -70 150 -20Q192 10 192 60L192 350Q192 406 136 406L-136 406Q-192 406 -192 350L-192 60Q-192 10 -150 -20Z";
      return (
        at(0, 0, 0, 1, P(g, "#e3ece7"), "l") +
        at(0, 0, 0, 1, P(i, "#f2a531"), "m") +
        clipTo(
          i,
          D(-60, 250, 170, "#f8c05a", 0.6) +
            rep(60, () => D(R(-180, 180), R(-40, 390), R(2.5, 6), pick(["#c24a1c", "#f9dc94", "#d9821c"]), 0.8)),
        ) +
        at(
          0,
          0,
          0,
          1,
          P("M-104 -470Q0 -484 104 -470L104 -404Q0 -392 -104 -404Z", "#c9955c") +
            rep(8, () => D(R(-90, 90), R(-460, -414), 4, "#94683a", 0.6)),
          "m",
        ) +
        at(
          0,
          0,
          0,
          1,
          L("M-168 60L-168 330", "#fff", 18, 0.55) +
            L("M-58 -380L-58 -240", "#fff", 10, 0.6) +
            L("M160 120L160 320", "#fff", 9, 0.4),
        )
      );
    },
    { side: 1, y: 640, k: 1.12 },
  ],
  gemuesebruehe: [
    "S",
    () =>
      K.jar({
        fill: "#9aa84a",
        lid: "#4f6f58",
        lidD: "#2f4a38",
        bits: [
          620,
          () =>
            P(
              blob(R(9, 20), R(8, 15), 0.2, 6),
              pick(["#7f9c3c", "#b9c96a", "#ee8a2c", "#f3a656", "#e8e0b0", "#5f8a34", "#d8dc9a"]),
              { sw: 1.8 },
            ),
        ],
      }),
    { side: 1, y: 650, k: 1.1 },
  ],
  "feigen-chutney": [
    "H",
    () =>
      K.jar({
        fill: "#7c2b2a",
        lid: "#b3204a",
        lidD: "#7b0c2a",
        bits: [
          64,
          () =>
            R() > 0.45
              ? P(blob(R(40, 66), R(30, 46), 0.1, 10), "#a3423a", { sw: 3 }) +
                P(blob(R(24, 38), R(16, 26), 0.12, 9), "#d9785a", { line: 0 }) +
                rep(12, () => D(R(-26, 26), R(-16, 16), 3, "#fbe3a4"))
              : K.strip(pick(["#8f3152", "#6b1f38"]), "#c9688a", R(30, 52), 12)(),
        ],
      }),
    { side: 1, y: 650, k: 1.1 },
  ],
  kaffee: [
    "W",
    () =>
      at(
        0,
        0,
        0,
        1,
        C(0, 0, 430, "#fdfaf2") + L(circ(406), "#b3204a", 6, 0.7) + C(0, 0, 318, "#f6f0e2", { sw: 3 }),
        "l",
      ) +
      at(
        0,
        0,
        0,
        1,
        P(
          "M235 -62C360 -120 420 -40 408 20C396 96 300 92 236 62L240 24C300 44 352 44 358 6C362 -36 310 -48 244 -22Z",
          "#fdfaf2",
        ) +
          C(0, 0, 272, "#fdfaf2") +
          C(0, 0, 238, "#5a3320"),
        "l",
      ) +
      clipTo(
        circ(235),
        D(0, 0, 235, "#4a2817") +
          L(circ(214), "#b9793f", 22, 0.75) +
          L(circ(188), "#8a5228", 14, 0.5) +
          rep(46, () => {
            const a = R(6.28),
              d = R(170, 226);
            return D(Math.cos(a) * d, Math.sin(a) * d, R(4, 11), "#d9a05c", 0.75);
          }) +
          L("M-110 -90Q-40 -150 50 -128", "#c98a52", 12, 0.45) +
          rep(26, () => D(R(-120, 120), R(-110, 120), R(2, 4), "#c98a52", 0.7)),
      ),
  ],
};
