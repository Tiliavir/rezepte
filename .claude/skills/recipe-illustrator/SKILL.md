---
name: recipe-illustrator
description: Zeichnet für ein Rezept in diesem Repo die Illustration im Stil „Tusche und Aquarell“ (illustration.jpg). Verwenden, wenn ein neues Rezept noch kein Bild hat oder eine vorhandene Illustration geändert werden soll.
---

# Rezept illustrieren

Jedes Rezept ohne eigenes Foto bekommt `content/recipes/<slug>/illustration.jpg`.
Die Bilder sind Code: Jedes Gericht ist ein Eintrag unter `scripts/dishes/`, `scripts/draw.mjs`
macht daraus das JPG. So bleiben alle Bilder in einem Stil und jederzeit änderbar.

## Bildregeln

1. Nur das **fertige Gericht**, so wie es laut `directions` auf den Tisch kommt.
2. **Keine** Zutaten drumherum, keine Rezeptkarte, kein Text, keine Serviette, keine Gabel.
   Stäbchen sind bei passenden Gerichten erwünscht: Spitzen auf dem Bänkchen, Griffe unten.
3. **Nah am Rezept**: sichtbar ist, was im Rezept steht, in der dort beschriebenen Form
   (gewürfelt, gehackt, in Ringen), Belag und Schichten in der dortigen Reihenfolge. Nichts zeigen, was
   herausgesiebt oder untergerührt wird, und nichts dazuerfinden.
4. Ähnliche Gerichte unterscheidbar machen: anderes Gefäss, andere Randfarbe, angeschnitten statt ganz.
5. Stil nicht verändern: Tuscherand und Aquarellwirkung kommen aus `lib.mjs`.

## Ablauf

1. **Rezept ganz lesen**, auch Komponenten und Hinweise. Festhalten: Gefäss, Grundfarbe, sichtbare Teile.
   Lässt das Rezept Wichtiges offen (z.B. die Nudelsorte), eine übliche Variante wählen und im PR nennen.
2. **Vorlage suchen**: das ähnlichste Gericht unter `scripts/dishes/` lesen und dessen Aufbau übernehmen.
3. **Eintrag anlegen** in der passenden Datei (siehe unten); Schlüssel ist der Slug des Rezeptordners.
4. **Zeichnen**, vom Wurzelverzeichnis des Repos aus:

   ```bash
   node .claude/skills/recipe-illustrator/scripts/draw.mjs <slug>
   ```

   Braucht Google Chrome und ImageMagick (`convert`). Heisst Chrome anders: `CHROME=/pfad/zu/chrome node …`.
5. **Bild ansehen** und nachbessern, bis das Gericht ohne Titel erkennbar ist. Auch klein prüfen
   (`convert illustration.jpg -resize 240x /tmp/klein.jpg`), denn in der Übersicht ist es nur eine Kachel.
   Nichts Wichtiges an den Rand setzen: Die Startseite schneidet auf Hochformat 4:5 zu.
6. **Prüfen**: `npm run lint` und `npm run build`. Eintrag und Bild zusammen committen.

`image` im Front Matter bleibt leer: Die Seite nimmt das erste Bild im Ordner. Gibt es ein eigenes Foto,
`image: foto.jpg` setzen; das Foto hat Vorrang vor der Illustration.

## Eintrag

```js
"tomaten-suppe": ["S", () => bowl("#b3204a", "#d8482c", swirl("#ee8a6a", 250) + pepper(40, 300) + at(0, 0, 20, 1, F.basil()))],
```

`"<slug>": [Hintergrund, Zeichenfunktion, Optionen?]`

- **Hintergrund**: `S` Salbei, `H` Himbeere, `W` warmes Beige, `V` helles Blau. Zum Gericht kontrastierend wählen.
- **Zeichenfunktion**: liefert SVG, Nullpunkt in der Bildmitte, y nach unten.
- **Optionen**: `k` Grösse (Standard 1.2), `x`/`y` Mitte (800/600), `side: 1` Seitenansicht mit Tischlinie
  bei y ≈ 1120, `items` Beiwerk als `[Funktion, x, y, Drehung, Grösse]` (Stäbchen: siehe `hot-pot`).

| Datei | Inhalt |
|---|---|
| `dishes/suppen-salate-vorrat.mjs` | Suppen, Salate, Salsas, Dips, Gläser, Getränke |
| `dishes/hauptgerichte-beilagen.mjs` | Hauptgerichte, Beilagen, Burger, Bratlinge |
| `dishes/kuchen-desserts.mjs` | Kuchen, Gebäck, Desserts |
| `dishes/erste-auswahl.mjs` | die ersten zwölf Bilder; die Zeichnungen stehen in `food.mjs`. Nicht erweitern |

## Bausteine

`lib.mjs` hat die Grundformen (dort kommentiert), `kit.mjs` alles Weitere. Erst dort suchen, dann Neues bauen.

| Aufbau | Baustein | Beispiel |
|---|---|---|
| Von oben | `bowl`, `plate`, `pot`, `pan`, `dish` (Auflaufform), `board`, `parchment`, `smallBowl` (Dip) | `kartoffelsalat`, `kaesespaetzle` |
| Gemischtes | `pile(radius, [[Anzahl, Stück, Grösse], …])` verteilt gleichmässig | `sommerlicher-reissalat` |
| Stücke | `dice`, `chTom`, `carS`, `pea`, `mush`, `spin`, `ruc`, `cor`, `par`, `rice`, `strip`, … | `tofu-curry` |
| Bratlinge | `patty(Farbe, Bräunung, [Sprenkel])` | `gruenkernbratlinge` |
| Burger | `burgerStack([[Höhe, Schicht], …])`, Schichten in `B`, von unten nach oben | `burger` |
| Kuchen von oben | `round`, angeschnitten mit `cutCake` | `russischer-zupfkuchen` |
| Kuchenstück | `slice({ layers })`, Schichten von oben nach unten | `himbeer-cheesecake` |
| Ganzer Kuchen seitlich | `cakeSide` | `kuerbiskuchen` |
| Gläser | `jar` (Deckel), `glass` (offen, geschichtet) | `feigen-chutney`, `couscous-salat` |

Fallstricke:

- Zufall nur über `R`, `pick`, `pile`; der Startwert kommt aus dem Slug. Gleicher Code ergibt so das gleiche Bild.
- Der Tuscherand entsteht durch die Filter in `at` und `grp`. Viele kleine Teile in **ein** `grp` legen,
  sonst dauert das Zeichnen lange.
- Reis, Linsen und feine Streifen ohne dicken Rand zeichnen (`rice`, `grain`), sonst wird das Bild zu dunkel.
- Inhalte in Gefässen mit `clipTo(circ(r), …)` begrenzen; `bowl` und `pot` tun das selbst.
