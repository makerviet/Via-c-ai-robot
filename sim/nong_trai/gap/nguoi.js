// Nhân vật học sinh trong làng và bảng lựa chọn phong cách. Mỗi bạn chỉ tốn một lệnh vẽ: tay chân vung ngay trong shader.
import * as THREE from 'three';
const M = (...a) => a.map(([t, c]) => ({ t, c }));
export const MUC = [
  { k: 'toc', ten: 'Kiểu tóc', ds: M(['Ngắn'], ['Mái bằng'], ['Dài xoã'], ['Tóc bob'], ['Đuôi ngựa'], ['Hai bím'], ['Hai búi'], ['Xoăn bông'], ['Dựng ngược']) },
  { k: 'mtoc', ten: 'Màu tóc', mau: 1, ds: M(['Đen', '#25211d'], ['Nâu', '#5a3a24'], ['Hạt dẻ', '#8a5230'], ['Đỏ cam', '#b5532a'], ['Vàng rơm', '#d9b25a'], ['Xám bạc', '#b4b6bc'], ['Xanh dương', '#3f74b8'], ['Tím', '#8a5cc0']) },
  { k: 'da', ten: 'Màu da', mau: 1, ds: M(['Sáng', '#f6d5b5'], ['Ngà', '#eec19a'], ['Bánh mật', '#d9a273'], ['Nâu', '#a9714a'], ['Nâu đậm', '#74492f']) },
  { k: 'ao', ten: 'Áo', ds: M(['Áo phông'], ['Sơ mi có cổ'], ['Áo dài tay'], ['Áo bà ba'], ['Tạp dề xưởng']) },
  { k: 'mao', ten: 'Màu áo', mau: 1, ds: M(['Trắng', '#f7f5ef'], ['Xanh cốm', '#9ccb4f'], ['Vàng', '#f6c728'], ['Cam', '#f08a24'], ['Đỏ', '#d8433b'], ['Hồng', '#f2a0b8'], ['Tím', '#a98ad6'], ['Xanh dương', '#3f86d8'], ['Xanh than', '#2b3c5e'], ['Nâu gụ', '#6d4532']) },
  { k: 'quan', ten: 'Quần, váy', ds: M(['Quần soóc'], ['Quần dài'], ['Váy']) },
  { k: 'mquan', ten: 'Màu quần, váy', mau: 1, ds: M(['Xanh đen', '#22304d'], ['Bò', '#4f78b0'], ['Kaki', '#b99c68'], ['Đen', '#2a2a2c'], ['Xanh lá', '#3f7d4b'], ['Đỏ', '#b8443a'], ['Hồng', '#ee9ab4']) },
  { k: 'giay', ten: 'Giày dép', ds: M(['Thể thao trắng', '#f4f2ec'], ['Thể thao đỏ', '#d8433b'], ['Giày vải xanh', '#3f74c8'], ['Giày đen', '#26262a'], ['Dép quai', '#8a5a3a'], ['Ủng vàng', '#f2c23a'], ['Ủng xanh', '#3d7a48']) },
  { k: 'mu', ten: 'Mũ', ds: M(['Không đội'], ['Nón lá'], ['Mũ lưỡi trai'], ['Mũ tai bèo'], ['Mũ rơm'], ['Mũ bảo hộ'], ['Băng đô'], ['Mũ len'], ['Tai thỏ']) },
  { k: 'kinh', ten: 'Kính', ds: M(['Không đeo'], ['Kính tròn'], ['Kính râm'], ['Kính bảo hộ']) },
  { k: 'khan', ten: 'Khăn quàng đỏ', ds: M(['Có'], ['Không']) },
  { k: 'lung', ten: 'Đeo lưng', ds: M(['Không'], ['Ba lô'], ['Gùi tre'], ['Cánh bướm tằm']) },
];
export const MAC_DINH = '010100010000'.slice(0, MUC.length);
// mã phong cách: mỗi mục một chữ số, ví dụ "510100010000". Giá trị lạ về mặc định.
export const sua = m => MUC.map((q, i) => { const v = parseInt(String(m ?? '')[i], 10); return v >= 0 && v < q.ds.length ? v : +MAC_DINH[i]; }).join('');
export const ngauNhien = (r = Math.random) => MUC.map(q => Math.min(q.ds.length - 1, Math.floor(r() * q.ds.length))).join('');
export const doc = m => Object.fromEntries(sua(m).split('').map((v, i) => [MUC[i].k, +v]));

const S = (r, a = 16, b = 12, ...k) => new THREE.SphereGeometry(r, a, b, ...k), C = (a, b, h, n = 16) => new THREE.CylinderGeometry(a, b, h, n), H = (w, h, d) => new THREE.BoxGeometry(w, h, d), N = (r, l) => new THREE.CapsuleGeometry(r, l, 5, 12), T = (r, t, b = 24, g = Math.PI * 2) => new THREE.TorusGeometry(r, t, 6, b, g);
const mx = new THREE.Matrix4(), e0 = new THREE.Euler(), q0 = new THREE.Quaternion(), c0 = new THREE.Color();
// khớp: 0 thân, 1 tay trái, 2 tay phải, 3 chân trái, 4 chân phải. Mặt nhìn về +z, cao khoảng 1,4 m.
const VAI = .86, HONG = .5, DAU = 1.14, R = .2;
export function hinhNguoi(ma) {
  const o = doc(ma), L = k => MUC.find(q => q.k === k).ds[o[k]].c, toc = L('mtoc'), da = L('da'), ao = L('mao'), quan = L('mquan'), ds = [];
  const t = (g, c, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1], k = 0) => ds.push({ g, c, k, m: new THREE.Matrix4().compose(new THREE.Vector3(...p), q0.clone().setFromEuler(e0.set(...r)), new THREE.Vector3(...s)) }), hai = f => { f(-1); f(1); };
  // đầu và mặt
  t(S(R, 24, 18), da, [0, DAU, 0], [0, 0, 0], [1, .96, .95]); hai(s => { t(S(.032, 10, 8), da, [s * R * .98, DAU - .02, 0]); t(S(.024, 10, 8), '#2a221e', [s * .07, DAU - .005, R * .885], [0, 0, 0], [1, 1.25, .6]); t(S(.007, 6, 5), '#ffffff', [s * .07 + .008, DAU + .008, R * .96]); t(S(.03, 10, 6), '#f2998a', [s * .118, DAU - .055, R * .76], [0, s * .6, 0], [1, .6, .35]); }); t(T(.035, .006, 12, Math.PI), '#9c4a3c', [0, DAU - .06, R * .9], [-.15, 0, Math.PI]); t(C(.055, .06, .1), da, [0, DAU - R - .005, 0]);
  // tóc
  const che = o.mu && o.mu !== 6 && o.mu !== 8, chom = (k, mo) => t(S(R * k, 24, 12, 0, Math.PI * 2, 0, Math.PI * mo), toc, [0, DAU + .012, -.012], [-.42, 0, 0]); chom(1.08, .54);
  if (!che && (o.toc === 0 || o.toc === 8)) t(S(.07, 10, 8), toc, [.05, DAU + .135, R * .72], [0, 0, -.3], [1.7, .6, .7]);
  if (o.toc === 1 || o.toc === 3 || o.toc === 6) t(S(R * 1.05, 20, 8, Math.PI * .1, Math.PI * .8, .55, .62), toc, [0, DAU + .005, .012]);
  if (o.toc === 2) { t(N(.13, .2), toc, [0, DAU - .2, -R * .7], [.06, 0, 0], [1.3, 1, .55]); hai(s => t(N(.04, .2), toc, [s * R * .96, DAU - .12, .03])); }
  if (o.toc === 3) { t(S(R * 1.14, 20, 12, Math.PI * .86, Math.PI * 1.28, .9, 1.25), toc, [0, DAU - .01, 0]); }
  if (o.toc === 4) { t(S(.05, 10, 8), '#d8433b', [0, DAU + .08, -R * 1.02]); t(N(.055, .22), toc, [0, DAU - .08, -R * 1.25], [.25, 0, 0]); }
  if (o.toc === 5) hai(s => { for (let i = 0; i < 4; i++) t(S(.05 - i * .005, 10, 8), toc, [s * (R + .01), DAU - .1 - i * .075, .05 + i * .012]); t(S(.026, 8, 6), '#d8433b', [s * (R + .01), DAU - .385, .09]); });
  if (o.toc === 6 && !che) hai(s => t(S(.085, 14, 10), toc, [s * .13, DAU + .2, -.02]));
  if (o.toc === 7) for (let i = 0; i < 18; i++) { const a = i * 2.4, h = 1 - i / 17 * 1.15, r = Math.sqrt(Math.max(0, 1 - h * h)), z = Math.cos(a) * r; if (z > .3 && h < .55) continue; if (che && h > .3) continue; t(S(.082, 10, 8), toc, [Math.sin(a) * r * R * 1.03, DAU + .02 + h * R, z * R * 1.03 - .01]); }
  if (o.toc === 8 && !che) for (const [x, z, a, b] of [[0, .07, .5, 0], [-.09, .01, .1, .45], [.09, .01, .1, -.45], [0, -.09, -.5, 0], [0, 0, 0, 0]]) t(new THREE.ConeGeometry(.06, .17, 8), toc, [x, DAU + .225, z], [a, 0, b]);
  // mũ
  const mu = o.mu; if (mu === 1) { t(new THREE.ConeGeometry(.37, .24, 28), '#ecd9a0', [0, DAU + .225, 0]); t(T(.365, .008, 32), '#c9a862', [0, DAU + .108, 0], [Math.PI / 2, 0, 0]); for (let i = 1; i < 4; i++) t(T(.37 * i / 4, .004, 28), '#cfb273', [0, DAU + .345 - .24 * i / 4 + .003, 0], [Math.PI / 2, 0, 0]); hai(s => t(C(.006, .006, .27, 6), '#d8433b', [s * .155, DAU - .03, .04], [0, 0, s * .32])); }
  if (mu === 2) { t(S(R * 1.13, 22, 10, 0, Math.PI * 2, 0, Math.PI * .47), '#3f74c8', [0, DAU + .03, 0]); t(C(.14, .14, .018, 22), '#2f5aa0', [0, DAU + .055, R * .95], [.12, 0, 0], [1, 1, 1.05]); t(S(.016, 8, 6), '#f6c728', [0, DAU + .255, 0]); }
  if (mu === 3) { t(C(.165, .205, .15, 24), '#6f8a4a', [0, DAU + .15, 0]); t(C(.205, .32, .075, 26), '#62793f', [0, DAU + .065, 0]); }
  if (mu === 4) { t(C(.35, .35, .018, 30), '#eacb74', [0, DAU + .1, 0]); t(C(.15, .195, .15, 24), '#eacb74', [0, DAU + .175, 0]); t(C(.196, .201, .04, 24), '#d8433b', [0, DAU + .13, 0]); }
  if (mu === 5) { t(S(R * 1.16, 22, 10, 0, Math.PI * 2, 0, Math.PI * .5), '#f6c728', [0, DAU + .04, 0], [0, 0, 0], [1, .95, 1.06]); t(C(.25, .255, .018, 26), '#f6c728', [0, DAU + .045, .02]); for (const x of [-.06, 0, .06]) t(T(R * 1.13, .014, 18, Math.PI), '#e0ae14', [x, DAU + .04, 0], [0, Math.PI / 2, 0], [1.05, .97, 1]); }
  if (mu === 6) { t(T(R * 1.07, .02, 28), '#f2789a', [0, DAU + .1, -.005], [Math.PI / 2 - .3, 0, 0]); hai(s => t(S(.045, 10, 8), '#f2789a', [.12 + s * .042, DAU + .17, .1], [0, 0, s * .4], [1.1, .7, .5])); }
  if (mu === 7) { t(S(R * 1.13, 22, 12, 0, Math.PI * 2, 0, Math.PI * .5), '#d8433b', [0, DAU + .05, 0]); t(T(R * 1.1, .035, 26), '#f7efe2', [0, DAU + .06, 0], [Math.PI / 2, 0, 0]); t(S(.06, 12, 8), '#f7efe2', [0, DAU + .3, 0]); }
  if (mu === 8) { t(T(R * 1.07, .016, 24, Math.PI), '#ffffff', [0, DAU + .01, 0]); hai(s => { t(N(.042, .2), '#ffffff', [s * .085, DAU + .34, 0], [0, 0, -s * .16], [1, 1, .55]); t(N(.022, .15), '#f4a3b8', [s * .085, DAU + .34, .018], [0, 0, -s * .16], [1, 1, .4]); }); }
  // kính
  if (o.kinh === 1) { hai(s => t(T(.047, .007, 20), '#3a2c22', [s * .07, DAU - .005, R * .95])); t(H(.05, .008, .008), '#3a2c22', [0, DAU, R * .98]); }
  if (o.kinh === 2) { hai(s => t(S(.052, 14, 8), '#17181c', [s * .07, DAU - .005, R * .92], [0, s * .25, 0], [1, .8, .3])); t(H(.06, .01, .01), '#17181c', [0, DAU + .015, R * .99]); }
  if (o.kinh === 3) { t(S(R * 1.02, 20, 6, Math.PI * .17, Math.PI * .66, 1.27, .5), '#a9e0ee', [0, DAU - .005, .012]); t(T(R * 1.03, .014, 28), '#f08a24', [0, DAU + .06, .004], [Math.PI / 2, 0, 0]); }
  // thân áo
  const bb = o.ao === 3, dai = o.ao === 2 || bb; t(N(.125, .17), ao, [0, .715, 0], [0, 0, 0], [1.14, 1, .84]); t(C(.145, .168, .1, 20), ao, [0, .585, 0], [0, 0, 0], [1, 1, .84]);
  if (o.ao === 1) { hai(s => t(H(.085, .018, .06), '#ffffff', [s * .05, .905, .085], [.55, s * .2, -s * .5])); for (let i = 0; i < 3; i++) t(S(.009, 6, 5), '#ffffff', [0, .81 - i * .075, .113]); }
  if (bb) { t(H(.008, .3, .01), '#3a2418', [0, .72, .108]); for (let i = 0; i < 4; i++) t(S(.011, 8, 6), '#f6e2b0', [0, .84 - i * .075, .114]); hai(s => t(H(.075, .06, .012), ao, [s * .085, .61, .125], [-.05, s * .3, 0])); }
  if (o.ao === 4) { t(S(.17, 20, 14, Math.PI * .17, Math.PI * .66, .55, 1.75), '#3f7d4b', [0, .68, -.008], [0, 0, 0], [1, 1.25, .88]); t(H(.13, .075, .012), '#2f6239', [0, .62, .148], [-.06, 0, 0]); hai(s => t(C(.008, .008, .14, 6), '#2f6239', [s * .065, .89, .075], [-.5, 0, -s * .12])); t(C(.007, .007, .09, 6), '#f6c728', [.03, .67, .152]); }
  if (o.khan === 0) { t(T(.083, .022, 20), '#d8302a', [0, .9, .005], [Math.PI / 2 + .2, 0, 0], [1.1, 1.05, 1]); t(S(.024, 8, 6), '#d8302a', [0, .875, .105]); hai(s => t(new THREE.ConeGeometry(.032, .13, 4), '#d8302a', [s * .03, .81, .125], [Math.PI - .1, 0, s * .28], [1, 1, .35])); }
  // đeo lưng
  if (o.lung === 1) { t(N(.1, .12), '#f08a24', [0, .74, -.165], [0, 0, 0], [1.15, 1, .75]); t(N(.06, .05), '#d9701a', [0, .68, -.235], [0, 0, Math.PI / 2], [1, 1, .6]); hai(s => t(T(.1, .014, 12, Math.PI), '#d9701a', [s * .09, .8, -.02], [0, Math.PI / 2, 0], [1.25, 1.1, 1])); }
  if (o.lung === 2) { t(C(.14, .1, .3, 18), '#c99a55', [0, .74, -.215]); for (let i = 0; i < 4; i++) t(T(.108 + i * .0105, .007, 20), '#9a6f34', [0, .62 + i * .085, -.215], [Math.PI / 2, 0, 0]); for (let i = 0; i < 6; i++) t(S(.05, 8, 6), i % 2 ? '#5c9c42' : '#7fbf57', [Math.cos(i) * .07, .9, -.215 + Math.sin(i) * .07], [i, i, 0], [1, .5, 1]); hai(s => t(T(.1, .012, 12, Math.PI), '#9a6f34', [s * .09, .8, -.03], [0, Math.PI / 2, 0], [1.3, 1.1, 1])); }
  if (o.lung === 3) hai(s => { t(S(.17, 16, 10), '#f6ecd2', [s * .2, .86, -.16], [0, s * .35, s * .5], [1.1, .78, .07]); t(S(.12, 14, 8), '#ecd9a8', [s * .17, .65, -.16], [0, s * .35, -s * .4], [1, .85, .07]); t(S(.035, 10, 6), '#b98a4a', [s * .23, .88, -.148], [0, s * .35, 0], [1, 1, .3]); });
  // tay (gập từ vai)
  hai(s => { const k = s < 0 ? 1 : 2, x = s * .185; t(N(.047, dai ? .2 : .06), ao, [x, VAI - (dai ? .13 : .06), 0], [0, 0, s * .1], [1, 1, 1], k); if (!dai) t(N(.036, .16), da, [x + s * .014, VAI - .2, 0], [0, 0, s * .1], [1, 1, 1], k); t(S(.045, 12, 8), da, [x + s * .03, VAI - .33, 0], [0, 0, 0], [1, 1, 1], k); });
  // chân (gập từ hông), váy thuộc thân
  if (o.quan === 2) t(C(.135, .235, .22, 24), quan, [0, .46, 0], [0, 0, 0], [1, 1, .88]); else t(C(.15, .145, .1, 18), quan, [0, .51, 0], [0, 0, 0], [1, 1, .86]);
  const ung = o.giay > 4, gi = L('giay'); hai(s => { const k = s < 0 ? 3 : 4, x = s * .075; if (o.quan === 1) t(C(.07, .06, .38, 14), quan, [x, .29, 0], [0, 0, 0], [1, 1, 1], k); else { if (!o.quan) t(C(.074, .08, .18, 14), quan, [x, .41, 0], [0, 0, 0], [1, 1, 1], k); t(N(.042, .28), da, [x, .25, 0], [0, 0, 0], [1, 1, 1], k); }
    if (ung) { t(C(.066, .06, .2, 14), gi, [x, .14, 0], [0, 0, 0], [1, 1, 1], k); t(T(.066, .009, 16), '#ffffff', [x, .235, 0], [Math.PI / 2, 0, 0], [1, 1, 1], k); } if (o.giay === 4) { t(S(.05, 12, 8), da, [x, .055, .025], [0, 0, 0], [.95, .7, 1.5], k); t(H(.1, .022, .19), gi, [x, .018, .025], [0, 0, 0], [1, 1, 1], k); t(T(.05, .012, 12, Math.PI), gi, [x, .045, .055], [0, 0, 0], [1, .9, 1], k); } else { t(S(.062, 14, 10), gi, [x, .055, .03], [0, 0, 0], [.95, .8, 1.55], k); t(H(.108, .02, .19), o.giay === 0 ? '#3f86d8' : '#f7f5ef', [x, .012, .03], [0, 0, 0], [1, 1, 1], k); } });
  // gộp thành một khối
  let nv = 0, ni = 0; for (const d of ds) { nv += d.g.attributes.position.count; ni += d.g.index.count; } const P = new Float32Array(nv * 3), Nn = new Float32Array(nv * 3), K = new Float32Array(nv * 3), B = new Float32Array(nv), I = new Uint16Array(ni), v = new THREE.Vector3(), nm = new THREE.Matrix3(); let a = 0, b = 0;
  for (const d of ds) { const p = d.g.attributes.position, n = d.g.attributes.normal; c0.set(d.c); nm.getNormalMatrix(d.m); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(d.m).toArray(P, (a + i) * 3); v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize().toArray(Nn, (a + i) * 3); c0.toArray(K, (a + i) * 3); B[a + i] = d.k; } for (let i = 0; i < d.g.index.count; i++) I[b + i] = d.g.index.array[i] + a; a += p.count; b += d.g.index.count; d.g.dispose(); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(Nn, 3)); g.setAttribute('color', new THREE.BufferAttribute(K, 3)); g.setAttribute('khop', new THREE.BufferAttribute(B, 1)); g.setIndex(new THREE.BufferAttribute(I, 1)); g.computeBoundingSphere(); return g;
}
const XOAY = `float gk = khop < .5 ? 0. : khop < 1.5 ? -dang.x*.8 : khop < 2.5 ? dang.x*.8 : khop < 3.5 ? dang.x : -dang.x; float ck = cos(gk), sk = sin(gk); mat3 mk = mat3(1.,0.,0., 0.,ck,sk, 0.,-sk,ck); float hk = khop < 2.5 ? ${VAI} : ${HONG}; if (khop > 1.5 && khop < 2.5 && dang.y > 0.) { float w = dang.y*(2.6 + .3*sin(dang.z)); float cw = cos(w), sw = sin(w); mk = mat3(cw,sw,0., -sw,cw,0., 0.,0.,1.)*mk; }`;
const bongG = new THREE.CircleGeometry(.3, 20).rotateX(-Math.PI / 2), bongM = new THREE.MeshBasicMaterial({ color: '#17301a', transparent: true, opacity: .28, depthWrite: false });
export class Nguoi extends THREE.Group {
  constructor(ma) { super(); this.dang = { value: new THREE.Vector3() }; const m = this.vl = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8 }); m.onBeforeCompile = s => { s.uniforms.dang = this.dang; s.vertexShader = 'attribute float khop; uniform vec3 dang;\n' + s.vertexShader.replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>\n${XOAY}\nobjectNormal = mk*objectNormal;`).replace('#include <begin_vertex>', `#include <begin_vertex>\nif (khop > .5) { float xk = khop > 1.5 && khop < 2.5 ? .185 : 0.; transformed = mk*(transformed - vec3(xk,hk,0.)) + vec3(xk,hk,0.); }`); }; m.customProgramCacheKey = () => 'nguoi-lang'; this.than = new THREE.Mesh(undefined, m); this.than.receiveShadow = true; const b = new THREE.Mesh(bongG, bongM); b.position.y = .045; b.renderOrder = 1; this.bong = b; this.add(this.than, b); this.pha = 0; this.bien = 0; this.vay = 0; this.cao = 0; this.vn = 0; this.dung = true; this.mac(ma); }
  mac(ma) { ma = sua(ma); if (ma === this.ma) return; this.ma = ma; this.than.geometry?.dispose(); this.than.geometry = hinhNguoi(ma); }
  // v: tốc độ (m/s); vay: đang vẫy tay; nhay: tốc độ bật lên khi muốn nhảy, chỉ bật được khi chân đang chạm (dung); san: độ cao chỗ đặt chân. cao, vn: độ cao và tốc độ lên
  nhip(dt, v, vay, nhay = 0, san = 0) { if (nhay && this.dung) { this.vn = nhay; this.dung = false; } if (this.cao > san) this.dung = false; if (!this.dung) { this.cao += this.vn * dt; this.vn -= 12 * dt; } if (this.cao <= san && (this.dung || this.vn <= 0)) { this.cao = san; this.vn = 0; this.dung = true; } this.bien += (Math.min(1, v / 2) - this.bien) * Math.min(1, dt * 9); this.vay += ((vay ? 1 : 0) - this.vay) * Math.min(1, dt * 9); this.pha += dt * (4 + v * 2.3); this.dang.value.set(!this.dung ? .6 : Math.sin(this.pha) * .75 * this.bien, this.vay < .01 ? 0 : this.vay, this.pha * 1.6); this.than.position.y = .03 + Math.abs(Math.cos(this.pha)) * .03 * this.bien + this.cao; this.bong.position.y = .045 + san; this.bong.scale.setScalar(1 - Math.min(.7, (this.cao - san) * .35)); }
  dat(x, y, th) { this.position.set(x, 0, -y); this.rotation.y = th + Math.PI / 2; }
  bo() { this.removeFromParent(); this.than.geometry.dispose(); this.vl.dispose(); }
}
