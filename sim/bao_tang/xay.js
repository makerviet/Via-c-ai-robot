// Bộ dựng khối: họa tiết điểm ảnh 16x16, hộp ghép theo lưới 1 m, biển chữ.
import * as THREE from 'three';
let hat = 7; export const rnd = () => (hat = (hat * 16807) % 2147483647) / 2147483647;
const N = 16;
function ve(f, n = N) { const c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { g.fillStyle = f(x, y); g.fillRect(x, y, 1, 1); } const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t; }
const C = new THREE.Color(), nhieu = (m, d = .06) => { C.set(m); const k = 1 + (rnd() - .5) * 2 * d; return `rgb(${[C.r, C.g, C.b].map(v => Math.round(255 * Math.min(1, Math.pow(Math.min(1, v), 1 / 2.2) * k))).join()})`; };
const gach = (a, b) => (x, y) => y % 4 === 3 || (x + (y >> 2) % 2 * 4) % 8 === 7 ? nhieu(b, .04) : nhieu(a, .09);
// gạch bông: hoa bốn cánh, đối xứng
const bong = (x, y) => { const a = Math.abs(x - 15.5), b = Math.abs(y - 15.5), d = a + b, m = Math.min(a, b), M = Math.max(a, b); if (x === 0 || y === 0) return nhieu('#8d8f86', .03); if (d > 24) return nhieu('#c9553b', .04); if (d > 21) return nhieu('#f3eee0', .03); if (M < 3) return nhieu('#e8b93c', .04); if (m < 3 && M < 11) return nhieu('#2b7a78', .04); if (Math.abs(a - b) < 2.5 && M < 9) return nhieu('#e7a79a', .04); return nhieu('#efe9da', .025); };
export const HOA = {
  gach: gach('#b9543a', '#d9a48a'), vang: (x, y) => nhieu(y === 15 || x === 15 ? '#e3ab35' : '#f4c350', .03), da: (x, y) => nhieu(y % 8 === 7 || (x + (y >> 3) * 8) % 16 === 15 ? '#8b9292' : '#b4bab6', .05),
  go: (x, y) => nhieu(y % 4 === 3 ? '#7c5228' : '#b07a3f', .08), goSam: (x, y) => nhieu(y % 8 === 7 ? '#3a2415' : '#5d3c22', .09), tre: (x, y) => nhieu(y === 7 ? '#54762a' : x % 4 === 3 ? '#6d9136' : '#93b84c', .05),
  ngoi: (x, y) => nhieu(y % 5 === 4 ? '#7d2c1d' : (x + (Math.floor(y / 5) % 2) * 2) % 4 === 3 ? '#9c3a26' : '#c8553a', .06), co: () => nhieu('#7fb04a', .1), dat: () => nhieu('#a9824f', .1), lua: (x, y) => nhieu(x % 3 === 0 ? '#c5c14a' : '#98b945', .1),
  la: () => nhieu(rnd() < .2 ? '#35692f' : '#4f8f3e', .12), trang: () => nhieu('#f6f6f2', .012), toi: (x, y) => nhieu(x === 15 || y === 15 ? '#1a2430' : '#26323f', .05), loi: (x, y) => nhieu((x === 0 || y === 0) ? '#a98f63' : '#d8bd8b', .05), nuoc: () => nhieu('#5aa9c8', .05), do: () => nhieu('#d23f31', .04), xanh: () => nhieu('#2b7a78', .05), kim: () => nhieu('#c9a24a', .05), sat: () => nhieu('#8f9aa3', .04)
};
const kho = {}; export const hoa = t => kho[t] ??= ve(HOA[t]); kho.san = null;
const den1 = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); den1.needsUpdate = true;
const vls = {}; // toi=true: gần như không nhận ánh sáng nền, để phòng tối thật sự tối
export function vl(t, toi = false) { const k = t + toi; if (!vls[k]) { if (t === 'san') kho.san ??= ve(bong, 32); vls[k] = new THREE.MeshLambertMaterial({ map: t === 'san' ? kho.san : hoa(t), vertexColors: true, ...(toi ? { aoMap: den1, aoMapIntensity: t === 'trang' ? .96 : .86 } : {}) }); } return vls[k]; }
const MAT = [[0, 1, .8], [0, -1, .8], [1, 1, 1], [1, -1, .62], [2, 1, .92], [2, -1, .92]];
/** Ghép nhiều hộp cùng vật liệu thành một lưới. */
export class Xay {
  constructor() { this.nhom = new Map(); this.va = []; }
  hop(t, x0, y0, z0, x1, y1, z1, { toi = false, va = true, ti = 1 } = {}) {
    const k = t + '|' + toi; let g = this.nhom.get(k); if (!g) this.nhom.set(k, g = { t, toi, p: [], n: [], u: [], c: [], i: [] });
    const a = [x0, y0, z0], b = [x1, y1, z1];
    for (const [ax, s, l] of MAT) { const d = s > 0 ? b[ax] : a[ax], u = ax === 0 ? 2 : 0, v = ax === 1 ? 2 : 1, o = g.p.length / 3; for (const [i, j] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { const q = [0, 0, 0]; q[ax] = d; q[u] = i ? b[u] : a[u]; q[v] = j ? b[v] : a[v]; g.p.push(...q); const n = [0, 0, 0]; n[ax] = s; g.n.push(...n); g.u.push(q[u] * ti, q[v] * ti); g.c.push(l, l, l); }
      const thuan = (ax === 0 ? s < 0 : ax === 1 ? s < 0 : s > 0); g.i.push(...(thuan ? [o, o + 1, o + 2, o, o + 2, o + 3] : [o, o + 2, o + 1, o, o + 3, o + 2])); }
    if (va) this.va.push([x0, y0, z0, x1, y1, z1]);
  }
  /** Tấm dày 1 chia ô 1 m, bỏ các ô mà lo() trả về true. */
  tam(t, a0, a1, b0, b1, hop, lo, o = {}) { for (let b = b0; b < b1; b++) { let s = null; for (let a = a0; a <= a1; a++) { const co = a < a1 && !lo(a + .5, b + .5); if (co && s === null) s = a; if (!co && s !== null) { this.hop(t, ...hop(s, a, b), o); s = null; } } } }
  xong(S) { for (const g of this.nhom.values()) { const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(g.p, 3)); G.setAttribute('normal', new THREE.Float32BufferAttribute(g.n, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(g.u, 2)); G.setAttribute('color', new THREE.Float32BufferAttribute(g.c, 3)); G.setIndex(g.i); const m = new THREE.Mesh(G, vl(g.t, g.toi)); m.castShadow = m.receiveShadow = true; S.add(m); } this.nhom.clear(); }
}
/** Một hộp rời, tâm ở gốc, dùng cho vật chuyển động. */
export function cuc(t, w, h, d, toi = false) { const x = new Xay(), G = new THREE.Group(); x.hop(t, -w / 2, -h / 2, -d / 2, w / 2, h / 2, d / 2, { va: false, ti: 1 / Math.max(.25, Math.min(w, h, d)) }); x.xong(G); const m = G.children[0]; G.remove(m); return m; }
export const mau = (c, w, h, d, o = {}) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color: c, ...o })); m.castShadow = true; m.receiveShadow = true; return m; };
/** Biển gỗ có chữ. */
export function bien(w, h, dong, { nen = '#17494b', chu = '#fff', vien = '#e9b13a', anh = null } = {}) {
  const k = 160, c = document.createElement('canvas'); c.width = w * k; c.height = h * k; const g = c.getContext('2d'); g.fillStyle = vien; g.fillRect(0, 0, c.width, c.height); g.fillStyle = nen; g.fillRect(12, 12, c.width - 24, c.height - 24);
  let x0 = c.width / 2; if (anh) { const H = c.height - 56, W = H * anh.width / anh.height; g.fillStyle = '#fff'; g.fillRect(12, 12, W + 44, c.height - 24); g.drawImage(anh, 34, 28, W, H); x0 = (W + 56 + c.width) / 2; }
  const rong = (c.width - x0) * 2 - 50; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = chu; const tong = dong.reduce((s, d) => s + d[1], 0); let y = (c.height - tong * k * 1.25) / 2;
  for (const [t, s, m] of dong) { let z = s * k; do g.font = `800 ${z}px "Be Vietnam Pro", sans-serif`; while (g.measureText(t).width > rong && (z *= .95)); g.fillStyle = m ?? chu; y += s * k * .625; g.fillText(t, x0, y); y += s * k * .625; }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, .12), [0, 1, 2, 3, 4, 5].map(i => i === 4 ? new THREE.MeshBasicMaterial({ map: t }) : new THREE.MeshLambertMaterial({ color: '#8a5a2b' }))); return m;
}
