// Bản đồ nông trại Làng Maker. Đơn vị mét, trục theo chuẩn ROS: x về đông, y về bắc, gốc ở giữa sân.
// Mọi thứ (cảnh 3D, tránh vật cản, lidar, bản vẽ mặt bằng) đều đọc từ tệp này: sửa số ở đây là đổi cả nông trại.
export const DAT = { x0: -52, x1: 44, y0: -20, y1: 20 };

// Mỗi vườn: các hàng chạy theo hướng bắc nam, robot đi giữa hai hàng.
const vuon = (id, ten, cay, x, so, cach, y0, y1, buoc, cao, them = {}) => ({ id, ten, cay, hang: Array.from({ length: so }, (_, i) => +(x + i * cach).toFixed(2)), cach, y0, y1, buoc, cao, ...them });
export const VUON = [
  vuon('dau', 'Vườn dâu', 'dâu tằm', -23.4, 11, 1.8, 4.6, 17.6, 0.5, 1.45, { tan: 0.42, goc: 0.1 }),
  vuon('dao', 'Vườn đào', 'đào', -23.6, 4, 2.6, -17.3, -5.1, 2.44, 1.9, { tan: 0.75, goc: 0.09 }),
  vuon('mai', 'Vườn mai', 'mai vàng', -12.2, 4, 2.6, -17.3, -5.1, 2.44, 1.7, { tan: 0.65, goc: 0.08 }),
  vuon('hong', 'Vườn hồng', 'hoa hồng', 4.2, 6, 1.6, -17.4, -4.8, 0.6, 0.75, { tan: 0.3, goc: 0.06 }),
  vuon('chanh', 'Vườn chanh', 'chanh', 15.9, 5, 1.9, -17.2, -4.9, 1.3, 0.72, { tan: 0.34, goc: 0.05 }),
];
export const NHA_TAM = { x0: 4, x1: 14, y0: 5, y1: 13, loi: [7.5, 10.5], ke: [6, 9, 12], keX: [5.5, 13], sau: 0.9, tang: [0.42, 0.78, 1.14] };
export const GIAN_LUA = { x0: 4.6, x1: 13.4, y0: 1.75, y1: 4.92 }; // gian trưng bày Blue Silk, liền tường nam nhà tằm
export const QUA = { x0: 4.6, x1: 9.2, y0: 16.7, y1: 18.9 }; // quầy lưu niệm cạnh xưởng
export const XUONG = { x0: -2.8, x1: 2.8, y0: 15.2, y1: 19 };
// Phố Xưởng phía đông; cua: 1 là cửa nhìn về đông, -1 là cửa nhìn về tây (đều quay ra phố ở x = 35)
export const PHO = { ftc: { x0: 27.2, x1: 33, y0: 8, y1: 14, cua: 1 }, fanroc: { x0: 27.6, x1: 33, y0: 1.9, y1: 6.8, cua: 1 }, go: { x0: 27.2, x1: 33, y0: -12.4, y1: -4, cua: 1 }, dientu: { x0: 37.2, x1: 43.2, y0: 1.4, y1: 9.8, cua: -1 }, cokhi: { x0: 37.2, x1: 43.2, y0: 11, y1: 19.4, cua: -1 }, lab: { x0: 37.2, x1: 43.2, y0: -12.6, y1: -3.6, cua: -1 } };
// Khu thí nghiệm năng lượng phía tây, 25 × 40 m. Mỗi trạm là một phần ghép riêng; gon: cỡ rút gọn đề xuất khi dựng thật (rộng, sâu, mét)
export const THI_NGHIEM = { x0: -52, x1: -27, y0: -20, y1: 20, tram: [
  { id: 'dap', ten: 'Đạp xe phát điện', x0: -36.5, x1: -29.5, y0: 3, y1: 8.5, gon: [3, 2] },
  { id: 'nang', ten: 'Đón nắng', x0: -36.5, x1: -29.5, y0: 11, y1: 17.5, gon: [2, 2] },
  { id: 'gio', ten: 'Đồi gió', x0: -51, x1: -42.5, y0: 9.5, y1: 18.5, gon: [3, 2] },
  { id: 'nuoc', ten: 'Guồng nước', x0: -51, x1: -42.5, y0: -18.5, y1: -7.5, gon: [4, 2] },
  { id: 'khi', ten: 'Khí từ phân gà', x0: -36.5, x1: -29.5, y0: -17.5, y1: -11, gon: [3, 2] },
  { id: 'kho', ten: 'Nhà trữ điện', x0: -50.5, x1: -43, y0: -5, y1: 5, gon: [2, 1.5] },
  { id: 'che_tac', ten: 'Góc chế tác', x0: -36.5, x1: -29.5, y0: -8.5, y1: -3.2, gon: [4, 3] },
] };
// Bệ chờ cạnh vườn: chỗ lắp thứ các em vừa thử xong
export const BE_CHO = [{ id: 'nang', x: -26.5, y: 7.5, w: 1.5, d: 3.6 }, { id: 'kho', x: -26.5, y: 13, w: 1.3, d: 1.5 }, { id: 'nuoc', x: -26.5, y: -6.6, w: 1.5, d: 1.5 }, { id: 'dap', x: -26.5, y: -11, w: 1.2, d: 1.9 }, { id: 'gio', x: -26.5, y: -15.5, w: 1, d: 1 }];
export const AO = { x: 20.3, y: 13.6, rx: 4.6, ry: 4.2 };
export const CHUONG = { x0: 21.7, x1: 25.5, y0: 5.2, y1: 8.4 }, BOM = { x: 15.9, y: 9 }; // chuồng gà và nhà bơm cạnh ao
export const U_PHAN = { x0: 10.6, x1: 14, y0: 15.6, y1: 17.2 };
export const TRAM = [{ x: 17, y: 3.7 }, { x: 20, y: 3.7 }];
export const DUONG = [[0, -19.6, 0, 14.6, 2.4], [-42.8, 0, 25.6, 0, 2.4], [-25, 3.1, 0, 3.1, 1.6], [-25, 18.9, -3.4, 18.9, 1.4], [-3.4, 3, -3.4, 18.9, 1.4], [0, 7.5, 4, 7.5, 1.4], [0, 10.5, 4, 10.5, 1.4],
  [-25, -3.1, 25, -3.1, 1.6], [-25, -18.7, 25, -18.7, 1.4], [17, 0, 17, 4, 1.4], [20, 0, 20, 4, 1.4], [0, 14.4, 12.3, 14.4, 1.4], [14.9, 0, 14.9, 14.4, 1.4], [25, 0, 35, 0, 2.4], [25, -18.7, 35, -18.7, 1.4], [35, -18.7, 35, 18, 2.6], [-39.5, -18.7, -39.5, 18.9, 1.8], [-39.5, 18.9, -25, 18.9, 1.4], [-39.5, -18.7, -25, -18.7, 1.4], ...THI_NGHIEM.tram.filter(t => t.id !== 'kho').map(t => [-39.5, (t.y0 + t.y1) / 2, t.x0 > -40 ? t.x0 + .6 : t.x1 - .6, (t.y0 + t.y1) / 2, 1.4]), ...Object.values(PHO).map(p => [35, (p.y0 + p.y1) / 2, p.cua > 0 ? p.x1 - .2 : p.x0 + .2, (p.y0 + p.y1) / 2, 1.8])];

export const HANG = VUON.flatMap(v => v.hang.map((x, i) => ({ vuon: v.id, i, x, y0: v.y0, y1: v.y1, buoc: v.buoc })));
export const cayCua = v => v.hang.flatMap((x, h) => Array.from({ length: Math.floor((v.y1 - v.y0) / v.buoc + 1e-6) + 1 }, (_, k) => ({ x, y: v.y0 + k * v.buoc, h, k })));

const hop = (x0, y0, x1, y1) => ({ x0, y0, x1, y1 });
// cây cau [x, y, cao], chum nước, giếng: vừa để vẽ, vừa để chặn đường đi
export const CAU = [[-3.9, 19.8, 6.2], [3.9, 19.6, 6.8], [15.2, 19.6, 6], [16.3, 18.7, 7.2], [25.4, 8, 6.4], [25.2, 18.8, 7], [-3.2, -19.6, 5.6], [3.2, -19.6, 5.9], [14.2, 3.2, 5.4], [28.4, 17.6, 6.8], [31.6, 18.2, 6], [28.6, -14.2, 6.4], [32, -16, 5.8], [39, -15.4, 6.6], [42.6, -16.4, 6], [-28.2, 18.2, 6.2], [-28.4, -17, 6.6], [-40.9, 7.4, 5.8], [-40.9, -7, 6.1], [-51.2, 7.4, 6.8], [-51.2, -6.4, 7]], CHUM = [[3.4, 14.2], [-3.2, 14.4], [3.3, 13.2]], GIENG = { x: -2.9, y: -4.4, r: .75 };
const N = NHA_TAM, cua = 0.85;
// hàng rào dâm bụt phía nam và sân chuồng gà: robot coi là khối đặc, còn người đi bộ nhảy lên, nhảy qua được (xem cachNguoi)
const O_RAO = [hop(DAT.x0, -19.8, -2.3, -19), hop(2.3, -19.8, DAT.x1, -19), hop(CHUONG.x0, CHUONG.y0, CHUONG.x1, CHUONG.y1)];
export const VATCAN = [
  ...N.ke.map(y => hop(N.keX[0], y - N.sau / 2, N.keX[1], y + N.sau / 2)),
  hop(N.x0, N.y0 - .08, N.x1, N.y0 + .08), hop(N.x0, N.y1 - .08, N.x1, N.y1 + .08), hop(N.x1 - .08, N.y0, N.x1 + .08, N.y1),
  hop(N.x0 - .08, N.y0, N.x0 + .08, N.loi[0] - cua), hop(N.x0 - .08, N.loi[0] + cua, N.x0 + .08, N.loi[1] - cua), hop(N.x0 - .08, N.loi[1] + cua, N.x0 + .08, N.y1),
  ...(X => { const t = .12, c = .85; return [hop(X.x0, X.y1 - .78, X.x1, X.y1), hop(X.x0, X.y0, X.x0 + t, X.y1), hop(X.x1 - t, X.y0, X.x1, X.y1), hop(X.x0, X.y0, -c, X.y0 + t), hop(c, X.y0, X.x1, X.y0 + t), ...[-1, 1].flatMap(s => [hop(Math.min(s * c, s * (c + .1)), X.y0 - .8, Math.max(s * c, s * (c + .1)), X.y0), hop(Math.min(s * X.x1, s * (X.x1 - .5)), 15.58, Math.max(s * X.x1, s * (X.x1 - .5)), 17.12)]), ...[-1.75, 0, 1.75].map(x => hop(x - .33, 17.15, x + .33, 17.8))]; })(XUONG), hop(U_PHAN.x0, U_PHAN.y0, U_PHAN.x1, U_PHAN.y1), hop(AO.x - AO.rx, AO.y - AO.ry, AO.x + AO.rx, AO.y + AO.ry),
  ...TRAM.flatMap(t => [hop(t.x - .32, t.y + .3, t.x + .32, t.y + .62), hop(t.x - .5, t.y - .42, t.x - .42, t.y + .6), hop(t.x + .42, t.y - .42, t.x + .5, t.y + .6)]),
  hop(GIAN_LUA.x0 - .05, GIAN_LUA.y0 + .2, GIAN_LUA.x0 + .05, GIAN_LUA.y1), hop(GIAN_LUA.x1 - .05, GIAN_LUA.y0 + .2, GIAN_LUA.x1 + .05, GIAN_LUA.y1), hop(5, 4.05, 13.1, GIAN_LUA.y1), hop(5.65, 2.35, 6.95, 3.25), hop(8.5, 2.35, 9.5, 3.15), hop(11.2, 2.35, 12.2, 3.15), hop(QUA.x0, QUA.y0, QUA.x1, QUA.y1), hop(13.25, 5.2, 13.9, 5.8), hop(13.25, 12.2, 13.9, 12.8), hop(4.2, 12.25, 4.7, 12.8),
  ...O_RAO, hop(BOM.x - .5, BOM.y - .4, BOM.x + .5, BOM.y + .4),
  // Phố Xưởng: thành sân, cột mái, tường và bàn trong lab
  ...['ftc', 'fanroc'].flatMap(k => { const p = PHO[k], x = (p.x0 + p.x1) / 2, y = (p.y0 + p.y1) / 2, r = k === 'ftc' ? 2.1 : 1.26; return [k === 'ftc' ? hop(x - 1.83, y - 2.1, x + 1.83, y + 2.1) : hop(x - 1.45, y - 2.32, x + r, y + 2.32), ...[p.x0, p.x1].flatMap(a => [p.y0, p.y1].map(b => hop(a - .15, b - .15, a + .15, b + .15)))]; }),
  // phòng lab: ba mặt tường, mặt trước chừa cửa 1,7 m ở giữa, bàn dài sát tường trong, hai bàn nhóm. c là +1 khi cửa nhìn về đông
  ...[PHO.lab, PHO.go, PHO.dientu, PHO.cokhi].flatMap(p => { const c = (p.y0 + p.y1) / 2, m = (p.x0 + p.x1) / 2, s = p.cua, tr = s < 0 ? p.x0 : p.x1, sau = s < 0 ? p.x1 : p.x0, h = (a, b, y0, y1) => hop(Math.min(a, b), y0, Math.max(a, b), y1), bn = (p.y1 - p.y0) / 2 - 2; return [hop(p.x0, p.y0, p.x1, p.y0 + .14), hop(p.x0, p.y1 - .14, p.x1, p.y1), h(sau + s, sau, p.y0, p.y1), h(tr, tr - s * .14, p.y0, c - .85), h(tr, tr - s * .14, c + .85, p.y1), ...[-bn, bn].map(q => h(m + s * 1.85, m + s * .5, c + q - .86, c + q + .86))]; }),
  ...THI_NGHIEM.tram.map(t => hop(t.x0, t.y0, t.x1, t.y1)), ...BE_CHO.map(b => hop(b.x - b.w / 2, b.y - b.d / 2, b.x + b.w / 2, b.y + b.d / 2)), ...[-1.75, 1.75].map(y => hop(-27.75, y - .12, -27.5, y + .12)),
  hop(-2.3, -19.7, -1.5, -18.9), hop(1.5, -19.7, 2.3, -18.9),
  ...CAU.map(([x, y]) => hop(x - .1, y - .1, x + .1, y + .1)), ...CHUM.map(([x, y]) => hop(x - .3, y - .3, x + .3, y + .3)), ...[-2.3, 2.3].map(x => hop(x - .07, XUONG.y0 - .69, x + .07, XUONG.y0 - .55)),
  ...[-41.2, -35, -30.5].flatMap(x => [-1.6, 1.6].map(y => hop(x - .1, y - .1, x + .1, y + .1))), hop(-36.6, 2.6, -36.5, 4.9), ...[4.6, 13.4].map(x => hop(x - .1, 1.75, x + .1, 1.95)), // cột, vách khu năng lượng; cột gian lụa
];
// Địa điểm có tên: dùng chung cho khối lệnh, Python và C++.
export const DIEM = { san: { ten: 'sân làng', x: 0, y: 0 }, nha_tam_1: { ten: 'nhà tằm, lối 1', x: 5.4, y: N.loi[0], t: 0 }, nha_tam_2: { ten: 'nhà tằm, lối 2', x: 5.4, y: N.loi[1], t: 0 }, u_phan: { ten: 'chỗ ủ phân', x: 12.3, y: 14.5, t: Math.PI / 2 }, xuong: { ten: 'xưởng Maker', x: 0, y: 13.6, t: Math.PI / 2 }, cong: { ten: 'cổng làng', x: 0, y: -17.4, t: Math.PI / 2 }, san_ftc: { ten: 'sân FTC', x: 34, y: 11, t: Math.PI }, san_fanroc: { ten: 'sân FANROC', x: 34, y: 4.35, t: Math.PI }, lab_in_3d: { ten: 'lab in 3D', x: 40.6, y: -8.1, t: 0 }, khu_nang_luong: { ten: 'nhà trữ điện', x: -41.6, y: 0, t: Math.PI }, tram_nang: { ten: 'trạm đón nắng', x: -38.2, y: 14.25, t: 0 }, doi_gio: { ten: 'đồi gió', x: -41.2, y: 14, t: Math.PI }, guong_nuoc: { ten: 'guồng nước', x: -41.2, y: -13, t: Math.PI } };
for (const v of VUON) for (let i = 0; i < v.hang.length - 1; i++) { const bac = v.y0 > 0; DIEM[`luong_${v.id}_${i + 1}`] = { ten: `${v.ten.toLowerCase()}, luống ${i + 1}`, x: +((v.hang[i] + v.hang[i + 1]) / 2).toFixed(2), y: bac ? v.y0 + .5 : v.y1 - .3, t: bac ? Math.PI / 2 : -Math.PI / 2 }; }
export const vungCua = v => ({ x0: v.hang[0] - v.cach / 2, x1: v.hang.at(-1) + v.cach / 2, y0: v.y0 - .5, y1: v.y1 + .5 });
export const dienTich = v => { const a = vungCua(v); return (a.x1 - a.x0) * (a.y1 - a.y0); };

// Tìm đường trên lưới ô 0,2 m (A*), giữ robot cách vật cản `HO` mét.
const O = .2, NX = Math.round((DAT.x1 - DAT.x0) / O), NY = Math.round((DAT.y1 - DAT.y0) / O), HO = .42;
const cachHop = (o, x, y) => Math.hypot(Math.max(o.x0 - x, 0, x - o.x1), Math.max(o.y0 - y, 0, y - o.y1));
// khoảng cách từ điểm tới vật cản gần nhất
export const cachVat = (x, y) => cach(VATCAN, DAT.y0, x, y);
function cach(vat, y0, x, y) {
  let d = Math.min(x - DAT.x0, DAT.x1 - x, y - y0, DAT.y1 - y);
  for (const o of vat) d = Math.min(d, cachHop(o, x, y));
  d = Math.min(d, Math.hypot(x - GIENG.x, y - GIENG.y) - GIENG.r);
  for (const v of VUON) { if (y < v.y0 - 1 || y > v.y1 + 1) continue; for (const h of v.hang) if (Math.abs(h - x) < 1) d = Math.min(d, Math.hypot(h - x, Math.max(v.y0 - y, 0, y - v.y1)) - v.goc - .06); }
  return d;
}
// Người đi bộ: hàng rào thấp chỉ chặn khi chân còn thấp hơn đỉnh rào. Ngoài rào nam có một dải cỏ để đáp xuống, đi vòng qua cổng là vào lại.
const C_ = CHUONG, NGOAI = 3.6, VAT_NGUOI = [...VATCAN.filter(o => !O_RAO.includes(o)), hop(2.9, -19.83, 7.7, -19.67) /* bảng hiệu cạnh cổng */, hop(C_.x1 - 1.75, C_.y0 + .35, C_.x1 - .2, C_.y1 - .35)];
export const RAO = [[DAT.x0, -20.6, -2.4, -19.55, .82], [2.4, -20.6, DAT.x1, -19.55, .82], [C_.x0, C_.y0, C_.x1, C_.y0, .62], [C_.x0, C_.y1, C_.x1, C_.y1, .62], [C_.x0, C_.y0, C_.x0, C_.y1, .62], [C_.x1, C_.y0, C_.x1, C_.y1, .62]].map(([a, b, c, d, cao]) => ({ ...hop(a, b, c, d), cao }));
export const cachRao = (x, y, z = 0) => RAO.reduce((d, r) => z > r.cao - .05 ? d : Math.min(d, cachHop(r, x, y)), 1e9);
export const cachNguoi = (x, y, z = 0) => Math.min(cach(VAT_NGUOI, DAT.y0 - NGOAI, x, y), cachRao(x, y, z));
// độ cao chỗ đặt chân: đỉnh rào nếu đang ở ngay trên rào, còn lại là mặt đất
export const sanNguoi = (x, y, z = 1e9) => RAO.reduce((h, r) => z > r.cao - .05 && cachHop(r, x, y) < .12 ? Math.max(h, r.cao) : h, 0);
let luoi;
function taoLuoi() { luoi = new Float32Array(NX * NY); for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const d = cachVat(DAT.x0 + (i + .5) * O, DAT.y0 + (j + .5) * O); luoi[j * NX + i] = d < HO ? 0 : d < .8 ? 1.6 : 1; } }
// tranh: các robot đang đứng yên, phải đi vòng cách ra CACH mét (đang đứng gần hơn thì giữ nguyên khoảng cách đó)
const CACH = .8, toaDo = k => [DAT.x0 + (k % NX + .5) * O, DAT.y0 + (((k / NX) | 0) + .5) * O];
const vungRobot = (a, tranh) => tranh.map(r => ({ x: r.x, y: r.y, r: Math.min(CACH, Math.hypot(r.x - a.x, r.y - a.y) - .06) }));
// chỗ đứng gần nhất để nhường đường: cách đường đi của robot kia và cách các robot khác
export function choNhuong(b, duong, khac) {
  if (!luoi) taoLuoi(); const V = vungRobot(b, khac), i0 = Math.floor((b.x - DAT.x0) / O), j0 = Math.floor((b.y - DAT.y0) / O), s = j0 * NX + i0, da = new Uint8Array(NX * NY), hang = [s]; da[s] = 1;
  for (let q = 0; q < hang.length; q++) { const k = hang[q], [x, y] = toaDo(k); if (luoi[k] && duong.every(p => Math.hypot(p.x - x, p.y - y) > .98) && khac.every(r => Math.hypot(r.x - x, r.y - y) > 1.15)) return { x, y };
    for (const d of [1, -1, NX, -NX]) { const n = k + d; if (n < 0 || n >= NX * NY || da[n] || (Math.abs(d) === 1 && ((n / NX) | 0) !== ((k / NX) | 0))) continue; const [u, v] = toaDo(n); if (!luoi[n] && Math.hypot(u - b.x, v - b.y) > .5) continue; if (V.some(r => Math.hypot(r.x - u, r.y - v) < r.r)) continue; da[n] = 1; hang.push(n); } }
  return null;
}
export function timDuong(a, b, tranh = []) {
  if (!luoi) taoLuoi(); const V = vungRobot(a, tranh), vuong = (x, y) => V.some(r => Math.hypot(r.x - x, r.y - y) < r.r);
  const cell = p => { let i = Math.min(NX - 1, Math.max(0, Math.floor((p.x - DAT.x0) / O))), j = Math.min(NY - 1, Math.max(0, Math.floor((p.y - DAT.y0) / O))); if (luoi[j * NX + i]) return j * NX + i; let best = -1, bd = 1e9; for (let dj = -8; dj <= 8; dj++) for (let di = -8; di <= 8; di++) { const k = (j + dj) * NX + i + di; if (i + di < 0 || i + di >= NX || j + dj < 0 || j + dj >= NY || !luoi[k]) continue; const d = di * di + dj * dj; if (d < bd) { bd = d; best = k; } } return best; };
  const s = cell(a), g = cell(b); if (s < 0 || g < 0) return null;
  const G = new Float32Array(NX * NY).fill(1e9), from = new Int32Array(NX * NY).fill(-1), heap = [[0, s]]; G[s] = 0; const gi = g % NX, gj = (g / NX) | 0;
  const push = e => { let i = heap.push(e) - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= e[0]) break; heap[i] = heap[p]; i = p; } heap[i] = e; };
  const pop = () => { const t = heap[0], e = heap.pop(); if (heap.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= e[0]) break; heap[i] = heap[c]; i = c; } heap[i] = e; } return t; };
  while (heap.length) { const [, k] = pop(); if (k === g) break; const i = k % NX, j = (k / NX) | 0; for (const [di, dj, w] of [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [1, -1, 1.414], [-1, 1, 1.414], [-1, -1, 1.414]]) { const x = i + di, y = j + dj; if (x < 0 || y < 0 || x >= NX || y >= NY) continue; const n = y * NX + x; if (!luoi[n] || (V.length && vuong(...toaDo(n)))) continue; const c = G[k] + w * luoi[n]; if (c < G[n] - 1e-4) { G[n] = c; from[n] = k; push([c + Math.hypot(gi - x, gj - y), n]); } } }
  if (from[g] < 0 && g !== s) return null;
  const P = []; for (let k = g; k >= 0; k = from[k]) P.unshift({ x: DAT.x0 + (k % NX + .5) * O, y: DAT.y0 + (((k / NX) | 0) + .5) * O });
  P[0] = { x: a.x, y: a.y }; P[P.length - 1] = cachVat(b.x, b.y) >= .36 ? { x: b.x, y: b.y } : P.at(-1);
  const thong = (p, q) => { const n = Math.ceil(Math.hypot(q.x - p.x, q.y - p.y) / .1); for (let i = 1; i < n; i++) if (cachVat(p.x + (q.x - p.x) * i / n, p.y + (q.y - p.y) * i / n) < HO + .02 || vuong(p.x + (q.x - p.x) * i / n, p.y + (q.y - p.y) * i / n)) return false; return true; };
  const R = [P[0]]; let i = 0; while (i < P.length - 1) { let j = P.length - 1; while (j > i + 1 && !thong(P[i], P[j])) j -= Math.max(1, Math.round((j - i) * .12)); R.push(P[j]); i = j; } return R;
}
