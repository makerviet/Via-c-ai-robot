// Ngôi nhà bảo tàng, sân trước và bầu trời. Trục x sang phải, z về phía cửa, y lên trên. Đơn vị mét.
import * as THREE from 'three';
import { Xay, bien, rnd, vl } from './xay.js';
export const LAC = { x: 0, z: -1, cao: 13.4 }, PHONG_MAU = { x0: -22, x1: -11, z0: -15, z1: -4 }, PHONG_SET = { x0: 11, x1: 22, z0: -15, z1: -4 };
export function dungNha(S, logo) {
  const X = new Xay(), K = { va: false };
  // nền
  X.hop('san', -22, -.5, -15, 22, 0, 16, { ti: .5 }); X.hop('co', -70, -.6, -60, 70, -.06, 70); X.hop('loi', -3, -.5, 16, 3, -.02, 44, K); X.hop('da', -6, -.5, 16, 6, -.01, 19, K);
  // tường ngoài: chân gạch đỏ, thân vôi vàng, ô cửa sổ song tre
  const cuaSo = a => [8, 15].some(s => Math.abs(a) > s && Math.abs(a) < s + 3), truoc = (a, b) => (Math.abs(a) < 4 && b < 5) || (cuaSo(a) && b > 1 && b < 5), sau = (a, b) => Math.abs(a) > 5 && Math.abs(a) < 9 && b > 2 && b < 6;
  for (const [z, lo] of [[15, truoc], [-16, sau]]) { X.tam('gach', -23, 23, 0, 1, (a, b, y) => [a, y, z, b, y + 1, z + 1], lo, K); X.tam('vang', -23, 23, 1, 8, (a, b, y) => [a, y, z, b, y + 1, z + 1], lo, K); }
  for (const x of [-23, 22]) { X.hop('gach', x, 0, -15, x + 1, 1, 15, K); X.hop('vang', x, 1, -15, x + 1, 8, 15, K); }
  for (const s of [-1, 1]) { for (const c of [8, 15]) for (let i = .5; i < 3; i += .5) { const x = s * (c + i); X.hop('tre', x - .06, 1, 15.4, x + .06, 5, 15.55, K); } for (let i = .5; i < 4; i += .5) { const x = s * (5 + i); X.hop('tre', x - .06, 2, -15.5, x + .06, 6, -15.35, K); } }
  X.va.push([-23, 0, 15, -4, 8, 16], [4, 0, 15, 23, 8, 16], [-4, 5, 15, 4, 8, 16], [-23, 0, -16, 23, 8, -15], [-23, 0, -15, -22, 8, 15], [22, 0, -15, 23, 8, 15], [-70, 0, 46, 70, 9, 47], [-32, 0, -20, -31, 9, 47], [31, 0, -20, 32, 9, 47], [-32, 0, -20, 32, 9, -19]);
  // mái bằng có giếng trời, tum cao cho con lắc
  const tum = (x, z) => Math.abs(x) < 5 && z > -6 && z < 4, gieng = (x, z) => tum(x, z) || (Math.abs(x) > 8 && Math.abs(x) < 20 && z > 0 && z < 7 && Math.floor((Math.abs(x) - 8) / 2) % 2 === 0) || (Math.abs(x) < 9 && z > -13 && z < -8 && Math.floor((x + 9) / 2) % 2 === 0) || (Math.abs(x) < 9 && z > 9 && z < 13 && Math.floor((x + 9) / 2) % 2 === 0);
  X.tam('go', -23, 23, -16, 16, (a, b, z) => [a, 8, z, b, 8.4, z + 1], gieng, K);
  const khung = (t, a, c, y, r, d, h) => { X.hop(t, a[0] - r, y, a[1] - r, c[0] + r, y + h, a[1] - r + d, K); X.hop(t, a[0] - r, y, c[1] + r - d, c[0] + r, y + h, c[1] + r, K); X.hop(t, a[0] - r, y, a[1] - r + d, a[0] - r + d, y + h, c[1] + r - d, K); X.hop(t, c[0] + r - d, y, a[1] - r + d, c[0] + r, y + h, c[1] + r - d, K); };
  for (let i = 0; i < 5; i++) khung('ngoi', [-23, -16], [23, 16], 8 + i * .45, 1.6 - i * .9, 1.6, .5);
  khung('vang', [-5, -6], [5, 4], 8, .5, .5, 1.6); for (const x of [-5.5, -2, 2, 5]) for (const z of [-6.5, 4]) X.hop('goSam', x, 9.6, z, x + .5, 12.8, z + .5, K); for (const z of [-3, .5]) for (const x of [-5.5, 5]) X.hop('goSam', x, 9.6, z, x + .5, 12.8, z + .5, K); khung('goSam', [-5, -6], [5, 4], 12.6, .5, .5, .5);
  for (let i = 0; i < 7; i++) X.hop('ngoi', -6.6 + i, 13.1 + i * .5, -7.6 + i, 6.6 - i, 13.6 + i * .5, 5.6 - i, K); X.hop('goSam', -5, 13, -1.25, 5, 13.3, -.75, K);
  // cột tre trong sảnh
  for (const [x, z] of [[-6.5, 5], [6.5, 5], [-6.5, 12], [6.5, 12], [-10.4, -3.4], [10, -3.4]]) { X.hop('goSam', x - .15, 0, z - .15, x + .55, .3, z + .55); X.hop('tre', x, .3, z, x + .4, 8, z + .4); }
  // phòng bóng màu: tường chiếu trắng bên trái, đèn bên phải
  const toi = { toi: true, va: false }; { const r = PHONG_MAU; X.hop('trang', r.x0, 0, r.z0, r.x0 + .1, 7.9, r.z1, toi); X.hop('toi', r.x0, 7.7, r.z0, r.x1, 7.95, r.z1, toi); X.hop('toi', r.x0, .001, r.z0, r.x1, .03, r.z1, toi); X.hop('toi', r.x0, 0, r.z0, r.x1, 7.9, r.z0 + .1, toi); X.hop('toi', r.x1 - .5, 0, r.z0, r.x1 - .1, 7.9, r.z1, toi); X.hop('toi', r.x0, 0, r.z1 - .4, -19, 7.9, r.z1 - .1, toi); X.hop('toi', -14, 0, r.z1 - .4, r.x1 - .1, 7.9, r.z1 - .1, toi); X.hop('toi', -19, 3.6, r.z1 - .4, -14, 7.9, r.z1 - .1, toi);
    X.hop('xanh', r.x1 - .1, 0, r.z0, r.x1, 8, r.z1, K); X.hop('xanh', r.x0, 0, r.z1 - .1, -19, 8, r.z1, K); X.hop('xanh', -14, 0, r.z1 - .1, r.x1, 8, r.z1, K); X.hop('xanh', -19, 3.6, r.z1 - .1, -14, 8, r.z1, K); X.va.push([r.x1 - .5, 0, r.z0, r.x1, 8, r.z1], [r.x0, 0, r.z1 - .4, -19, 8, r.z1], [-14, 0, r.z1 - .4, r.x1, 8, r.z1], [-19, 3.6, r.z1 - .4, -14, 8, r.z1]); }
  // phòng sét
  { const r = PHONG_SET; X.hop('toi', r.x1 - .1, 0, r.z0, r.x1, 7.9, r.z1, toi); X.hop('toi', r.x0, 7.7, r.z0, r.x1, 7.95, r.z1, toi); X.hop('toi', r.x0, .001, r.z0, r.x1, .03, r.z1, toi); X.hop('toi', r.x0, 0, r.z0, r.x1, 7.9, r.z0 + .1, toi); X.hop('toi', r.x0 + .1, 0, r.z0, r.x0 + .5, 7.9, r.z1, toi); X.hop('toi', r.x0, 5.4, r.z1 - .4, r.x1, 7.9, r.z1 - .1, toi);
    X.hop('xanh', r.x0, 0, r.z0, r.x0 + .1, 8, r.z1, K); X.hop('xanh', r.x0, 5.4, r.z1 - .1, r.x1, 8, r.z1, K); X.hop('xanh', r.x0, 0, r.z1 - .5, r.x0 + 1, 5.4, r.z1, K); X.hop('xanh', r.x1 - 1, 0, r.z1 - .5, r.x1, 5.4, r.z1, K); X.va.push([r.x0, 0, r.z0, r.x0 + .5, 8, r.z1], [r.x0, 0, r.z1 - .5, r.x0 + 1, 8, r.z1], [r.x1 - 1, 0, r.z1 - .5, r.x1, 8, r.z1]); }
  // ghế và chậu cây trong sảnh
  for (const [x, z] of [[-11.5, 11.5], [9.5, 11.5]]) { X.hop('go', x, .4, z, x + 2.6, .55, z + .7); X.hop('goSam', x + .1, 0, z + .1, x + .4, .4, z + .6, K); X.hop('goSam', x + 2.2, 0, z + .1, x + 2.5, .4, z + .6, K); }
  for (const [x, z] of [[-4.9, 13.4], [4.1, 13.4], [-21.6, 13.6], [20.8, 13.6], [-10, -14.6], [9.2, -14.6], [-21.6, -3.4], [20.8, -3.4]]) { X.hop('ngoi', x, 0, z, x + .8, .7, z + .8); X.hop('la', x - .15, .7, z - .15, x + .95, 1.5, z + .95, K); X.hop('la', x + .1, 1.5, z + .1, x + .7, 2, z + .7, K); }
  // sân trước: lúa, tre, cây, hàng rào
  for (const s of [-1, 1]) { for (const z of [21, 30, 39]) { const a = s > 0 ? 9 : -28, b = s > 0 ? 28 : -9; X.hop('dat', a, -.1, z, b, .12, z + 6.5, K); X.hop('lua', a + .4, .1, z + .4, b - .4, .55, z + 6.1, K); } for (let i = 0; i < 9; i++) { const x = s * (5.2 + rnd() * 1.4), z = 20 + i * 2.9, h = 4 + rnd() * 3; X.hop('tre', x, 0, z, x + .22, h, z + .22); X.hop('la', x - .6, h - 1.3, z - .6, x + .8, h + .2, z + .8, K); X.hop('la', x - .2, h * .5, z - .9, x + 1, h * .5 + .5, z + .2, K); } }
  for (let i = 0; i < 46; i++) { const a = i / 46 * 6.283, r = 47 + rnd() * 14, x = Math.cos(a) * r, z = 8 + Math.sin(a) * r, h = 3 + rnd() * 3; if (z > 30 && Math.abs(x) < 9) continue; X.hop('goSam', x - .4, 0, z - .4, x + .4, h, z + .4, K); X.hop('la', x - 2, h, z - 2, x + 2, h + 2, z + 2, K); X.hop('la', x - 1.2, h + 2, z - 1.2, x + 1.2, h + 3.2, z + 1.2, K); }
  X.xong(S); S.children.filter(m => m.material === vl('san')).forEach(m => m.castShadow = false);
  // biển
  const b = bien(11.4, 2.3, [['Bảo tàng khoa học', .82], ['Làng Maker', .62, '#f2c14e']], { anh: logo }); b.position.set(0, 6.55, 16.1); S.add(b);
  const dat = (t, m, x, y, z, ry, w = 5) => { const q = bien(w, 1.15, [[t, .46], [m, .22, '#f6dfa4']]); q.position.set(x, y, z); q.rotation.y = ry; S.add(q); };
  dat('Con lắc Trái Đất', 'Gợi ý từ điện Panthéon, Paris', 0, 6.7, 4.4, 0); dat('Bóng nhiều màu', 'Gợi ý từ Exploratorium, San Francisco', -16.5, 4.5, -3.9, 0); dat('Bắt tia sét', 'Gợi ý từ Deutsches Museum, Munich', 16.5, 6.3, -3.9, 0); dat('Bàn động đất', 'Gợi ý từ Viện Khoa học California', 0, 7.1, -14.9, 0); dat('Mưa bi', 'Gợi ý từ triển lãm toán của nhà Eames, Mỹ', -21.9, 7.3, 4, Math.PI / 2); dat('Đường bi', 'Gợi ý từ Tinkering Studio, Exploratorium', 21.9, 7.3, 4, -Math.PI / 2);
  // trời và mây
  const troi = new THREE.Mesh(new THREE.SphereGeometry(190, 24, 12), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, vertexShader: 'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float h;void main(){vec3 c=mix(vec3(.80,.92,.97),vec3(.30,.62,.90),smoothstep(0.,.55,h));gl_FragColor=vec4(c,1.);}' })); S.add(troi);
  const may = new THREE.Group(), mm = new THREE.MeshBasicMaterial({ color: '#fff' }), mg = new THREE.BoxGeometry(1, 1, 1); for (let i = 0; i < 18; i++) { const a = rnd() * 6.28, r = 70 + rnd() * 80; for (let j = 0; j < 3; j++) { const m = new THREE.Mesh(mg, mm); m.scale.set(8 + rnd() * 12, 2, 6 + rnd() * 8); m.position.set(Math.cos(a) * r + j * 5, 42 + j % 2 * 2, Math.sin(a) * r + rnd() * 6); may.add(m); } } S.add(may);
  return { va: X.va, may };
}
