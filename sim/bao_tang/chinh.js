// Vòng lặp chính: người chơi, máy quay, bảng điều khiển, sổ khám phá. Mỗi thí nghiệm là một tệp riêng có cùng giao diện.
import * as THREE from 'three';
import { mau, cuc } from './xay.js';
import { dungNha } from './nha.js';
import { am } from './am.js';
import { conLac } from './con_lac.js';
import { bongMau } from './bong_mau.js';
import { tiaSet } from './tia_set.js';
import { muaBi } from './mua_bi.js';
import { duongBi } from './duong_bi.js';
import { dongDat } from './dong_dat.js';
const $ = i => document.getElementById(i), cham_ = matchMedia('(pointer:coarse)').matches, nhe = cham_ || navigator.hardwareConcurrency <= 4, it = matchMedia('(prefers-reduced-motion:reduce)').matches, hen = (p, ms) => Promise.race([p, new Promise(r => setTimeout(r, ms))]);
await hen(document.fonts?.load('800 40px "Be Vietnam Pro"', 'BẢO TÀNG ƯỞ').catch(() => 0), 3000);
const logo = new Image(); logo.src = 'lang-maker.png'; await hen(logo.decode().catch(() => 0), 4000);

// ---------- cảnh ----------
const R = new THREE.WebGLRenderer({ canvas: $('c'), antialias: true, powerPreference: 'high-performance' }); R.setPixelRatio(Math.min(devicePixelRatio, nhe ? 1.25 : 2)); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
const S = new THREE.Scene(); S.fog = new THREE.Fog('#cfe9f5', 60, 170); S.add(new THREE.HemisphereLight('#fff8ea', '#c9b28c', 2.55)); const sun = new THREE.DirectionalLight('#fff1cf', 2.2); sun.position.set(-16, 42, 26); sun.target.position.set(0, 0, 4); sun.castShadow = true; sun.shadow.mapSize.setScalar(nhe ? 2048 : 4096); Object.assign(sun.shadow.camera, { left: -36, right: 36, top: 34, bottom: -34, near: 5, far: 110 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; sun.shadow.autoUpdate = false; S.add(sun, sun.target);
const cam = new THREE.PerspectiveCamera(68, 1, .08, 400); cam.rotation.order = 'YXZ'; const nha = dungNha(S, logo.naturalWidth ? logo : null);

// ---------- người chơi: bạn nhỏ đội nón lá ----------
const P = new THREE.Vector3(0, 0, 31), N = { p: P, yaw: 0, pitch: .06, gio: 0, vy: 0, dat: true }, BK = .28, CAO = 1.62, MAT = 1.42;
const ng = new THREE.Group(), da = '#e8b48a', than = mau('#c8452f', .46, .56, .26), dau = mau(da, .36, .34, .34), toc = mau('#241a14', .39, .16, .37); than.position.y = .8; dau.position.y = 1.26; toc.position.y = 1.4; const non = new THREE.Mesh(new THREE.ConeGeometry(.43, .27, 4), new THREE.MeshLambertMaterial({ color: '#ecd9a3' })); non.rotation.y = Math.PI / 4; non.position.y = 1.57; non.castShadow = true; const mat = [-.09, .09].map(x => { const m = mau('#241a14', .05, .07, .02); m.position.set(x, 1.27, -.175); return m; });
const chi = (c, w, h, x, y) => { const g = new THREE.Group(), m = mau(c, w, h, w); m.position.y = -h / 2; g.add(m); g.position.set(x, y, 0); ng.add(g); return g; }, tay = [chi(da, .13, .52, -.3, 1.05), chi(da, .13, .52, .3, 1.05)], chan = [chi('#2c4a6e', .19, .53, -.12, .53), chi('#2c4a6e', .19, .53, .12, .53)]; ng.add(than, dau, toc, non, ...mat); S.add(ng);
// nhìn bằng mắt mình: thân không vẽ ra nhưng vẫn đổ bóng
const chatNg = new Set(); ng.traverse(o => { if (o.isMesh) chatNg.add(o.material); }); let thay3 = false; const che = b => chatNg.forEach(m => { m.colorWrite = m.depthWrite = b; });

// ---------- robot dẫn đường ----------
const rb = new THREE.Group(); { const t = (m, x, y, z) => { m.position.set(x, y, z); rb.add(m); return m; }; for (const x of [-.3, .3]) t(mau('#2c3436', .16, .22, .8), x, .11, 0); t(cuc('la', .5, .3, .6), 0, .33, 0); t(mau('#d9dfe0', .1, .6, .1), 0, .75, 0); t(mau('#9cc94a', .46, .3, .3), 0, 1.15, 0); t(mau('#14282a', .36, .18, .02), 0, 1.15, .155); for (const x of [-.08, .08]) t(new THREE.Mesh(new THREE.BoxGeometry(.06, .08, .02), new THREE.MeshBasicMaterial({ color: '#bff3c8' })), x, 1.15, .168); for (const x of [-.3, .3]) t(mau('#f2b93b', .09, .42, .09), x, .72, .1); t(mau('#9cc94a', .1, .12, .1), 0, 1.36, 0); } rb.position.set(2.2, 0, 20); S.add(rb);

// ---------- thí nghiệm ----------
const KHO = 'baotang-so'; let daThay = {}; try { daThay = JSON.parse(localStorage.getItem(KHO)) || {}; } catch { }
let noiCu = '', canVe = false, tinT = 0, gan = null; const tin = t => { $('tin').textContent = t; $('tin').hidden = false; tinT = 6; };
const T = { S, va: nha.va, am, nguoi: N, nhe, it, khung: 0, noi(t) { if (t !== noiCu) { noiCu = t; $('btt').textContent = t; } }, ve() { canVe = true; }, thay(id, k) { const m = id + '/' + k; if (daThay[m]) return; daThay[m] = 1; try { localStorage.setItem(KHO, JSON.stringify(daThay)); } catch { } const o = TN.find(o => o.id === id); tin('Em vừa thấy: ' + o.thay.find(x => x[0] === k)[1]); am.thay(); $('nso').animate?.([{ transform: 'scale(1)' }, { transform: 'scale(1.12)' }, { transform: 'scale(1)' }], { duration: 500 }); },
  den(d) { P.set(d[0], 0, d[1]); N.yaw = d[2]; N.pitch = d[3]; N.vy = 0; } };
const TN = [conLac, bongMau, tiaSet, muaBi, duongBi, dongDat].map(f => f(T));
// màn hình dọc hẹp: đứng lùi thêm để thấy trọn bảng
const toi = o => { T.den(o.dung); if (innerHeight > innerWidth && o.lui) { P.x += Math.sin(N.yaw) * o.lui; P.z += Math.cos(N.yaw) * o.lui; } };
const coChan = () => document.documentElement.style.setProperty('--bh', ($('bang').hidden ? 0 : $('bang').offsetHeight) + 'px'); new ResizeObserver(coChan).observe($('bang'));
let phim = []; function veBang() { canVe = false; $('bang').hidden = !gan; coChan(); if (!gan) return; $('bten').textContent = gan.ten; $('bhoi').textContent = gan.hoi; const f = document.activeElement?.dataset?.i; phim = []; const nut = n => { const b = document.createElement('button'); b.textContent = n.t; b.dataset.i = phim.length; if (n.ten) b.ariaLabel = n.ten; if (n.chinh) b.className = 'chinh'; if (n.on !== undefined) b.setAttribute('aria-pressed', n.on); b.disabled = !!n.tat; const lam = () => { if (n.tat) return; am.mo(); n.f(); veBang(); }; b.onclick = lam; phim.push({ lam, n }); return b; }; $('bnut').replaceChildren(...gan.nut().map(n => { const d = document.createElement('div'); if (n.ds) { const s = document.createElement('small'); s.textContent = n.nhom; d.append(s, E('span', {}, ...n.ds.map(nut))); } else d.append(nut(n)); return d; })); if (f) $('bnut').querySelector(`[data-i="${f}"]`)?.focus(); }
const doiGan = o => { if (gan === o) return; if (gan) { gan.gan = false; gan.re?.(null); N.gio = 0; } gan = o; if (o) o.gan = true; noiCu = ''; $('btt').textContent = ''; veBang(); };
$('bro').onclick = () => { toi(gan); $('c').focus({ preventScroll: true }); };

// ---------- sổ ----------
const E = (t, o = {}, ...c) => { const e = Object.assign(document.createElement(t), o); e.append(...c); return e; }, dam = (a, b) => E('p', {}, E('b', { textContent: a + ' ' }), b);
function moSo() { if (document.pointerLockElement) document.exitPointerLock(); $('sds').replaceChildren(...TN.map(o => { const co = o.thay.filter(t => daThay[o.id + '/' + t[0]]).length; return E('section', {}, E('div', { className: 'dau' }, E('h3', { textContent: o.ten }), E('button', { textContent: 'Đi tới', onclick() { $('so').close(); toi(o); } })), E('ul', {}, ...o.thay.map(([k, a, b]) => { const c = daThay[o.id + '/' + k]; return E('li', { className: c ? 'co' : '', textContent: c ? a : 'Thử xem: ' + b }); })), ...(co ? [dam('Người ta gọi là gì?', o.goi), dam('Làm bằng đồ thật:', o.that)] : []), E('p', { className: 'gy' }, 'Gợi ý từ: ', E('a', { href: o.nguon[1], target: '_blank', rel: 'noopener', textContent: o.nguon[0] }))); })); $('so').showModal(); }
$('nso').onclick = moSo; $('sdong').onclick = () => $('so').close(); $('so').onclick = e => { if (e.target === $('so')) $('so').close(); };

// ---------- điều khiển ----------
const giu = {}; let chay = false; const DI = { KeyW: 't', ArrowUp: 't', KeyS: 'l', ArrowDown: 'l', KeyA: 'tr', KeyD: 'ph', ArrowLeft: 'qt', ArrowRight: 'qp' };
const nhayLen = () => { if (N.dat) { N.vy = 5; N.dat = false; } }, nhin = () => { thay3 = !thay3; $('nnhin').setAttribute('aria-pressed', thay3); };
addEventListener('keydown', e => { if ($('so').open || !daVao || e.ctrlKey || e.metaKey || e.altKey) return; if (DI[e.code]) { if (e.code.startsWith('Arrow')) e.preventDefault(); giu[DI[e.code]] = 1; } else if (e.key === 'Shift') chay = true; else if (e.code === 'Space' && document.activeElement?.tagName !== 'BUTTON') { e.preventDefault(); nhayLen(); } else if (e.repeat) return; else if (e.code === 'KeyE') phim.find(p => p.n.chinh)?.lam(); else if (e.code === 'KeyV') nhin(); else if (e.code === 'KeyB') moSo(); else if (/^Digit[1-9]$/.test(e.code)) phim[e.code.at(-1) - 1]?.lam(); });
addEventListener('keyup', e => { if (DI[e.code]) delete giu[DI[e.code]]; if (e.key === 'Shift') chay = false; }); addEventListener('blur', () => { for (const k in giu) delete giu[k]; chay = false; });
const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(); const ban = (x, y) => { if (!gan?.pick?.length) return null; v2.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2); ray.setFromCamera(v2, cam); ray.far = 16; return ray.intersectObjects(gan.pick, false)[0] ?? null; }, khoa = () => document.pointerLockElement === $('c');
const quay = (dx, dy, k) => { N.yaw -= dx * k; N.pitch = Math.max(-1.45, Math.min(1.45, N.pitch - dy * k)); }, re = h => { gan?.re?.(h); $('c').classList.toggle('tro', !!h); };
let keo = null; const C = $('c'), ok = { id: null, x: 0, y: 0 };
C.addEventListener('pointerdown', e => { am.mo(); C.focus({ preventScroll: true }); if (khoa()) { const h = ban(innerWidth / 2, innerHeight / 2); if (h) { gan.cham(h); veBang(); } return; } if (keo) return; keo = { id: e.pointerId, x: e.clientX, y: e.clientY, d: 0 }; C.setPointerCapture(e.pointerId); });
C.addEventListener('pointermove', e => { if (khoa()) { quay(e.movementX, e.movementY, .0024); return; } if (keo?.id === e.pointerId) { const dx = e.clientX - keo.x, dy = e.clientY - keo.y; keo.d += Math.hypot(dx, dy); keo.x = e.clientX; keo.y = e.clientY; if (keo.d > 7) quay(dx, dy, cham_ ? .0062 : .0045); } else if (e.pointerType === 'mouse') re(ban(e.clientX, e.clientY)); });
const tha = e => { if (keo?.id !== e.pointerId) return; if (e.type === 'pointerup' && keo.d <= 7) { const h = ban(e.clientX, e.clientY); if (h) { gan.cham(h); veBang(); } } keo = null; }; C.addEventListener('pointerup', tha); C.addEventListener('pointercancel', tha);
$('nkhoa').onclick = async () => { try { await C.requestPointerLock(); } catch { tin('Trình duyệt này không khóa chuột được. Em kéo chuột để nhìn quanh nhé.'); } }; document.addEventListener('pointerlockchange', () => { $('tam').hidden = !khoa(); $('tam').style.marginTop = ''; if (khoa()) tin('Đi chuột để nhìn, bấm chuột để đặt khối, phím E để thử, Esc để hiện chuột.'); });
const can = $('can'), nutCan = can.firstElementChild, dayCan = e => { const r = can.getBoundingClientRect(); let x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1; const l = Math.max(1, Math.hypot(x, y)); ok.x = x / l; ok.y = y / l; nutCan.style.transform = `translate(${ok.x * 36}px,${ok.y * 36}px)`; }, thaCan = () => { ok.id = null; ok.x = ok.y = 0; nutCan.style.transform = ''; };
can.onpointerdown = e => { ok.id = e.pointerId; can.setPointerCapture(e.pointerId); dayCan(e); }; can.onpointermove = e => { if (ok.id === e.pointerId) dayCan(e); }; can.onpointerup = can.onpointercancel = thaCan; $('nhay').onpointerdown = nhayLen;
$('nnhin').onclick = nhin; $('nam').onclick = () => { am.bat = !am.bat; $('nam').setAttribute('aria-pressed', am.bat); };

// ---------- đi lại và va chạm ----------
const dung = (x, y, z) => T.va.find(b => x + BK > b[0] && x - BK < b[3] && z + BK > b[2] && z - BK < b[5] && y + .02 < b[4] && y + CAO > b[1]);
function di(dt) {
  const t = (giu.t ? 1 : 0) - (giu.l ? 1 : 0) - ok.y, n = (giu.ph ? 1 : 0) - (giu.tr ? 1 : 0) + ok.x, l = Math.max(1, Math.hypot(t, n)), v = (chay ? 7.5 : 4.4) / l; N.yaw += ((giu.qt ? 1 : 0) - (giu.qp ? 1 : 0)) * 2 * dt; const s = Math.sin(N.yaw), c = Math.cos(N.yaw), dx = (-s * t + c * n) * v * dt, dz = (-c * t - s * n) * v * dt;
  for (const [a, d] of [['x', dx], ['z', dz]]) { const cu = P[a]; P[a] += d; const b = dung(P.x, P.y, P.z); if (b) { if (N.dat && b[4] - P.y <= .6 && !dung(P.x, b[4], P.z)) P.y = b[4]; else P[a] = cu; } }
  N.vy -= 14 * dt; const y = P.y + N.vy * dt, b = N.vy <= 0 ? dung(P.x, y, P.z) : null; if (b && b[4] <= P.y + .05) { P.y = b[4]; N.vy = 0; N.dat = true; } else if (y <= 0) { P.y = 0; N.vy = 0; N.dat = true; } else { P.y = y; N.dat = N.dat && N.vy > -1; } N.toc = Math.hypot(dx, dz) / Math.max(dt, .001);
}
let buoc = 0; function veNguoi(dt) { ng.position.copy(P); ng.rotation.y = N.yaw; buoc += N.toc * dt * 2.2; const k = Math.min(1, N.toc / 3) * .7, s = Math.sin(buoc) * k; chan[0].rotation.x = s; chan[1].rotation.x = -s; tay.forEach((t, i) => { const g = N.gio === 1 || (N.gio === 2 && i), dich = g ? (i ? 1 : -1) * 2.5 : 0; t.rotation.z += (dich - t.rotation.z) * Math.min(1, dt * 9); t.rotation.x = g ? 0 : i ? s : -s; }); }
const mt = new THREE.Vector3(), huongN = new THREE.Vector3(); let xaCam = 0; function veCam(dt) { mt.set(P.x, P.y + MAT, P.z); cam.rotation.set(N.pitch, N.yaw, 0); const m = thay3 ? 3.4 : 0; xaCam += (m - xaCam) * Math.min(1, dt * 8); if (xaCam < .05) { cam.position.copy(mt); che(false); return; } cam.getWorldDirection(huongN); let d = 0; for (; d < xaCam; d += .12) { const x = mt.x - huongN.x * d, y = mt.y + .35 - huongN.y * d, z = mt.z - huongN.z * d; if (y < .15 || T.va.some(b => x > b[0] - .15 && x < b[3] + .15 && y > b[1] - .15 && y < b[4] + .15 && z > b[2] - .15 && z < b[5] + .15)) { d -= .12; break; } } d = Math.max(0, Math.min(d, xaCam)); cam.position.set(mt.x - huongN.x * d, mt.y + Math.min(.35, d) - huongN.y * d, mt.z - huongN.z * d); che(d > .8); }
function veRb(dt) { const q = gan ? gan.rb : P.z > 16 ? [2.2, 20] : [3.4, 8.6], dx = q[0] - rb.position.x, dz = q[1] - rb.position.z, l = Math.hypot(dx, dz); let g; if (l > .05) { const v = Math.min(l, 6 * dt); rb.position.x += dx / l * v; rb.position.z += dz / l * v; } g = l > .4 ? Math.atan2(dx, dz) : Math.atan2(P.x - rb.position.x, P.z - rb.position.z); const e = Math.atan2(Math.sin(g - rb.rotation.y), Math.cos(g - rb.rotation.y)); rb.rotation.y += e * Math.min(1, dt * 7); }

// ---------- vòng lặp ----------
function co() { const k = innerHeight > innerWidth; R.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.fov = k ? 82 : 68; cam.updateProjectionMatrix(); }
// dời tâm nhìn lên phần màn hình không bị bảng che
let lech = 0; function dayHinh(dt) { const m = gan ? Math.min(.5, $('bang').offsetHeight / innerHeight) * .5 : 0; if (Math.abs(m - lech) < .002) return; lech += (m - lech) * (it ? 1 : Math.min(1, dt * 7)); cam.setViewOffset(innerWidth, innerHeight, 0, innerHeight * lech, innerWidth, innerHeight); } addEventListener('resize', co); co();
let cu = 0, daVao = false; export function nhip(dt) { T.khung++; if (daVao && !$('so').open) di(dt); else N.toc = 0; veNguoi(dt); const o = TN.find(o => P.x > o.vung[0] && P.z > o.vung[1] && P.x < o.vung[2] && P.z < o.vung[3]) ?? null; doiGan(daVao ? o : null); for (const o of TN) o.nhip(dt); if (canVe) veBang(); if (tinT > 0 && (tinT -= dt) <= 0) $('tin').hidden = true; veRb(dt); dayHinh(dt); nha.may.rotation.y += it ? 0 : dt * .004; veCam(dt); if (T.khung % (nhe ? 4 : 2) === 1) sun.shadow.needsUpdate = true; R.render(S, cam); }
function lap(t) { const dt = Math.min(.06, (t - cu) / 1000 || 0); cu = t; if (!window.DUNG) nhip(dt); requestAnimationFrame(lap); }
const denNeo = () => { const o = TN.find(o => '#' + o.id === location.hash); if (o) toi(o); return o; }; denNeo(); addEventListener('hashchange', denNeo);
const vao = () => { if (daVao) return; daVao = true; $('vao').hidden = true; am.mo(); C.focus({ preventScroll: true }); tin(cham_ ? 'Ô vuông bên trái để đi, vuốt màn hình để nhìn quanh.' : 'W A S D để đi, kéo chuột để nhìn quanh.'); };
$('huong').textContent = cham_ ? 'Ô vuông bên trái để đi. Vuốt để nhìn. Chạm vào đồ vật để thử.' : 'W A S D để đi, kéo chuột để nhìn, phím cách để nhảy, E để thử, B mở sổ.'; $('nvao').textContent = 'Vào bảo tàng'; $('nvao').disabled = false; $('nvao').onclick = vao;
window.BT = { T, TN, N, P, cam, R, S, nhip, vao, get daThay() { return daThay; } };
requestAnimationFrame(lap);
