// Đội robot VIA C: bản phổ biến (cột nhôm, hai tay thay được) và bản Full v0.4 (thân gập ba khớp giữa). Lưới và vị trí khớp lấy từ bản vẽ STEP, vẽ chung bằng InstancedMesh.
import * as THREE from 'three';
const M4 = THREE.Matrix4, V3 = THREE.Vector3, RAD = Math.PI / 180;
const CH = ['shoulder_pan', 'shoulder_lift', 'elbow_flex', 'wrist_flex', 'wrist_roll', 'gripper'];
const CHA = { xoay_cot: 'base', nang: 'xoay_cot', xoay_dau: 'xoay_cot', cui_dau: 'xoay_dau' };
for (const s of ['tay_trai', 'tay_phai']) CH.forEach((c, i) => CHA[`${s}.${c}`] = i ? `${s}.${CH[i - 1]}` : 'nang');
// bản Full: thay cột nâng bằng thân gập hông, gối, eo; xích, giỏ và hai tay giống nhau
const CHA_F = { xoay_cot: 'base', khop_hong: 'xoay_cot', khop_goi: 'khop_hong', khop_eo: 'khop_goi', xoay_dau: 'khop_eo', cui_dau: 'xoay_dau' };
for (const s of ['tay_trai', 'tay_phai']) CH.forEach((c, i) => CHA_F[`${s}.${c}`] = i ? `${s}.${CH[i - 1]}` : 'khop_eo');
const BANH = { lan_keo: 70, lan_dan_a: 58, lan_dan_b: 58, lan_do_a: 40, lan_do_b: 40, lan_do_c: 40 };
for (const s of ['xich_trai', 'xich_phai']) for (const w in BANH) CHA[`${s}.${w}`] = CHA_F[`${s}.${w}`] = 'base';
export const KHOP = ['xoay_cot', 'nang', 'xoay_dau', 'cui_dau', ...['tay_trai', 'tay_phai'].flatMap(s => CH.map(c => `${s}.${c}`))];
export const NGHI = { xoay_cot: 0, nang: 330, xoay_dau: 0, cui_dau: 12, ...Object.fromEntries(['tay_trai', 'tay_phai'].flatMap(s => [0, -30, 75, -60, 0, 15].map((v, i) => [`${s}.${CH[i]}`, v]))) };
export const NGHI_F = { ...NGHI, nang: 650, cui_dau: 15, ...Object.fromEntries(['tay_trai', 'tay_phai'].flatMap(s => [0, -18, 33, -28, 0, 20].map((v, i) => [`${s}.${CH[i]}`, v]))) };
// bản Full không có trục nâng: cùng một số “nang” (mm) được đổi thành góc ba khớp thân sao cho vai lên đúng độ cao như bản phổ biến
export function gapThan(nang) { const n = Math.min(690, Math.max(310, nang)), yw = n < 480 ? 70 : 70 + 90 * (n - 480) / 210, dy = yw - 150, dz = 346.7 + n - 461, D = Math.hypot(dy, dz), h = Math.acos(D / 760) / RAD, p = Math.atan2(-dy, dz) / RAD; return { khop_hong: p - h, khop_goi: 2 * h, khop_eo: -(p + h) }; }
const CAD = new M4().set(0, -.001, 0, 0, 0, 0, .001, 0, -.001, 0, 0, 0, 0, 0, 0, 1); // mm, mặt trước -y -> mét, mặt trước +x

export function docLuoi(meta, buf) {
  const G = {};
  return meta.groups.map(e => {
    const g = new THREE.BufferGeometry(), p = new Int16Array(buf, e.off, e.nv * 4), n = new Int8Array(buf, e.off + e.nv * 8, e.nv * 4), P = new Float32Array(e.nv * 3), N = new Float32Array(e.nv * 3);
    for (let i = 0; i < e.nv; i++) for (let k = 0; k < 3; k++) { P[i * 3 + k] = p[i * 4 + k] * meta.scale; N[i * 3 + k] = n[i * 4 + k] / 127; }
    g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(buf, e.off + e.nv * 12, e.ni), 1));
    const metal = ['#b9bec4', '#d9dcdf', '#aeb6ba', '#c9ccd0'].includes(e.color), m = G[e.color] ||= new THREE.MeshStandardMaterial({ color: e.color, roughness: metal ? .42 : e.color === '#22282a' ? .1 : .5, metalness: metal ? .6 : 0, side: THREE.DoubleSide });
    if (e.color === '#e6e34a') m.emissive.set('#6b6a10'); if (e.color === '#e23a2e') m.emissive.set('#a01208');
    return { g, m, link: e.link };
  });
}
function vongXich(off) { // chu vi xích: ba cung nối ba tiếp tuyến, giống bản CAD
  const ZI = 66, RI = 48, YI = 205, ZS = 215, RS = 60, C = [[-YI, ZI, RI + off], [YI, ZI, RI + off], [0, ZS, RS + off]];
  const N = [0, 1, 2].map(i => { const a = C[i], b = C[(i + 1) % 3], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); return Math.atan2(dy, dx) - Math.PI / 2 + Math.asin((a[2] - b[2]) / L); }), P = [];
  for (let i = 0; i < 3; i++) { const c = C[i], c2 = C[(i + 1) % 3]; let n0 = N[(i + 2) % 3]; const n1 = N[i]; while (n1 < n0) n0 -= 2 * Math.PI; for (let j = 0; j < 12; j++) { const n = n0 + (n1 - n0) * j / 12; P.push([c[0] + c[2] * Math.cos(n), c[1] + c[2] * Math.sin(n), n]); } const p = [c[0] + c[2] * Math.cos(n1), c[1] + c[2] * Math.sin(n1)], q = [c2[0] + c2[2] * Math.cos(n1), c2[1] + c2[2] * Math.sin(n1)]; for (let j = 0; j < 8; j++) P.push([p[0] + (q[0] - p[0]) * j / 8, p[1] + (q[1] - p[1]) * j / 8, n1]); }
  return P;
}
export class Doi {
  constructor(scene, meta, buf, so, full = false) {
    this.so = so; this.full = full; this.cha = full ? CHA_F : CHA; this.J = Object.fromEntries(meta.joints.map(j => [j.name, { ...j, p: new V3(...j.p), a: new V3(...j.a) }])); this.kep0 = { tay_trai: new M4().fromArray(meta.kep.tay_trai), tay_phai: new M4().fromArray(meta.kep.tay_phai) };
    this.thu = []; const an = this.cha; this.order = []; const add = n => { if (this.order.includes(n)) return; if (an[n] !== 'base') add(an[n]); this.order.push(n); }; Object.keys(an).forEach(add);
    const inst = (g, m, n, link) => { const im = new THREE.InstancedMesh(g, m, n); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; scene.add(im); this.thu.push({ im, link }); return im; };
    for (const e of docLuoi(meta, buf)) inst(e.g, e.m, so, e.link);
    // mắt, dải xích, vấu xích
    const mat = new THREE.SphereGeometry(9, 12, 8); mat.scale(1, .5, 1); const m2 = mat.clone(); mat.translate(-36, 76, 1179); m2.translate(36, 76, 1179); const den = new THREE.MeshStandardMaterial({ color: '#2a1a0e', roughness: .2 }); if (!full) { inst(mat, den, so, 'cui_dau'); inst(m2, den, so, 'cui_dau'); }
    const o = vongXich(10), t = vongXich(0), sh = new THREE.Shape(o.map(p => new THREE.Vector2(p[0], p[1]))); sh.holes.push(new THREE.Path(t.map(p => new THREE.Vector2(p[0], p[1])))); const g = new THREE.ExtrudeGeometry(sh, { depth: 68, bevelEnabled: false, curveSegments: 1 }); g.applyMatrix4(new M4().makeBasis(new V3(0, 1, 0), new V3(0, 0, 1), new V3(1, 0, 0))); const g2 = g.clone(); g.translate(188, 0, 0); g2.translate(-256, 0, 0); const cs = new THREE.MeshStandardMaterial({ color: '#33332f', roughness: .92 }); inst(g, cs, so, 'base'); inst(g2, cs, so, 'base');
    this.o = o; let s = 0; this.oS = o.map((p, i) => { const q = o[(i + 1) % o.length], v = s; s += Math.hypot(q[0] - p[0], q[1] - p[1]); return v; }); this.oL = s; this.NV = 36;
    this.vau = new THREE.InstancedMesh(new THREE.BoxGeometry(68, 13, 13), cs, so * 2 * this.NV); this.vau.castShadow = true; this.vau.frustumCulled = false; scene.add(this.vau); this.links = Array.from({ length: so }, () => ({}));
  }
  dat(i, x, y, th, pose, qL, qR, z = 0) { // qL, qR: quãng xích trái, phải đã chạy (mm)
    const L = this.links[i]; L.root = new M4().makeRotationY(th).setPosition(x, z, -y).multiply(CAD); L.base = new M4(); if (this.full) pose = { ...pose, ...gapThan(pose.nang) };
    for (const n of this.order) { const j = this.J[n]; let t; if (j.slide) t = new M4().makeTranslation(0, 0, (pose[n] ?? j.v0) - j.v0); else { const [s, w] = n.split('.'), v = w in BANH ? (s === 'xich_trai' ? qL : qR) / BANH[w] / RAD : pose[n] ?? j.v0; t = new M4().makeTranslation(j.p.x, j.p.y, j.p.z).multiply(new M4().makeRotationAxis(j.a, (v - j.v0) * RAD)).multiply(new M4().makeTranslation(-j.p.x, -j.p.y, -j.p.z)); } L[n] = new M4().multiplyMatrices(L[this.cha[n]], t); }
    const m = new M4(); for (const { im, link } of this.thu) { im.setMatrixAt(i, m.multiplyMatrices(L.root, L[link])); im.instanceMatrix.needsUpdate = true; }
    const o = this.o, k2 = new M4(); [[222, qL], [-222, qR]].forEach(([X, q], sd) => { for (let k = 0; k < this.NV; k++) { let u = (k * this.oL / this.NV + q) % this.oL; if (u < 0) u += this.oL; let a = 0, b = o.length - 1; while (a < b) { const c = (a + b + 1) >> 1; if (this.oS[c] <= u) a = c; else b = c - 1; } const p = o[a], r = o[(a + 1) % o.length], l = Math.hypot(r[0] - p[0], r[1] - p[1]) || 1, f = (u - this.oS[a]) / l, n = p[2]; k2.makeBasis(new V3(1, 0, 0), new V3(0, Math.cos(n), Math.sin(n)), new V3(0, -Math.sin(n), Math.cos(n))).setPosition(X, p[0] + (r[0] - p[0]) * f + 2 * Math.cos(n), p[1] + (r[1] - p[1]) * f + 2 * Math.sin(n)); this.vau.setMatrixAt((i * 2 + sd) * this.NV + k, m.multiplyMatrices(L.root, k2)); } }); this.vau.instanceMatrix.needsUpdate = true;
  }
  ban(i, tay, out = new V3()) { const L = this.links[i]; return out.set(-6, 0, -98).applyMatrix4(this.kep0[tay]).applyMatrix4(L[tay + '.wrist_roll']).applyMatrix4(L.root); } // điểm giữa hai ngón
  mat(i) { const L = this.links[i], m = new M4().multiplyMatrices(L.root, L.cui_dau); return { p: (this.full ? new V3(0, 100, 1344) : new V3(0, 70, 1178)).applyMatrix4(m), huong: new V3(0, -1, -.12).transformDirection(m) }; }
  gio(i, out = new V3()) { return out.set(0, -110, 330).applyMatrix4(this.links[i].root); }
}
