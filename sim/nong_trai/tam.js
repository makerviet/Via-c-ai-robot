// Nhà tằm: dựng lại theo phong cách gian nuôi tằm của BLUESILK VR (giàn tre có đốt, nong đan nan, lá dâu răng cưa, tường kem khung gỗ).
// Con tằm dựng theo giải phẫu tằm dâu (Bombyx mori): đầu nhỏ nâu, ba đốt ngực phình, chấm mắt giả, vệt lưỡi liềm, sừng đuôi, 3 đôi chân ngực, 4 đôi chân bụng, 1 đôi chân đuôi.
import * as THREE from 'three';
import { NHA_TAM as N } from './ban_do.js';
import { Tui, rng, GIO } from './cay.js';
import { mulberryLeaf } from './mulberry.js';
import { V3, M4, Q, UP, ve, std, mat, hop, cot, lap, ngoi, bien, maiHai, FONT } from './do.js';
const E = (x, y, z, o) => new Q().setFromEuler(new THREE.Euler(x, y, z, o)), D = (p, q = new Q(), s = 1) => new M4().compose(p, q, typeof s === 'number' ? new V3(s, s, s) : s);

// ---------- con tằm ----------
// Dài 0,09 m, trục +x là đầu, +y là lưng, bụng ở y = 0. cong: biên độ uốn hai nửa thân (m). ky = 1 bản gần, 0 bản xa.
export function conTam(cong = [.006, .006], ky = 1) {
  const L = .09, n = ky ? 42 : 14, K = ky ? 10 : 6, P = [], C = [], I = [], c = new THREE.Color(), than = new THREE.Color('#f5f1e6'), xam = new THREE.Color('#cfcabd'), nau = new THREE.Color('#9a6b45'), dam = new THREE.Color('#4a3020'), da = new THREE.Color('#e9dcc2');
  const giua = t => [(t - .5) * L,  .0074 + (t > .8 ? (t - .8) * .03 : 0), cong[0] * Math.sin(t * Math.PI) + cong[1] * Math.sin(t * 2 * Math.PI)];
  const bk = t => { const x = t < .1 ? .55 + .45 * Math.sin(t / .1 * Math.PI / 2) : t < .62 ? 1 : t < .84 ? 1 + .14 * Math.sin((t - .62) / .22 * Math.PI) : t < .93 ? 1 - (t - .84) / .09 * .38 : t < .975 ? .6 : .5; return x * .0084 * (t > .93 ? 1 : 1 - .11 * Math.pow(.5 + .5 * Math.cos(t / .93 * 13 * 2 * Math.PI), 4)); };
  for (let i = 0; i <= n; i++) { const t = i / n, [x, y, z] = giua(t), [x2, , z2] = giua(t + .01), a = Math.atan2(z2 - z, x2 - x), r = i === 0 || i === n ? 0 : bk(t), ran = t > .93 ? 0 : Math.pow(.5 + .5 * Math.cos(t / .93 * 13 * 2 * Math.PI), 4);
    for (let k = 0; k <= K; k++) { const u = k / K * 2 * Math.PI, len = Math.cos(u), ngang = Math.sin(u); P.push(x - Math.sin(a) * ngang * r, y + len * r * (len < 0 ? .8 : 1), z + Math.cos(a) * ngang * r);
      c.copy(than).lerp(xam, ran * .6 + (Math.abs(ngang) < .2 && len > 0 && t < .8 ? .28 : 0)); if (t < .84 && len < -.3) c.lerp(da, .5);
      if (ky) { const s = Math.abs(ngang); if (Math.abs(t - .79) < .017 && len > .35 && s > .35 && s < .85) c.copy(dam); else if ((Math.abs(t - .6) < .014 || Math.abs(t - .39) < .014) && len > .5 && s > .25 && s < .8) c.lerp(nau, .6); else if (len < .25 && len > -.35 && t > .1 && t < .7 && ran < .02 && Math.round(t * 42) % 3 === 1) c.lerp(dam, .45); }
      if (t > .93) c.copy(nau).lerp(dam, t > .965 ? .45 : 0); C.push(c.r, c.g, c.b); } }
  for (let i = 0; i < n; i++) for (let k = 0; k < K; k++) { const a = i * (K + 1) + k, b = a + K + 1; I.push(a, b, a + 1, a + 1, b, b + 1); }
  const nhon = (p, d, r, m) => { const k = P.length / 3; c.copy(m); for (let j = 0; j < 4; j++) { const u = j * Math.PI / 2; P.push(p[0] + Math.cos(u) * r, p[1], p[2] + Math.sin(u) * r); C.push(c.r, c.g, c.b); } P.push(p[0] + d[0], p[1] + d[1], p[2] + d[2]); C.push(c.r * .8, c.g * .8, c.b * .8); for (let j = 0; j < 4; j++) I.push(k + j, k + 4, k + (j + 1) % 4, k + j, k + (j + 1) % 4, k + 4); };
  { const [x, y, z] = giua(.085); nhon([x, y + .0058, z], [-.004, .0058, 0], .0013, nau); } // sừng đuôi
  if (ky) { for (const t of [.74, .8, .86]) for (const s of [-1, 1]) { const [x, y, z] = giua(t); nhon([x, y - .0035, z + s * .0036], [.001, -.0052, s * .0008], .0011, nau); } for (const t of [.03, .27, .35, .43, .51]) for (const s of [-1, 1]) { const [x, y, z] = giua(t); nhon([x, y - .003, z + s * .0045], [0, -.0042, s * .0012], .0022, da); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
// da tằm: hơi bóng; đầu đưa qua lại và gặm lá
export const daTam = () => { const m = std({ vertexColors: true, roughness: .48, side: THREE.DoubleSide }); m.onBeforeCompile = s => { s.uniforms.uT = GIO; s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef USE_INSTANCING
 float ph=instanceMatrix[3].x*37.+instanceMatrix[3].z*53.,hd=smoothstep(.008,.045,position.x),td=smoothstep(.0,.045,-position.x);
 transformed.z+=hd*hd*.008*sin(uT*1.3+ph)+td*.002*sin(uT*.9+ph*1.7); transformed.y+=hd*(.0016*sin(uT*6.+ph)+.0018*sin(uT*1.1+ph*2.));
#endif`); }; return m; };
// kén: hai đầu tròn, eo hơi thắt
export const conKen = () => { const p = []; for (let i = 0; i <= 12; i++) { const t = i / 12 * 2 - 1; p.push(new THREE.Vector2(.0092 * Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(t), 2.6))) * (1 - .1 * Math.exp(-t * t * 14)), t * .0175)); } return new THREE.LatheGeometry(p, 10); };
// nong tre: đáy đan nan, vành quấn lạt
let _nan, _vanh; export const nanDan = (m = 7) => { _nan ||= ve(128, 128, (g, w) => { const s = w / 8; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const a = (i + j) % 2; g.fillStyle = a ? '#c99c5e' : '#dfbd84'; g.fillRect(i * s, j * s, s, s); g.fillStyle = 'rgba(95,60,20,.35)'; a ? g.fillRect(i * s, j * s, s, 2) : g.fillRect(i * s, j * s, 2, s); g.fillStyle = 'rgba(255,240,205,.3)'; a ? g.fillRect(i * s, j * s + s / 2, s, 2) : g.fillRect(i * s + s / 2, j * s, 2, s); } }); const t = _nan.clone(); return lap(t, m, m); };
export const nanVanh = () => _vanh ||= lap(ve(128, 16, (g, w, h) => { for (let i = 0; i < 16; i++) { g.fillStyle = i % 4 === 0 ? '#8a5a2c' : i % 2 ? '#c2945a' : '#dcb87c'; g.fillRect(i * w / 16, 0, w / 16, h); } }), 7, 1);

// ---------- nhà tằm ----------
export function nhaTam(scene, nhe) {
  const G = new THREE.Group(); scene.add(G); const go = '#8b5a3c', sang = '#b9804f', cx = (N.x0 + N.x1) / 2, cy = (N.y0 + N.y1) / 2, r = rng(21), R3 = (a, b) => a + r() * (b - a);
  // nền gạch bát
  const san = new THREE.Mesh(new THREE.PlaneGeometry(N.x1 - N.x0, N.y1 - N.y0).rotateX(-Math.PI / 2), std({ map: lap(ve(256, 256, (g, w) => { const q = rng(5); g.fillStyle = '#9c8a6c'; g.fillRect(0, 0, w, w); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = `hsl(${19 + q() * 7},${40 + q() * 9}%,${60 + q() * 8}%)`; g.fillRect(i * 64 + 2, j * 64 + 2, 60, 60); } }), 8, 6.4), roughness: .9 })); san.position.set(cx, .02, -cy); san.receiveShadow = true; G.add(san);
  // khung gỗ, tường kem chân đá, song gỗ phía trên; tường nam kín vì liền gian Blue Silk
  for (let x = N.x0; x <= N.x1 + .01; x += 2.5) for (const y of [N.y0, N.y1]) hop(G, .16, 2.7, .16, x, y, 1.35, go); for (const y of [6.65, 8.35, 9.65, 11.35]) for (const x of [N.x0, N.x1]) hop(G, .14, 2.7, .14, x, y, 1.35, go);
  const vua = std({ map: lap(ve(128, 128, (g, w) => { g.fillStyle = '#f3e8d0'; g.fillRect(0, 0, w, w); const q = rng(8); for (let i = 0; i < 260; i++) { g.fillStyle = q() < .5 ? 'rgba(255,252,240,.35)' : 'rgba(190,165,120,.13)'; g.fillRect(q() * w, q() * w, 4 + q() * 14, 2 + q() * 5); } }), 3, 1), roughness: .95 }), song = new Tui(new THREE.BoxGeometry(1, 1, 1), std());
  const tuong = (x0, y0, x1, y1, kin) => { const ngang = y0 === y1, l = ngang ? x1 - x0 : y1 - y0, mx = (x0 + x1) / 2, my = (y0 + y1) / 2, t = (h, d, z, c) => hop(G, ngang ? l : d, h, ngang ? d : l, mx, my, z, c); t(.3, .14, .15, '#c9b78f'); t(kin ? 2.3 : .6, .1, kin ? 1.45 : .6, vua); if (kin) return; t(.06, .18, .93, sang); t(.07, .1, 1.95, sang); for (let a = .12; a < l; a += .16) song.add(D(new V3(ngang ? x0 + a : x0, 1.78, -(ngang ? y0 : y0 + a)), new Q(), new V3(.032, 1.66, .032)), sang); };
  tuong(N.x0, N.y0, N.x1, N.y0, true); tuong(N.x0, N.y1, N.x1, N.y1); tuong(N.x1, N.y0, N.x1, N.y1); tuong(N.x0, N.y0, N.x0, 6.65); tuong(N.x0, 8.35, N.x0, 9.65); tuong(N.x0, 11.35, N.x0, N.y1); song.xong(G);
  for (const y of [N.y0, N.y1]) hop(G, N.x1 - N.x0 + .2, .16, .16, cx, y, 2.68, go); for (const x of [N.x0, N.x1]) hop(G, .16, .16, N.y1 - N.y0, x, cy, 2.68, go);
  // túi vật thể
  const ong = new Tui(new THREE.CylinderGeometry(1, 1, 1, 8), std({ roughness: .6 })), vanh = new Tui(new THREE.TorusGeometry(.43, .024, 6, 36).rotateX(Math.PI / 2), std({ map: nanVanh() })), day = new Tui(new THREE.CircleGeometry(.425, 30).rotateX(-Math.PI / 2), std({ map: nanDan(), side: THREE.DoubleSide, roughness: .9 })), la = new Tui(mulberryLeaf({ length: .15 }).rotateX(-Math.PI / 2), std({ vertexColors: true, side: THREE.DoubleSide, roughness: .62 }), false), cuong = new Tui(new THREE.BoxGeometry(1, 1, 1), std(), false), ken = new Tui(conKen(), std({ roughness: .75 }), false), rom = new Tui(new THREE.CylinderGeometry(1, 1, 1, 5), std({ roughness: .9 })), nuoc = new Tui(new THREE.CylinderGeometry(.085, .06, .06, 14), std({ roughness: .5 }));
  const dv = new V3(), ongT = (x0, y0, z0, x1, y1, z1, rr, c, T = ong) => { dv.set(x1 - x0, z1 - z0, y0 - y1); const l = dv.length(); T.add(D(new V3((x0 + x1) / 2, (z0 + z1) / 2, -(y0 + y1) / 2), new Q().setFromUnitVectors(UP, dv.clone().normalize()), new V3(rr, l, rr)), c); };
  const truTre = (x, y, h) => { ongT(x, y, .04, x, y, h, .028, '#a9bd68'); for (let z = .22 + r() * .1; z < h; z += .34) ongT(x, y, z, x, y, z + .022, .034, '#7f9c45'); nuoc.add(D(new V3(x, .05, -y)), '#a8a294'); };
  // tằm: ba dáng, hai mức chi tiết
  const dang = [[.004, .003], [.014, .002], [-.005, .011]], DA = daTam(), gan = new THREE.Group(), xa = new THREE.Group(), tam = dang.map(d => [new Tui(conTam(d, 1), DA), new Tui(conTam(d, 0), DA, false)]); G.add(gan, xa); xa.visible = false;
  const thaTam = (x, y, z, k, th, mau) => { const m = D(new V3(x, z, -y), E(0, th, 0), k), T = tam[Math.floor(r() * 3)]; T[0].add(m, mau); T[1].add(m, mau); };
  const nong = [], XANH = ['#5c9c42', '#6fae4c', '#467f33', '#81bd58'];
  N.ke.forEach((y, k) => { const [a, b] = N.keX;
    for (let i = 0; i <= 5; i++) for (const s of [-1, 1]) truTre(a + i * (b - a) / 5, y + s * .41, k === 2 ? 1.62 : 1.66);
    if (k === 2) { // né kén: khung tre, rơm gấp khúc, kén nằm trong nếp rơm
      for (const z of [.16, 1.58]) for (const s of [-1, 1]) ongT(a, y + s * .41, z, b, y + s * .41, z, .022, '#94aa55');
      for (let p = 0; p < 5; p++) { const x0 = a + p * 1.5 + .1, x1 = x0 + 1.3, Y = z => y - .2 + (z - .2) * .2; for (const x of [x0, x1]) ongT(x, Y(.2), .2, x, Y(1.54), 1.54, .018, '#cfb57c'); for (let j = 0; j < 9; j++) { const z = .28 + j * .148; ongT(x0, Y(z), z, x1, Y(z), z, .009, '#b98f55'); for (let i = 0; i < 13; i++) { const u0 = x0 + i * .1, l = i % 2, rr = () => (r() - .5) * .026; for (let q = 0; q < 3; q++) ongT(u0 + rr(), Y(z) - .045 * l - .012 + rr(), z + .02 + .075 * l + rr(), u0 + .1 + rr(), Y(z) - .045 * (1 - l) - .012 + rr(), z + .02 + .075 * (1 - l) + rr(), .0052, ['#dcc078', '#c9a95c', '#e8d08e'][q], rom); if (r() < .8) ken.add(D(new V3(u0 + .05 + rr(), z + .062, -(Y(z) - .05 - r() * .01)), E(r() * .6, r() * .6, 1.57 + (r() - .5) * .9), 2), r() < .78 ? ['#f2c83e', '#f6d458', '#eabb30'][Math.floor(r() * 3)] : '#fbf4e2'); } }
        for (let i = 0; i < 4; i++) thaTam(R3(x0 + .1, x1 - .1), Y(.2) - .1, .2, 1.5, r() * 6.3, '#f3dc9a'); } // tằm chín ngả vàng
      for (let i = 0; i < 12; i++) ongT(a, y - .38 + i * .066, .185, b, y - .38 + i * .066, .185, .011, i % 2 ? '#cfb57c' : '#b9cc78'); return; }
    N.tang.forEach((z, t) => { for (const s of [-1, 1]) ongT(a - .06, y + s * .41, z - .035, b + .06, y + s * .41, z - .035, .022, '#94aa55'); for (let i = 0; i < 9; i++) ongT(a, y - .32 + i * .08, z - .014, b, y - .32 + i * .08, z - .014, .011, i % 2 ? '#cfb57c' : '#b9cc78');
      for (let i = 0; i < 8; i++) { const x = a + .5 + i * .93, o = { x, y, z, tang: t, no: r() < .45, la: [], ke: k }, tuoi = 2 - t, cao = z + .042, th0 = r() * 6.3; vanh.add(D(new V3(x, z + .024, -y), E(0, th0, 0))); day.add(D(new V3(x, z + .006, -y), E(0, th0, 0)));
        for (let j = 0; j < 30; j++) { const q = Math.sqrt((j + .5) / 30) * .33, u = j * 2.4 + th0; o.la.push(la.add(D(new V3(x + Math.cos(u) * q, z + .013 + (j % 5) * .006, -y + Math.sin(u) * q), E((r() - .5) * .22, r() * 6.3, (r() - .5) * .22, 'YXZ'), R3(.85, 1.3)), XANH[Math.floor(r() * 4)])); }
        for (let j = 0; j < 7; j++) { const q = R3(.05, .34), u = r() * 6.3; cuong.add(D(new V3(x + Math.cos(u) * q, z + .012, -y + Math.sin(u) * q), E(0, r() * 6.3, 0), new V3(.11, .004, .004)), '#8a9a4c'); } // gân lá còn sót
        const so = [22, 15, 11][tuoi], co = [.8, 1.15, 1.55][tuoi]; for (let j = 0; j < so; j++) { const q = Math.sqrt((j + .5) / so) * .35, u = j * 2.4 + th0 * 2 + r() * .5; thaTam(x + Math.cos(u) * q, y + Math.sin(u) * q, cao - (o.no ? 0 : 0), co * R3(.9, 1.1), r() * 6.3, r() < .85 ? '#ffffff' : '#efe7d2'); }
        nong.push(o); } }); });
  for (const t of [ong, vanh, day, la, cuong, ken, rom, nuoc]) t.xong(G); for (const [g, x] of tam) { g.xong(gan); x.xong(xa); }
  const dat_ = (o, no) => { o.no = no; o.la.forEach((i, j) => la.hien(i, no || j % 3 === 0)); }; nong.forEach(o => { o.no0 = o.no; dat_(o, o.no); });
  // đồ nghề: rổ kén, rổ lá, bảng nhiệt ẩm, biển giàn, đèn
  const ro = (x, y, rr, h, mau, n) => { const g = new THREE.Mesh(new THREE.CylinderGeometry(rr, rr * .78, h, 22, 1, true), std({ map: nanDan(3), side: THREE.DoubleSide })); g.position.set(x, h / 2 + .02, -y); g.castShadow = true; G.add(g); const v = new THREE.Mesh(new THREE.TorusGeometry(rr, .018, 6, 24).rotateX(Math.PI / 2), std({ map: nanVanh() })); v.position.set(x, h + .02, -y); G.add(v); const T = mau ? new Tui(conKen(), std({ roughness: .75 }), false) : new Tui(mulberryLeaf({ length: .16 }).rotateX(-Math.PI / 2), std({ vertexColors: true, side: THREE.DoubleSide }), false); for (let i = 0; i < n; i++) { const q = Math.sqrt(r()) * rr * .88, u = r() * 6.3; T.add(D(new V3(x + Math.cos(u) * q, h - .02 + (1 - q / rr) * .08 + r() * .02, -y + Math.sin(u) * q), E(r() * .6, r() * 6, mau ? 1.57 : r() * .4), mau ? 2 : 1.1), mau ? ['#f2c83e', '#fbf4e2', '#f6d458'][i % 3] : XANH[i % 4]); } T.xong(G); };
  ro(13.55, 12.5, .26, .3, 1, 80); ro(13.55, 5.5, .28, .34, 0, 46); ro(4.45, 12.5, .24, .28, 0, 36);
  const bang = (w, h, x, y, z, ry, f, px = 512) => { const t = std({ map: ve(px, Math.round(px * h / w), f), roughness: .6 }), m = new THREE.Mesh(new THREE.BoxGeometry(w, h, .025), [mat(go), mat(go), mat(go), mat(go), t, mat(go)]); m.position.set(x, z, -y); m.rotation.y = ry; m.castShadow = true; G.add(m); return m; };
  const chu = (a, nen = '#fbf6ea', mau = '#3b3226') => (g, w, h) => { g.fillStyle = nen; g.fillRect(0, 0, w, h); g.fillStyle = mau; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${h * .56}px ${FONT}`; g.fillText(a, w / 2, h * .54, w * .9); };
  [['Giàn A', 6], ['Giàn B', 9], ['Né kén', 12]].forEach(([t, y]) => bang(.62, .17, N.keX[0] - .03, y, 1.5, -Math.PI / 2, chu(t)));
  [['Tằm tuổi 5', .42], ['Tằm tuổi 4', .78], ['Tằm tuổi 3', 1.14]].forEach(([t, z]) => { for (const y of [6, 9]) bang(.36, .09, N.keX[0] - .03, y, z + .13, -Math.PI / 2, chu(t, '#dfeec6', '#17351f'), 384); });
  const may = bang(.34, .2, N.keX[0] - .04, 8.58, 1.32, -Math.PI / 2, (g, w, h) => { g.fillStyle = '#1f6b46'; g.fillRect(0, 0, w, h); g.fillStyle = '#0a1210'; g.fillRect(w * .1, h * .14, w * .8, h * .56); g.fillStyle = '#9fe8ff'; g.textAlign = 'center'; g.font = `700 ${h * .24}px ui-monospace,monospace`; g.fillText('NHIỆT · ẨM', w / 2, h * .5); g.fillStyle = '#ff4a3a'; g.beginPath(); g.arc(w * .86, h * .85, h * .05, 0, 7); g.fill(); }); may.castShadow = false;
  const den = std({ color: '#fff3d0', emissive: '#ffcf7a', emissiveIntensity: 1.6 }), chup = std({ map: nanDan(4), side: THREE.DoubleSide });
  const mai = maiHai(G, N.x0, N.x1, N.y0, N.y1, 2.75, 1.9, ngoi([7, 3.4])); for (let x = N.x0; x <= N.x1 + .01; x += 2.5) { hop(mai, .12, .14, N.y1 - N.y0, x, cy, 2.72, sang); hop(mai, .1, 1.7, .1, x, cy, 3.6, sang); for (const s of [-1, 1]) { const m = hop(mai, .1, .12, 4.3, x, cy + s * 2.05, 3.62, sang); m.rotation.x = -s * .385; } }
  for (const y of N.loi) for (const x of [6.5, 9.2, 11.9]) { const c = cot(mai, .008, .5, x, y, 2.48, '#3b3226', 5), l = new THREE.Mesh(new THREE.SphereGeometry(.07, 14, 10), den), k = new THREE.Mesh(new THREE.ConeGeometry(.22, .18, 20, 1, true), chup); c.castShadow = false; l.position.set(x, 2.17, -y); k.position.set(x, 2.3, -y); k.castShadow = true; mai.add(l, k); }
  const b = new THREE.Mesh(new THREE.BoxGeometry(.08, .5, 2.7), [mat('#6d4b31'), bien('NHÀ TẰM', '#17351f', '#f6e9c0', 1024, 190), ...Array(4).fill(mat('#6d4b31'))]); b.position.set(N.x0 - .72, 2.55, -cy); b.castShadow = true; G.add(b);
  const g0 = new V3(cx, 1, -cy), nguong = nhe ? 7 : 11;
  return { nong, mai, dat: dat_, lamLai: () => nong.forEach(o => dat_(o, o.no0)), nhin(cam) { const d = cam.position.distanceTo(g0) < nguong; gan.visible = d; xa.visible = !d; } };
}
