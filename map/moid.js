// NASA and ESA Data Projects · map/moid.js · © 2026 Malcolm Syme · mcsyme11@gmail.com
//
// How close each asteroid's orbit comes to Earth's orbit (the MOID, minimum orbit intersection distance), worked out
// in a background thread when the solar system map opens, for its "Closest to Earth's orbit" filter. The data files
// carry each orbit's elements but not this distance.
//
// Method: Earth's orbit is the ellipse r(L) = a(1 − e²) / (1 + e·cos(L − ϖ)) in the plane of the ecliptic (J2000:
// a = 1.00000261 au, e = 0.01671123, ϖ = 102.93768193°, NASA/JPL's approximate elements). A point of the asteroid's
// orbit at true anomaly ν lies at r = a(1 − e²) / (1 + e·cos ν), turned by ω, i and Ω; its distance from Earth's orbit
// is taken across to the point of Earth's orbit at the same longitude L: √((ρ − r(L))² + z²), with ρ the distance from
// the Sun in the ecliptic plane and z the height above it. Earth's orbit is so nearly round that this differs from the
// true shortest distance by less than 0.02 %. The asteroid's orbit is sampled at 360 points; around each local minimum of
// the samples (usually two, near the nodes) the distance is then narrowed down by a golden-section search. Compared
// with NASA/JPL's published values on Dec 4, 2026: within about a tenth (Bennu 0.0029 au here, 0.0032 au at NASA/JPL,
// which works with Earth's exact orbit at each date), so the map gives these as "about".
const RAD = Math.PI / 180;
const EA = 1.00000261, EE = 0.01671123, EP = EA * (1 - EE * EE), EW = 102.93768193 * RAD, CW = Math.cos(EW), SW = Math.sin(EW);
const G = (Math.sqrt(5) - 1) / 2, N = 360, STEP = 2 * Math.PI / N;
export function moid(a, e, i, om, w) {
  const I = i * RAD, O = om * RAD, W = w * RAD, p = a * (1 - e * e);
  const cO = Math.cos(O), sO = Math.sin(O), cI = Math.cos(I), sI = Math.sin(I), cW = Math.cos(W), sW = Math.sin(W);
  // the orbit's plane: P towards perihelion, Q 90° on in the direction of motion (ecliptic coordinates)
  const Px = cO * cW - sO * sW * cI, Py = sO * cW + cO * sW * cI, Pz = sW * sI;
  const Qx = -cO * sW - sO * cW * cI, Qy = -sO * sW + cO * cW * cI, Qz = cW * sI;
  const d = (nu) => {
    const c = Math.cos(nu), s = Math.sin(nu), r = p / (1 + e * c);
    const x = r * (c * Px + s * Qx), y = r * (c * Py + s * Qy), z = r * (c * Pz + s * Qz), rho = Math.hypot(x, y);
    const rE = EP / (1 + EE * (x * CW + y * SW) / rho);          // cos(L − ϖ) = (x·cos ϖ + y·sin ϖ) / ρ
    return Math.hypot(rho - rE, z);
  };
  const f = new Float64Array(N);
  for (let k = 0; k < N; k++) f[k] = d(k * STEP);
  let best = Infinity;
  // every local minimum of the samples (usually two, one near each node) is narrowed down
  for (let k = 0; k < N; k++) {
    const v = f[k];
    if (v > f[(k + N - 1) % N] || v > f[(k + 1) % N]) continue;
    let lo = (k - 1) * STEP, hi = (k + 1) * STEP;
    let x1 = hi - G * (hi - lo), x2 = lo + G * (hi - lo), f1 = d(x1), f2 = d(x2);
    for (let j = 0; j < 36; j++) {
      if (f1 < f2) { hi = x2; x2 = x1; f2 = f1; x1 = hi - G * (hi - lo); f1 = d(x1); }
      else { lo = x1; x1 = x2; f1 = f2; x2 = lo + G * (hi - lo); f2 = d(x2); }
    }
    best = Math.min(best, v, f1, f2);
  }
  return best;
}
// In a worker: { rows: [[a, e, i, om, w], …] } in, a Float32Array of MOIDs (au) out.
if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) {
  self.onmessage = (ev) => {
    const { a, e, i, om, w } = ev.data, n = a.length, out = new Float32Array(n);
    for (let k = 0; k < n; k++) out[k] = moid(a[k], e[k], i[k], om[k], w[k]);
    self.postMessage(out, [out.buffer]);
  };
}
