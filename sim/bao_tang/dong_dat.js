// Bàn động đất: xếp khối như trong trò chơi khối, rồi rung bàn. Khối rơi bằng vật lý cứng (cannon-es).
import * as THREE from 'three';
import * as K from './vendor/cannon-es.js';
import { cuc } from './xay.js';
const O = .5, NX = 10, NZ = 6, CAO = 11, MB = .8, GOC = [0, -11.2], KHO = 'baotang-dongdat', LOAI = { go: [1, 1, 1, 'go'], da: [1, 1, 3.5, 'da'], dam: [3, 1, 2.2, 'tre'] }, TEN = { go: 'Gỗ', da: 'Đá nặng', dam: 'Dầm dài', x: 'Gỡ ra' };
export const MUC = [[.17, .8], [.2, 1.1], [.24, 1.6]], TEN_MUC = ['nhẹ', 'vừa', 'mạnh'];
export const MAU0 = [...[0, 1, 2, 3, 4, 5].map(y => ['go', 1, y, 2]), ...[[5, 9], [6, 8], [7, 7]].flatMap(([a, b], y) => Array.from({ length: b - a + 1 }, (_, i) => ['go', a + i, y, 2]))];
export const viTri = ([, x, y, z]) => [(x - (NX - 1) / 2) * O, (y + .5) * O, (z - (NZ - 1) / 2) * O];
/** Thế giới vật lý: mặt bàn động và các khối. */
export function theGioi(ds) {
  const w = new K.World({ gravity: new K.Vec3(0, -9.82, 0) }); w.solver.iterations = 40; w.allowSleep = false; w.defaultContactMaterial.friction = .55; w.defaultContactMaterial.restitution = .02; w.defaultContactMaterial.contactEquationStiffness = 5e7; w.defaultContactMaterial.contactEquationRelaxation = 4;
  const ban = new K.Body({ type: K.Body.KINEMATIC, shape: new K.Box(new K.Vec3(NX * O / 2, .2, NZ * O / 2)), position: new K.Vec3(0, -.2, 0) }); w.addBody(ban); const dat = new K.Body({ mass: 0, shape: new K.Plane(), position: new K.Vec3(0, -MB, 0) }); dat.quaternion.setFromEuler(-Math.PI / 2, 0, 0); w.addBody(dat);
  const than = ds.map(d => { const [n, , m] = LOAI[d[0]], b = new K.Body({ mass: m, shape: new K.Box(new K.Vec3(n * O / 2 - .004, O / 2 - .001, O / 2 - .004)), linearDamping: .02, angularDamping: .03 }); b.position.set(...viTri(d)); w.addBody(b); return b; });
  let t = 0; return { than, ban, get t() { return t; }, buoc(muc) { const [A, f] = MUC[muc], e = Math.min(1, t / .6, Math.max(0, (6 - t) / .6)), x = A * e * Math.sin(6.2832 * (.55 * t + (f - .55) * t * t / 12)); // nhịp rung nhanh dần từ 0,55 tới f lần mỗi giây
     ban.velocity.set((x - ban.position.x) * 120, 0, 0); w.step(1 / 120); t += 1 / 120; } };
}
export const lech = (b, d) => { const p = viTri(d); return Math.hypot(b.position.x - p[0], b.position.y - p[1], b.position.z - p[2]); };
export function dongDat(T) {
  const g = new THREE.Group(); g.position.set(GOC[0], MB, GOC[1]); T.S.add(g); const ban = new THREE.Group(); g.add(ban); const mat = cuc('xanh', NX * O, .2, NZ * O); mat.position.y = -.1; ban.add(mat); 
  const ke = []; for (let i = 0; i <= NX; i++) ke.push((i - NX / 2) * O, .006, -NZ * O / 2, (i - NX / 2) * O, .006, NZ * O / 2); for (let i = 0; i <= NZ; i++) ke.push(-NX * O / 2, .006, (i - NZ / 2) * O, NX * O / 2, .006, (i - NZ / 2) * O); ban.add(new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(ke, 3)), new THREE.LineBasicMaterial({ color: '#a8d5d1' })));
  for (const x of [-2, 2]) for (const z of [-1.1, 1.1]) { const c = cuc('goSam', .3, .6, .3); c.position.set(x, -.5, z); g.add(c); } T.va.push([GOC[0] - 2.7, 0, GOC[1] - 1.7, GOC[0] + 2.7, 1.3, GOC[1] + 1.7]);
  let ds = MAU0.map(d => [...d]); try { const l = JSON.parse(localStorage.getItem(KHO)); if (Array.isArray(l) && l.every(d => LOAI[d[0]] && d.slice(1).every(Number.isInteger)) && l.length <= 70) ds = l; } catch { }
  let khoi = [], chon = 'go', muc = 0, tg = null, kq = '', xong = false, du = 0; const oC = (d) => { const n = LOAI[d[0]][0]; return n === 1 ? [[d[1], d[2], d[3]]] : [-1, 0, 1].map(i => [d[1] + i, d[2], d[3]]); }, tim = (x, y, z) => ds.findIndex(d => oC(d).some(c => c[0] === x && c[1] === y && c[2] === z));
  const dung = () => { khoi.forEach(m => ban.remove(m)); khoi = ds.map(d => { const [n, , , t] = LOAI[d[0]], m = cuc(t, n * O - .01, O - .005, O - .01); m.position.set(...viTri(d)); ban.add(m); return m; }); o.pick = [mat, ...khoi]; try { localStorage.setItem(KHO, JSON.stringify(ds)); } catch { } };
  const bong = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: .45, depthWrite: false })); bong.visible = false; g.add(bong);
  const huong = h => { const i = khoi.indexOf(h.object), p = g.worldToLocal(h.point.clone()), n = h.face.normal; if (chon === 'x') return i < 0 ? null : { go: i }; p.addScaledVector(n, O / 2); const c = [Math.round(p.x / O + (NX - 1) / 2), Math.max(0, Math.round(p.y / O - .5)), Math.round(p.z / O + (NZ - 1) / 2)], d = [chon, ...c]; return { d, duoc: oC(d).every(([x, y, z]) => x >= 0 && x < NX && z >= 0 && z < NZ && y < CAO && tim(x, y, z) < 0) && oC(d).some(([x, y, z]) => y === 0 || tim(x, y - 1, z) >= 0) }; };
  const lai = () => { tg = null; xong = false; kq = ''; ban.position.x = 0; mat.position.x = 0; dung(); T.ve(); };
  const o = {
    id: 'dong-dat', ten: 'Bàn động đất', hoi: 'Xếp một ngôi nhà bằng khối. Rồi rung bàn: nhà cao gầy và nhà thấp rộng, cái nào đứng được?', vung: [-10.5, -15, 10.5, -5.6], dung: [0, -6.1, 0, .02], rb: [-5.2, -11], pick: [],
    cham(h) { if (tg) { if (xong) lai(); return; } const k = huong(h); if (!k) return; if (k.go !== undefined) { const d = ds[k.go]; if (oC(d).some(([x, y, z]) => tim(x, y + 1, z) >= 0)) { kq = 'Trên khối này còn khối khác. Em gỡ từ trên xuống nhé.'; return; } ds.splice(k.go, 1); T.am.go(); dung(); } else if (ds.length >= 70) kq = 'Hết khối rồi, em gỡ bớt ra nhé.'; else if (k.duoc) { ds.push(k.d); kq = ''; T.am.go(); dung(); } else kq = 'Chỗ này không đặt được: khối cần có chỗ tựa và không ra ngoài bàn.'; },
    re(h) { const k = h && !tg ? huong(h) : null; bong.visible = !!k; if (!k) return; const d = k.d ?? ds[k.go]; bong.scale.set(LOAI[d[0]][0] * O + .02, O + .02, O + .02); bong.position.set(...viTri(d)); bong.material.color.set(k.go !== undefined ? '#ff5b45' : k.duoc ? '#fff' : '#ff5b45'); },
    thay: [['do', 'Tháp cao mà chân hẹp thì đổ ngay khi rung nhẹ.', 'Xếp một tháp cao 5 tầng, rồi rung.'], ['dung', 'Nhà chân rộng, trên nhỏ dần thì vẫn đứng.', 'Xếp một nhà cao ít nhất 3 tầng đứng được khi rung nhẹ.'], ['manh', 'Nhà em xếp cao 3 tầng mà chịu được cả rung vừa.', 'Sửa nhà cho đến khi đứng được lúc rung vừa.']],
    goi: 'Khi đất rung, chân nhà bị kéo đi còn phần trên muốn đứng yên, gọi là quán tính. Kỹ sư làm chân rộng, phần nặng đặt thấp và buộc các tầng vào nhau để nhà không đổ.', that: 'Ở xưởng: đặt tấm gỗ lên bốn viên bi, xếp khối gỗ hoặc dựng nhà bằng que kem lên trên, rồi kéo qua kéo lại. Ghi lại nhà nào đổ trước.',
    nguon: ['Shake House, Viện Khoa học California, San Francisco', 'https://www.calacademy.org/exhibits/california-state-of-nature/shake-house'],
    nut: () => tg ? [{ t: 'Dựng lại như cũ', chinh: 1, tat: !xong, f: lai }] : [{ t: 'Rung bàn', chinh: 1, tat: !ds.length, f() { tg = theGioi(ds); xong = false; kq = 'Đất đang rung…'; du = 0; bong.visible = false; } }, { nhom: 'Rung', ds: ['Nhẹ', 'Vừa', 'Mạnh'].map((t, i) => ({ t, on: muc === i, f() { muc = i; } })) }, { nhom: 'Chọn khối rồi bấm lên bàn', ds: Object.entries(TEN).map(([k, t]) => ({ t, on: chon === k, f() { chon = k; } })) }, { t: 'Dọn bàn', f() { ds = []; dung(); } }],
    nhip(dt) {
      if (tg && !xong) { du = Math.min(.1, du + dt); while (du > 1 / 120) { tg.buoc(muc); du -= 1 / 120; } mat.position.x = tg.ban.position.x; tg.than.forEach((b, i) => { khoi[i].position.copy(b.position); khoi[i].quaternion.copy(b.quaternion); }); if (T.khung % 9 === 0 && tg.t < 6) T.am.on(.16, .3 + muc * .15, 130);
        if (tg.t > 7.5) { xong = true; const roi = ds.filter((d, i) => lech(tg.than[i], d) > .4), cao = l => l.length ? Math.max(...l.map(d => d[2])) + 1 : 0, c = cao(ds), con = ds.filter(d => !roi.includes(d)); kq = roi.length ? `${roi.length} trên ${ds.length} khối đã rơi hoặc lệch hẳn. Nhìn xem nó bắt đầu đổ từ đâu, rồi dựng lại và sửa.` : `Cả ${ds.length} khối vẫn đứng sau trận rung ${TEN_MUC[muc]}. Thử xếp cao hơn hoặc rung mạnh hơn nhé.`;
          if (o.gan) { if (c >= 5 && roi.some(d => d[2] >= 3)) T.thay('dong-dat', 'do'); if (cao(con) >= 3) { T.thay('dong-dat', 'dung'); if (muc > 0) T.thay('dong-dat', 'manh'); } } T.ve(); } }
      if (o.gan) T.noi(kq);
    }
  }; dung(); return o;
}
