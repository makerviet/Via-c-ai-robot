// Con lắc Trái Đất: mặt phẳng đung đưa xoay theo sin(vĩ độ), 15,04 độ mỗi giờ ở cực.
import * as THREE from 'three';
import { mau } from './xay.js';
import { LAC } from './nha.js';
const NOI = [['Bắc Cực', 90], ['Paris', 48.85], ['Hà Nội', 21.03], ['Xích đạo', 0], ['Sydney', -33.87]], L = LAC.cao - .8, W0 = Math.sqrt(9.81 / L), BK = 2.5, SO = 48;
export function conLac(T) {
  const g = new THREE.Group(); g.position.set(LAC.x, 0, LAC.z); T.S.add(g);
  const cv = document.createElement('canvas'); cv.width = cv.height = 768; const k = cv.getContext('2d'), tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; const R0 = 3.2, px = v => (v / R0 / 2 + .5) * 768;
  const xoa = () => { k.fillStyle = '#e9cf94'; k.fillRect(0, 0, 768, 768); k.strokeStyle = '#b98f45'; k.lineWidth = 3; for (const r of [1, 2, BK + .3]) { k.beginPath(); k.arc(384, 384, r / R0 * 384, 0, 7); k.stroke(); } for (let i = 0; i < 24; i++) { const a = i / 24 * 6.2832, r1 = (BK + .3) / R0 * 384, r2 = (i % 6 ? BK + .45 : BK + .62) / R0 * 384; k.beginPath(); k.moveTo(384 + Math.cos(a) * r1, 384 + Math.sin(a) * r1); k.lineTo(384 + Math.cos(a) * r2, 384 + Math.sin(a) * r2); k.stroke(); } tx.needsUpdate = true; };
  xoa(); const cat = new THREE.Mesh(new THREE.BoxGeometry(6.4, .06, 6.4), new THREE.MeshLambertMaterial({ map: tx })); cat.position.y = .035; cat.receiveShadow = true; g.add(cat);
  for (const [x, z, w, d] of [[0, 3.55, 7.4, .3], [0, -3.55, 7.4, .3], [3.55, 0, .3, 7.1], [-3.55, 0, .3, 7.1]]) { const t = mau('#8f4a34', w, .5, d), v = mau('#e9b13a', w, .1, d + .12); t.position.set(x, .25, z); v.position.set(x, .55, z); g.add(t, v); T.va.push([LAC.x + x - w / 2, 0, LAC.z + z - d / 2, LAC.x + x + w / 2, .75, LAC.z + z + d / 2]); }
  // dây và quả nặng treo ở trần tum
  const day = new THREE.Group(); day.position.y = LAC.cao; g.add(day); const s = new THREE.Mesh(new THREE.BoxGeometry(.035, L, .035), new THREE.MeshLambertMaterial({ color: '#33383a' })); s.position.y = -L / 2; day.add(s);
  const vang = new THREE.MeshStandardMaterial({ color: '#f0b63a', metalness: .35, roughness: .35, emissive: '#5a3a00' }); for (const [w, h] of [[.5, .66], [.66, .5], [.58, .58]]) { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), vang); q.position.y = -L; q.castShadow = true; day.add(q); } const mui = mau('#7a5a1c', .07, .3, .07); mui.position.y = -L - .42; day.add(mui);
  const coc = []; for (let i = 0; i < SO; i++) { const a = i / SO * 6.28318, p = new THREE.Group(), m = mau(i % 4 ? '#fff' : '#d23f31', .1, .62, .1); m.position.y = .31; p.add(m); p.position.set(Math.cos(a) * BK, .07, -Math.sin(a) * BK); p.rotation.y = a; g.add(p); coc.push({ a, p, n: 0, do: false }); }
  let th = .9, lat = 21.03, nhanh = 600, t = Math.PI / 2 / W0, xoay = 0, cu = null, luc = 0, ten = 'Hà Nội'; const H = new THREE.Vector3(), D = new THREE.Vector3(0, -1, 0), A = BK + .2;
  const tha = a => { th = a; t = 0; xoay = 0; cu = null; luc = 0; coc.forEach(c => { c.do = false; }); xoa(); };
  const o = {
    id: 'con-lac', ten: 'Con lắc Trái Đất', hoi: 'Quả nặng cứ đung đưa. Theo em nó sẽ đánh đổ hết vòng cọc, hay chỉ hai cái?', vung: [-7, -5.6, 7, 7.5], dung: [0, 4.1, 0, -.17], rb: [3.1, 4.3],
    thay: [['coc', 'Không ai đẩy, mà các cọc cứ lần lượt đổ: đường đung đưa từ từ xoay.', 'Thả quả nặng rồi chờ xem có bao nhiêu cọc đổ.'], ['xich', 'Ở Xích đạo, đường đung đưa không xoay chút nào.', 'Mang con lắc tới Xích đạo và chờ một lúc.'], ['nam', 'Ở Sydney, đường đung đưa xoay ngược chiều so với Hà Nội.', 'Mang con lắc xuống Sydney, so với Hà Nội.']],
    goi: 'Đây là con lắc Foucault. Con lắc giữ hướng của nó, còn Trái Đất xoay ở dưới chân em.', that: 'Treo một chai nước lên cành cây bằng sợi dây thật dài, thả nhẹ. Rồi ngồi lên ghế xoay cầm con lắc nhỏ, nhờ bạn xoay ghế: con lắc có xoay theo em không?',
    nguon: ['Con lắc trong điện Panthéon, Paris, dài 67 mét', 'https://en.wikipedia.org/wiki/Foucault_pendulum'],
    nut: () => [{ t: 'Thả từ chỗ em đứng', chinh: 1, f() { const P = T.nguoi.p; tha(Math.atan2(-(P.z - LAC.z), P.x - LAC.x)); T.am.go(); } }, { nhom: 'Mang con lắc tới', ds: NOI.map(([n, v]) => ({ t: n, on: lat === v, f() { lat = v; ten = n; tha(th); } })) }, { nhom: 'Trái Đất quay', ds: [['Như thật', 1], ['Nhanh 600 lần', 600]].map(([n, v]) => ({ t: n, on: nhanh === v, f() { nhanh = v; } })) }],
    nhip(dt) {
      t += dt; luc += dt; const d = -15.041 * Math.sin(lat * Math.PI / 180) / 3600 * nhanh * dt; th += d * Math.PI / 180; xoay += d; const r = A * Math.cos(W0 * t), x = r * Math.cos(th), z = -r * Math.sin(th);
      H.set(x / L, -Math.sqrt(1 - (r / L) ** 2), z / L); day.quaternion.setFromUnitVectors(D, H);
      if (cu) { k.strokeStyle = '#8a5a24'; k.lineWidth = 2; k.globalAlpha = .5; k.beginPath(); k.moveTo(px(cu[0]), px(cu[1])); k.lineTo(px(x), px(z)); k.stroke(); k.globalAlpha = 1; if (T.khung % 2 === 0) tx.needsUpdate = true; } cu = [x, z];
      if (Math.abs(r) > BK - .22) { const a = r > 0 ? th : th + Math.PI; for (const c of coc) if (!c.do) { const e = Math.atan2(Math.sin(a - c.a), Math.cos(a - c.a)); if (Math.abs(e) < .07) { c.do = true; if (o.gan) T.am.go(); } } }
      let n = 0; for (const c of coc) { if (c.do) n++; c.n += ((c.do ? 1.5 : 0) - c.n) * Math.min(1, dt * 7); c.p.rotation.z = -c.n; }
      if (!o.gan) return; if (n >= 10) T.thay('con-lac', 'coc'); if (lat === 0 && nhanh > 1 && luc > 14) T.thay('con-lac', 'xich'); if (lat < 0 && xoay > 12) T.thay('con-lac', 'nam');
      const q = Math.abs(xoay); T.noi(`${ten}: ${n} cọc đã đổ. Đường đung đưa ${q < .05 ? 'chưa xoay' : `đã xoay ${q.toFixed(q < 1 ? 2 : 0).replace('.', ',')} độ, ${xoay < 0 ? 'cùng' : 'ngược'} chiều kim đồng hồ`}.`);
    }
  }; return o;
}
