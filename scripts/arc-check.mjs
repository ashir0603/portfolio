// Verifies CornerArc transform math: composes the exact transform strings
// from LaptopIntro.jsx the way CSS does (left-to-right = matrix multiply)
// and checks every segment endpoint against the straight strip tangent points.
const D2R = Math.PI / 180

const mul = (A, B) => {
  const M = Array.from({ length: 4 }, () => [0, 0, 0, 0])
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++)
      M[i][j] = A[i][0] * B[0][j] + A[i][1] * B[1][j] + A[i][2] * B[2][j] + A[i][3] * B[3][j]
  return M
}
const T = (x, y, z) => [[1, 0, 0, x], [0, 1, 0, y], [0, 0, 1, z], [0, 0, 0, 1]]
const Rz = (d) => { const c = Math.cos(d * D2R), s = Math.sin(d * D2R)
  return [[c, -s, 0, 0], [s, c, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]] }
const Rx = (d) => { const c = Math.cos(d * D2R), s = Math.sin(d * D2R)
  return [[1, 0, 0, 0], [0, c, -s, 0], [0, s, c, 0], [0, 0, 0, 1]] }
const apply = (M, p) => [
  M[0][0] * p[0] + M[0][1] * p[1] + M[0][2] * p[2] + M[0][3],
  M[1][0] * p[0] + M[1][1] * p[1] + M[1][2] * p[2] + M[1][3],
  M[2][0] * p[0] + M[2][1] * p[1] + M[2][2] * p[2] + M[2][3],
]

const ARC_N = 8
// [label, r, from, to, offX, offY, z3 (px), anchor lid coords of element box]
// lid arcs: anchor (0,0) or (W,0) folded into off; W cancels for endpoint x
const corners = [
  { label: 'lid TL', r: 22, from: 270, to: 360, off: [22, 22], z3: -6,
    expectStart: [0, 22], expectEnd: [22, 0] },
  { label: 'lid TR', r: 22, from: 0, to: 90, off: [-22, 22], z3: -6,
    anchorX: 700, expectStart: [678, 0], expectEnd: [700, 22] },
  { label: 'base FL', r: 26, from: 180, to: 270, off: [26, -26], z3: -14,
    anchorY: 300, expectStart: [26, 300], expectEnd: [0, 274] },
  { label: 'base FR', r: 26, from: 90, to: 180, off: [-26, -26], z3: -14,
    anchorX: 700, anchorY: 300, expectStart: [700, 274], expectEnd: [674, 300] },
]

let fail = 0
const near = (a, b, eps = 1e-6) => Math.abs(a - b) <= eps

for (const c of corners) {
  const anchor = [c.anchorX ?? 0, c.anchorY ?? 0]
  let prevEnd = null
  for (let i = 0; i < ARC_N; i++) {
    const a0 = c.from + ((c.to - c.from) * i) / ARC_N
    const a1 = c.from + ((c.to - c.from) * (i + 1)) / ARC_N
    const mid = (a0 + a1) / 2
    const L = 2 * c.r * Math.sin(((a1 - a0) * Math.PI) / 360)
    const rMid = c.r * Math.cos(((a1 - a0) * Math.PI) / 360)
    // exact transform string from LaptopIntro.jsx, composed with anchor
    const M = mul(T(anchor[0], anchor[1], 0),
      mul(T(c.off[0], c.off[1], 0),
        mul(Rz(mid), mul(T(-L / 2, -rMid, c.z3), Rx(90)))))
    const s = apply(M, [0, 0, 0])   // element local top-left  -> start point
    const e = apply(M, [L, 0, 0])   // element local top-right -> end point
    const zTop = apply(M, [0, 0, 0])[2]
    const zBot = apply(M, [0, 12, 0])[2]   // height = 12 (lid) / base uses 14 below

    // start must be on the circle at angle a0
    const p0 = [c.off[0] + anchor[0] + c.r * Math.sin(a0 * D2R),
                c.off[1] + anchor[1] - c.r * Math.cos(a0 * D2R)]
    if (!near(s[0], p0[0]) || !near(s[1], p0[1])) {
      console.log(`FAIL ${c.label} seg${i}: start ${s.slice(0, 2)} != circle point ${p0}`); fail++
    }
    // continuity: this segment's end == next segment's start
    if (prevEnd && (!near(s[0], prevEnd[0]) || !near(s[1], prevEnd[1]))) {
      console.log(`FAIL ${c.label} seg${i}: seam gap start ${s.slice(0, 2)} vs prev end ${prevEnd}`); fail++
    }
    prevEnd = e
    if (i === 0 && (!near(s[0], c.expectStart[0]) || !near(s[1], c.expectStart[1]))) {
      console.log(`FAIL ${c.label}: start ${s.slice(0, 2)} != strip tangent ${c.expectStart}`); fail++
    }
    if (i === ARC_N - 1) {
      if (!near(e[0], c.expectEnd[0]) || !near(e[1], c.expectEnd[1])) {
        console.log(`FAIL ${c.label}: end ${e.slice(0, 2)} != strip tangent ${c.expectEnd}`); fail++
      }
    }
    // thickness span check (z3 = -t/2 lid / -t base -> z in [-t/2, t/2] / [-t, 0])
    const t = c.z3 === -6 ? 12 : 14
    const z0 = apply(M, [0, 0, 0])[2]
    const z1 = apply(M, [0, t, 0])[2]
    const want = c.z3 === -6 ? [-6, 6] : [-14, 0]
    if (!near(z0, want[0]) || !near(z1, want[1])) {
      console.log(`FAIL ${c.label} seg${i}: z span [${z0}, ${z1}] != [${want}]`); fail++
    }
    void zTop; void zBot
  }
  // max sagitta: chord midpoint vs circle
  const midA = (c.from + c.to) / 2
  const halfChord = c.r * Math.sin(((c.to - c.from) / ARC_N) / 2 * D2R)
  const chordMidR = Math.sqrt(c.r * c.r - halfChord * halfChord)
  const sag = c.r - chordMidR
  console.log(`${c.label}: ok, max facet sagitta = ${sag.toFixed(3)}px`)
}
console.log(fail === 0 ? 'ALL CHECKS PASSED' : `${fail} FAILURES`)
process.exit(fail === 0 ? 0 : 1)
