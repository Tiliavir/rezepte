// Grundlagen: Zufall mit Startwert, Formen, Tusche- und Aquarellfilter.
// Farben und Strichstärke hier bestimmen den Stil aller Bilder.
let s = 1;
export const seed = (n) => {
  s = n;
};
// R(a) -> 0..a, R(a, b) -> a..b; nie Math.random(), sonst ändert sich das Bild bei jedem Lauf
export const R = (a = 1, b) => {
  s = (s + 0x6d2b79f5) >>> 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  const r = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  return b === undefined ? r * a : a + r * (b - a);
};
export const INK = "#3a2028";
const f = (n) => (+n).toFixed(1);
// geschlossene, weiche Kurve durch Punkte
export function smooth(p) {
  let d = "";
  const n = p.length;
  for (let i = 0; i < n; i++) {
    const a = p[(i - 1 + n) % n],
      b = p[i],
      c = p[(i + 1) % n],
      e = p[(i + 2) % n];
    if (!i) d = `M${f(b[0])} ${f(b[1])}`;
    d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
  }
  return `${d}Z`;
}
// unregelmässige Ellipse: Radien, Unruhe j, Punkte n, Mittelpunkt
export const blob = (rx, ry = rx, j = 0.06, n = 12, x = 0, y = 0) =>
  smooth(
    [...Array(n)].map((_, i) => {
      const a = (i / n) * 6.2832,
        k = 1 + R(-j, j);
      return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k];
    }),
  );
// gefüllte Form mit Tuscherand; { sw } Strichstärke, { line: 0 } ohne Rand, { op } Deckkraft
export const P = (d, fill, o = {}) =>
  `<path d="${d}" fill="${fill}"${o.op ? ` opacity="${o.op}"` : ""} ${o.line === 0 ? "" : `stroke="${INK}" stroke-width="${o.sw || 4.5}" stroke-linejoin="round"`}/>`;
// Detailstrich ohne Tuscherand
export const L = (d, c, w, op = 1) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"/>`;
// Schlauch mit Tuscherand (Nudel, Stiel)
export const T = (d, c, w) => L(d, INK, w + 8) + L(d, c, w);
// Kreis mit Tuscherand
export const C = (x, y, r, fill, o) =>
  P(`M${f(x - r)} ${f(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`, fill, o);
// Fleck ohne Rand (Glanz, Krümel, Pfeffer)
export const D = (x, y, r, fill, op = 1) => C(x, y, r, fill, { line: 0, op });
// platzieren und mit Tuschefilter versehen: size s | m | l
export const at = (x, y, rot, k, c, size = "s") =>
  `<g filter="url(#w${size})"><g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${k})">${c}</g></g>`;
export const clip = (id, d, c) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${c}</g>`;
// Kreis als Pfad, z.B. für clipTo
export const circ = (r, x = 0, y = 0) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const wf = (
  n,
  k,
) => `<filter id="w${n}" x="-30%" y="-30%" width="160%" height="160%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${k}" xChannelSelector="R" yChannelSelector="G" result="g"/>
<feTurbulence type="fractalNoise" baseFrequency=".012 .02" numOctaves="4" seed="9"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 .97 0 0 0 0 .9 0 1.1 0 0 -.42"/><feComposite in2="g" operator="in" result="wash"/><feMerge><feMergeNode in="g"/><feMergeNode in="wash"/></feMerge></filter>`;
export const defs = () => `<defs>${wf("s", 9)}${wf("m", 12)}${wf("l", 14)}
<filter id="paper" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".6 .5" numOctaves="3"/><feColorMatrix values="0 0 0 0 .35 0 0 0 0 .25 0 0 0 0 .18 0 .55 0 0 -.2"/></filter></defs>`;
