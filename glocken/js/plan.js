// Lageplan für Stufe 1 "Der verstummte Wald". Norden ist +Z. Die Welt (Boden, Weg) und das Spiel (stage1.js) lesen beide hier.
export const PLAN = {
  // Weg vom Aussichtspunkt über die Weite Matte, die Brücke und durch den Flüsterwald bis in die Glockenhalle
  path: [[0, 46], [1, 52], [5, 66], [-2, 84], [-7, 98], [-7.5, 106], [-7.5, 118], [-5, 128], [2, 138], [-2, 147], [-6, 153], [-8, 160], [-14, 167], [-20, 174], [-27, 183], [-33, 191]],
  bridge: { x: -7.5, z0: 107.2, z1: 116.8, w: 3.4, top: 0.4 },
  forestZ: 118,                               // ab hier beginnt der Flüsterwald
  gate1: { x: -4, z: 150 },                   // dürres Geäst vor der Mooshalle
  roomA: { x: -8, z: 160, r: 8 },             // Vorhof: Truhe mit der Glühlaterne
  mist: { x: -14, z: 167 },                   // Nebelwand zwischen Vorhof und Lichthof
  roomB: { x: -20, z: 174, r: 9.5 },          // Lichthof: drei Moosschalen
  gate2: { x: -27, z: 183 },                  // Geäst vor der Glockenhalle
  roomC: { x: -34, z: 193, r: 11.5 },         // Glockenhalle: Brummbart und die Waldglocke
  chest: { x: -3.0, z: 163.4 },
  bowls: [[-25.5, 169.5], [-13.5, 177.5], [-21, 181.5]],
  bell: { x: -38.5, z: 199 },
  boss: { x: -34, z: 193.5 },
  bounds: { x0: -31, x1: 31 }                 // so weit darf man auf der Matte und im Wald nach links und rechts
};
// Liegt der Punkt im Spielgebiet von Stufe 1? Dort setzt die Welt keine zufälligen Bäume und Felsen hin.
export const inPlay = (x, z) => x > -52 && x < 46 && z > 49 && z < 214;
// Abstand zum Weg (für freie Schneisen)
export function pathDist(x, z) {
  let best = 1e9; const p = PLAN.path;
  for (let i = 0; i < p.length - 1; i++) {
    const vx = p[i + 1][0] - p[i][0], vz = p[i + 1][1] - p[i][1], l2 = vx * vx + vz * vz;
    const t = Math.max(0, Math.min(1, ((x - p[i][0]) * vx + (z - p[i][1]) * vz) / l2));
    best = Math.min(best, Math.hypot(x - p[i][0] - vx * t, z - p[i][1] - vz * t));
  }
  return best;
}
