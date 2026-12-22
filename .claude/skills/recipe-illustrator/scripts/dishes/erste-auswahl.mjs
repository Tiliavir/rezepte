import * as F from "../food.mjs";
export default {
  "30-minuten-pho": [
    "S",
    F.pho,
    {
      x: 740,
      items: [
        [F.rest, 1432, 235, 4, 1],
        [F.chopsticks, 1455, 600, 184, 1.02],
      ],
    },
  ],
  "linzer-kappus": ["H", F.linzerCut, { k: 1.08 }],
  mailaender: ["S", F.mailaender, { k: 1.18 }],
  "pizza-parma": ["W", F.pizza, { k: 1.14 }],
  "erdbeer-spargel-pasta": ["W", F.pasta, { k: 1.22 }],
  "spaghetti-salbeibutter": ["H", F.salbei, { k: 1.22 }],
  "maronen-suppe": ["W", F.maronen],
  tzatziki: ["V", F.tzatziki],
  "vegetarischer-avocado-burger": ["S", F.burger, { k: 1.32, y: 570, side: 1 }],
  "beeren-tiramisu": ["H", F.tiramisu, { k: 1.12, y: 625, side: 1 }],
  "pflaumen-bananen-marmelade": ["W", F.jar, { k: 1.1, y: 650, side: 1 }],
  zitronenkuchen: ["V", F.zitrone, { k: 1.22, y: 572, side: 1 }],
};
