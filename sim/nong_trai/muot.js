// Cho làng chạy mượt: gom đồ đứng yên thành ít lệnh vẽ, và mức hình tự chọn theo máy.
import * as THREE from 'three';
const M4 = THREE.Matrix4, V3 = THREE.Vector3;

// Gom các khối đứng yên có cùng vật liệu thành một lưới. Khối gốc vẫn ở trong cảnh nhưng không vẽ.
// Khối nào về sau bị dời, ẩn, đổi vật liệu thì tự tách ra và vẽ riêng như cũ, nên các phần khác không cần biết tới việc gom.
const O_ = 24, TRON = m => m.isMeshStandardMaterial && !m.transparent && !m.vertexColors && !['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'alphaMap', 'aoMap', 'bumpMap', 'envMap', 'lightMap'].some(k => m[k]);
const thay = new WeakMap(), dacBiet = m => m.onBeforeCompile !== THREE.Material.prototype.onBeforeCompile || m.clippingPlanes?.length || m.visible === false || m.transparent;
const khoa = m => `${m.roughness}|${m.metalness}|${m.side}|${m.flatShading}|${m.emissive.getHex()}|${m.emissiveIntensity}|${m.alphaTest}`, anh = m => m.color.getHex() + khoa(m) + m.opacity + !!m.map + m.transparent;
export class Gom {
  constructor(S) {
    S.updateMatrixWorld(true); this.S = S; this.ds = []; this.vl = new Map(); const nhom = new Map(), c = new V3();
    S.traverseVisible(m => {
      if (!m.isMesh || m.isInstancedMesh || m.isSkinnedMesh || m.layers.mask !== 1 || m.userData.rieng) return; const g = m.geometry, p = g.attributes.position, M = [].concat(m.material);
      if (!p || !g.attributes.normal || p.isInterleavedBufferAttribute || g.drawRange.count !== Infinity || Object.keys(g.morphAttributes).length || p.count > 20000 || m.matrixWorld.determinant() <= 0 || M.some(x => !x || dacBiet(x) || !x.isMeshStandardMaterial && !x.isMeshBasicMaterial) || m.renderOrder || m.customDepthMaterial) return;
      g.boundingSphere ?? g.computeBoundingSphere(); c.copy(g.boundingSphere.center).applyMatrix4(m.matrixWorld); const o = `${Math.floor(c.x / O_)},${Math.floor(c.z / O_)}`, r = g.boundingSphere.radius * m.matrixWorld.getMaxScaleOnAxis(), cha = []; for (let q = m; q && q !== S; q = q.parent) cha.push(q);
      const e = { m, g, v: p.version, mat: m.material, w: m.matrixWorld.clone(), cha, manh: [] }, n = g.index?.count ?? p.count; this.ds.push(e);
      for (const k of Array.isArray(m.material) && g.groups.length ? g.groups : [{ start: 0, count: n, materialIndex: 0 }]) { const x = M[k.materialIndex]; if (!x) continue; const tron = TRON(x), key = [tron ? khoa(x) : x.uuid, o, m.castShadow && r > .05, m.receiveShadow].join('/'); if (!nhom.has(key)) nhom.set(key, { x, tron, bong: m.castShadow && r > .05, nhan: m.receiveShadow, ds: [] }); nhom.get(key).ds.push({ e, a: k.start, n: Math.min(k.count, n - k.start), x }); if (tron) { if (!this.vl.has(x)) this.vl.set(x, { a: anh(x), ds: new Set() }); this.vl.get(x).ds.add(e); } }
    });
    const v = new V3(), N3 = new THREE.Matrix3(), chung = {};
    for (const { x, tron, bong, nhan, ds } of nhom.values()) {
      const P = [], N = [], U = [], C = [], I = [], uv = !tron && !!ds[0].e.g.attributes.uv; let dem = 0;
      for (const { e, a, n, x } of ds) { const g = e.g, p = g.attributes.position, q = g.attributes.normal, u = g.attributes.uv, ix = g.index, map = new Map(), dau = dem; N3.getNormalMatrix(e.w);
        for (let i = a; i < a + n; i++) { const k = ix ? ix.getX(i) : i; let j = map.get(k); if (j === undefined) { map.set(k, j = dem++); v.fromBufferAttribute(p, k).applyMatrix4(e.w); P.push(v.x, v.y, v.z); v.fromBufferAttribute(q, k).applyMatrix3(N3).normalize(); N.push(v.x, v.y, v.z); if (uv) U.push(u ? u.getX(k) : 0, u ? u.getY(k) : 0); if (tron) C.push(x.color.r, x.color.g, x.color.b); else if (x.vertexColors) { const cc = g.attributes.color; C.push(cc ? cc.getX(k) : 1, cc ? cc.getY(k) : 1, cc ? cc.getZ(k) : 1); } } I.push(j); }
        e.manh.push({ dau, n: dem - dau, get l() { return lu; } }); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); if (uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); if (C.length) g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I);
      let vl = x; if (tron) { const k = khoa(x); vl = chung[k] ||= Object.assign(x.clone(), { vertexColors: true, color: new THREE.Color(1, 1, 1) }); } const lu = new THREE.Mesh(g, vl); lu.castShadow = bong; lu.receiveShadow = nhan; lu.matrixAutoUpdate = false; lu.userData.gom = true; lu.raycast = () => { }; S.add(lu);
    }
    for (const e of this.ds) e.m.layers.mask = 0; this.soNhom = nhom.size; this.soGoc = this.ds.length;
  }
  tach(e) { e.m.layers.mask = 1; e.bo = true; for (const k of e.manh) { const p = k.l.geometry.attributes.position; p.array.fill(0, k.dau * 3, (k.dau + k.n) * 3); p.addUpdateRange(k.dau * 3, k.n * 3); p.needsUpdate = true; } }
  // gọi trước mỗi lần vẽ, sau khi đã tính vị trí các khối
  soat() {
    let co = false; for (const [x, q] of this.vl) if (anhDoi(x, q)) { for (const e of q.ds) if (!e.bo) { this.tach(e); co = true; } this.vl.delete(x); }
    for (const e of this.ds) { const m = e.m, a = m.matrixWorld.elements, b = e.w.elements; let doi = m.material !== e.mat || m.geometry !== e.g || e.g.attributes.position.version !== e.v || e.g.drawRange.count !== Infinity; for (let i = 0; i < 16 && !doi; i++) if (Math.abs(a[i] - b[i]) > 1e-5) doi = true; if (!doi) for (const q of e.cha) if (!q.visible) { doi = true; break; } if (!doi && e.cha.at(-1).parent !== this.S) doi = true; if (doi) { this.tach(e); co = true; } }
    if (co) this.ds = this.ds.filter(e => !e.bo); return co;
  }
}
const anhDoi = (x, q) => { const c = x.color.getHex(), k = x.emissive.getHex(); if (q.c === c && q.k === k && q.i === x.emissiveIntensity && q.v === x.version) return false; const d = anh(x) !== q.a; Object.assign(q, { c, k, i: x.emissiveIntensity, v: x.version }); return d; };

// Mức hình: 2 Đẹp, 1 Vừa, 0 Nhẹ. net: điểm ảnh tối đa trên một điểm màn hình; diem: tổng điểm ảnh tối đa; bong: cứ mấy khung vẽ lại bóng một lần (0: bóng đứng yên); la: phần lá giữ lại.
export const MUC = [{ ten: 'Nhẹ', net: 1, diem: 1.05e6, bong: 0, co: 2048, la: .55 }, { ten: 'Vừa', net: 1.3, diem: 2e6, bong: 6, co: 2048, la: .8 }, { ten: 'Đẹp', net: 2, diem: 3.6e6, bong: 3, co: 4096, la: 1 }];
// Tự chọn: đo nhịp khung hình, chậm thì hạ một mức; máy chạy đều lâu thì thử nâng lại một lần.
export class TuChon {
  constructor(doi, dau, tuDong) { Object.assign(this, { doi, muc: dau, tu: tuDong, mau: [], cho: performance.now() + 3000, deu: 0, daNang: false, thu: 1, hinh: 0 }); }
  dat(m) { this.muc = m; this.mau = []; this.deu = 0; this.cho = performance.now() + 2000; this.doi(m, this.thu); }
  nhip(ms) {
    if (ms > 700 || performance.now() < this.cho) return; this.mau.push(ms); if (this.mau.length < 80 && this.mau.reduce((a, b) => a + b, 0) < 4000) return;
    const s = [...this.mau].sort((a, b) => a - b), giua = s[s.length >> 1], tb = this.mau.reduce((a, b) => a + b) / s.length, t = this.mau.length * tb; this.mau = []; this.hinh = Math.round(1000 / tb); if (!this.tu) return;
    if (Math.max(giua, tb) > 26) { this.deu = 0; if (this.muc > 0) this.dat(this.muc - 1); else if (this.thu > .6) { this.thu = Math.max(.6, this.thu - .2); this.dat(0); } }
    else if (tb < 17.8 && this.muc < 2 && !this.daNang) { this.deu += t; if (this.deu > 30000) { this.daNang = true; this.thu = 1; this.dat(this.muc + 1); } } else this.deu = 0;
  }
}

// Món nhỏ ở xa (con tằm, ốc vít của robot…) chỉ còn vài điểm ảnh thì khỏi vẽ.
export class AnXa {
  constructor(S, robot, bo = []) {
    const s = new V3(), m4 = new M4(), vuon = new Set(bo); this.ds = []; this.rb = []; const cua = m => { for (let q = m; q; q = q.parent) if (vuon.has(q)) return true; return false; };
    for (const d of robot) for (const q of [...d.thu, { im: d.vau }]) { const g = q.im.geometry; g.boundingSphere ?? g.computeBoundingSphere(); const r = g.boundingSphere.radius * .001; q.im.userData.nho = r < .05; if (r < .07) this.rb.push({ im: q.im, r }); vuon.add(q.im); }
    S.traverse(m => { if (!m.isInstancedMesh || !m.frustumCulled || m.count < 20 || cua(m)) return; const g = m.geometry; g.boundingSphere ?? g.computeBoundingSphere(); let k = 0; for (let i = 0; i < m.count; i += Math.ceil(m.count / 20)) { m.getMatrixAt(i, m4); k = Math.max(k, m4.getMaxScaleOnAxis()); } m.updateWorldMatrix(true, false); const r = g.boundingSphere.radius * k; if (!r || r > .09) return; m.boundingSphere ?? m.computeBoundingSphere(); this.ds.push({ im: m, r, c: m.boundingSphere.center.clone().applyMatrix4(m.matrixWorld), R: m.boundingSphere.radius }); });
  }
  nhin(cam, G) { const p = cam.position; for (const e of this.ds) e.im.layers.mask = p.distanceTo(e.c) - e.R > e.r * 380 ? 0 : 1; let d = 1e9; for (const r of G) d = Math.min(d, Math.hypot(r.x - p.x, r.y + p.z, p.y)); for (const e of this.rb) e.im.layers.mask = d > e.r * 380 + 2 ? 0 : 1; }
}
