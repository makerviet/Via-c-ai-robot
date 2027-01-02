// Bóng nhiều màu: ba đèn thật (đỏ, lục, lam) cùng chiếu vào tường trắng, bóng do máy tính tính từ người chơi.
import * as THREE from 'three';
import { mau } from './xay.js';
const Z = -9.5, X = -11.95, Y = .95, DEN = [['Đỏ', '#ff0000', '#ff4b3e'], ['Lục', '#00ff00', '#3fdc55'], ['Lam', '#0000ff', '#4d6bff']];
export function bongMau(T) {
  const g = new THREE.Group(); T.S.add(g); const ke = mau('#2b3a48', .5, .5, 5); ke.position.set(X + .1, .25, Z); g.add(ke); T.va.push([X - .15, 0, Z - 2.5, X + .45, 1.2, Z + 2.5]);
  const den = DEN.map(([ten, c, b], i) => { const z = Z + (i - 1) * 1.35, l = new THREE.SpotLight(c, 3.1, 0, .66, .25, 0); l.position.set(X - .12, Y, z); l.target.position.set(-22, 3.1, Z); l.castShadow = true; l.shadow.mapSize.setScalar(T.nhe ? 512 : 1024); l.shadow.camera.near = .4; l.shadow.camera.far = 14; l.shadow.bias = -.0015; l.shadow.autoUpdate = false; l.shadow.needsUpdate = true; g.add(l, l.target); const h = mau('#1a2430', .42, .42, .42), m = new THREE.Mesh(new THREE.BoxGeometry(.06, .3, .3), new THREE.MeshBasicMaterial({ color: b })); h.castShadow = m.castShadow = false; h.position.set(X + .14, Y - .05, z); m.position.set(X - .09, Y - .05, z); m.userData.i = i; g.add(h, m); return { ten, l, m, b, on: true }; });
  // bóng đèn được bấm trực tiếp cũng tắt bật
  const doi = i => { const d = den[i]; d.on = !d.on; d.l.intensity = d.on ? 3.1 : 0; d.m.material.color.set(d.on ? d.b : '#30343a'); T.am.not(d.on ? 660 : 330, .12, .15, 'square'); T.ve(); }; let lau = {};
  const o = {
    id: 'bong-mau', ten: 'Bóng nhiều màu', hoi: 'Ba chiếc đèn, một mình em. Em có mấy cái bóng, và chúng màu gì?', vung: [-22, -15, -11, -2.5], dung: [-16.6, -9.5, Math.PI / 2, .1], rb: [-20.6, -5.4], pick: den.map(d => d.m), cham: h => doi(h.object.userData.i),
    thay: [['mau', 'Bóng của em không đen. Nó có màu xanh lơ, hồng sẫm và vàng.', 'Bật cả ba đèn rồi đứng giữa phòng.'], ['hai', 'Tắt bớt một đèn, tường trắng liền đổi màu.', 'Tắt một trong ba đèn.'], ['den', 'Lại sát tường, ba cái bóng chồng vào nhau thành bóng đen.', 'Bật cả ba đèn rồi đi thật sát vào tường.']],
    goi: 'Đây là pha màu ánh sáng. Đỏ, lục, lam cộng lại thành trắng. Em che một đèn, chỗ đó chỉ còn hai màu kia trộn với nhau. Màn hình điện thoại cũng làm ra mọi màu bằng cách này.', that: 'Ở xưởng có đèn LED đỏ, lục, lam: gắn ba đèn cách nhau một gang tay, chiếu vào tờ giấy trắng trong phòng tối, rồi giơ bàn tay ra trước.',
    nguon: ['Colored Shadows, Exploratorium, San Francisco', 'https://www.exploratorium.edu/exhibits/colored-shadows'],
    nut: () => [{ t: T.nguoi.gio ? 'Hạ tay' : 'Giơ tay', chinh: 1, f() { T.nguoi.gio = (T.nguoi.gio + 1) % 3; } }, { nhom: 'Bật, tắt đèn', ds: den.map((d, i) => ({ t: d.ten, on: d.on, f: () => doi(i) })) }],
    nhip(dt) { const P = T.nguoi.p, trong = P.x < -10 && P.z < -2; if (trong || T.khung % 30 === 0) den.forEach(d => { d.l.shadow.needsUpdate = d.on; }); if (!o.gan || P.z > -4.5) return; const n = den.filter(d => d.on).length, tx = P.x + 22, giua = Math.abs(P.z - Z) < 3.2; const dem = (i, co) => { lau[i] = co ? (lau[i] ?? 0) + dt : 0; if (lau[i] > 1.6) T.thay('bong-mau', i); }; dem('mau', n === 3 && giua && tx > 2.5 && tx < 8.5); dem('hai', n === 2); dem('den', n === 3 && giua && tx < 1.1);
      T.noi(['Tối om. Không có đèn thì không có bóng.', 'Một đèn: bóng đen quen thuộc.', `Hai đèn ${den.filter(d => d.on).map(d => d.ten.toLowerCase()).join(' và ')}: tường có màu ${!den[2].on ? 'vàng' : !den[1].on ? 'hồng sẫm' : 'xanh lơ'}.`, tx < 1.1 ? 'Ba đèn, em đứng sát tường.' : 'Ba đèn, tường trắng.'][n]); }
  }; return o;
}
