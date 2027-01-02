// Luật gặp nhau: các phòng trong làng, ai đọc được chữ của ai, ai nghe được tiếng của ai.
// Trình duyệt và máy chủ dùng chung tệp này, nên luật chỉ viết một lần. Máy chủ là bên quyết định cuối.
import * as BD from '../ban_do.js';
const { PHO, NHA_TAM, GIAN_LUA, QUA, XUONG, THI_NGHIEM } = BD;
const P = (id, ten, a, le = 0) => ({ id, ten, x0: a.x0 - le, x1: a.x1 + le, y0: a.y0 - le, y1: a.y1 + le });
export const PHONG = [
  P('lab', 'Lab in 3D', PHO.lab), P('ftc', 'Sân FTC', PHO.ftc, .9), P('fanroc', 'Sân FANROC', PHO.fanroc, .9),
  { ...P('go', 'Xưởng gỗ', PHO.go, 1.5), vo: true }, { ...P('dientu', 'Xưởng điện tử', PHO.dientu, 1.5), vo: true }, // vo: nhà mới có vỏ, chưa vào được ...(PHO.baotang ? [P('baotang', 'Bảo tàng khoa học', PHO.baotang, 1.5)] : []),
  P('tam', 'Nhà tằm', NHA_TAM), P('lua', 'Gian Blue Silk', { ...GIAN_LUA, y0: GIAN_LUA.y0 - 1.6 }), P('qua', 'Quầy lưu niệm', { ...QUA, y0: QUA.y0 - 2.2 }),
  P('xuong_trong', 'Bên trong Xưởng Maker', XUONG), P('xuong', 'Trước Xưởng Maker', { ...XUONG, y0: XUONG.y0 - 2.6 }), P('san', 'Sân làng', { x0: -4, x1: 4, y0: -4, y1: 4 }),
  ...(THI_NGHIEM?.tram ?? []).map(t => P('tn_' + t.id, t.ten, t, 1.3)),
];
export const LUAT = {
  xaMic: 6,        // mét: trong cùng phòng, gần hơn mức này mới nghe tiếng nhau
  xaChu: 5,        // mét: ngoài đường, gần hơn mức này mới nhắn được cho nhau
  noiCungLuc: 3,   // mỗi người nghe tối đa chừng này bạn nói cùng lúc
  lang: 60,        // số bạn tối đa trong một bản làng; đông hơn thì mở bản làng thứ hai
  gan: 25, nhin: 40, // mét và số bạn được cập nhật vị trí đều tay; xa hơn thì mỗi giây một lần
  nhip: 8,         // số lần cập nhật vị trí mỗi giây
};
export const phongCua = (x, y) => PHONG.find(p => x >= p.x0 && x <= p.x1 && y >= p.y0 && y <= p.y1) ?? null;
// a, b: { x, y, p } với p là phòng đang đứng
export const ngheMic = (a, b) => !!a.p && a.p === b.p && Math.hypot(a.x - b.x, a.y - b.y) <= LUAT.xaMic;
export const docChu = (a, b) => a.p ? a.p === b.p : !b.p && Math.hypot(a.x - b.x, a.y - b.y) <= LUAT.xaChu;
