// Ngôi làng chung: giữ vị trí các bạn, chuyển chữ và tiếng cho đúng người đứng gần. Không biết gì về web hay đăng nhập.
import { appendFile } from 'node:fs/promises';
import { LUAT, phongCua, ngheMic, docChu } from '../../sim/nong_trai/gap/phong.js';
import { dongGoi } from './ws.mjs';
const J = o => JSON.stringify(o), kep = (v, a) => Math.max(-a, Math.min(a, v));
// che liên kết và dãy số dài (số điện thoại) để các em không trao đổi cách liên lạc ra ngoài làng
export const loc = s => String(s).replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e]/g, ' ').replace(/\S*(https?:|www\.|\.(com|vn|net|org|me|gg|io))\S*/gi, '(liên kết đã ẩn)').replace(/(\d[\s.\-]*){8,}/g, '(số đã ẩn) ').trim().slice(0, 200);
class Xo { constructor(moi, giay) { this.m = moi; this.g = giay; this.c = moi; this.t = Date.now(); } lay() { const n = Date.now(); this.c = Math.min(this.m, this.c + (n - this.t) / 1000 * this.g); this.t = n; if (this.c < 1) return false; this.c--; return true; } }
// mic: 'co-lon' chỉ mở khi có thầy cô trong làng, 'luon' luôn mở, 'tat' tắt hẳn
export function taoLang({ mic = 'co-lon', baoCao = '', luat = LUAT } = {}) {
  const lang = new Map(); let soId = 1, dem = { ra: 0, tin: 0, tieng: 0 };
  const gui = (n, g) => { if (n.c.cho < 1 << 20) { n.c.guiSan(g); dem.ra += g.length; dem.tin++; } else n.c.ngat(1013); };
  const het = (L, o, tru) => { const g = dongGoi(J(o)); for (const n of L.nguoi.values()) if (n !== tru) gui(n, g); };
  const the = n => ({ id: n.id, ten: n.ten, vai: n.vai, d: n.d, x: n.x, y: n.y });
  const moMic = L => mic === 'luon' || (L.kin && mic !== 'tat') || (mic === 'co-lon' && [...L.nguoi.values()].some(n => n.vai === 'lon'));
  const soatMic = L => { const m = moMic(L); if (m !== L.mic) { L.mic = m; het(L, { t: 'mic', mo: m }); } };
  function vao(c, ai, { d = '', so } = {}) {
    for (const L of lang.values()) for (const n of L.nguoi.values()) if (n.tk === ai.tk) { n.c.gui(J({ t: 'loi', ly: 'Tài khoản này vừa vào làng ở máy khác.' })); n.c.ngat(4001); }
    // người vào bằng mã phòng ở làng riêng (kin), không lẫn với học sinh có tài khoản
    const kin = !!ai.kin, hop = l => l.kin === kin && l.nguoi.size < luat.lang; let L = so && lang.get(so); if (!L || !hop(L)) L = [...lang.values()].find(hop); if (!L) { let k = 1; while (lang.has(k)) k++; lang.set(k, L = { so: k, kin, nguoi: new Map(), mic: false, nhip: 0 }); }
    while (L.nguoi.has(soId)) soId = soId % 65535 + 1; const id = soId; soId = soId % 65535 + 1;
    const n = { c, id, tk: ai.tk, ten: ai.ten, vai: ai.vai, d: String(d).replace(/\D/g, '').slice(0, 20), x: 0, y: -6, th: 64, co: 0, doi: true, p: null, L, nghe: new Map(), tamTat: false, xChu: new Xo(5, .8), xTieng: new Xo(40, 20), xVi: new Xo(30, 15), xKhac: new Xo(10, 1), gan: [] };
    c.gui(J({ t: 'chao', id, ten: n.ten, vai: n.vai, lang: L.so, mic: L.mic, nguoi: [...L.nguoi.values()].map(the) })); het(L, { t: 'them', ...the(n) }); L.nguoi.set(id, n); for (const m of L.nguoi.values()) m.doi = true; soatMic(L);
    c.dong = () => { if (L.nguoi.get(id) !== n) return; L.nguoi.delete(id); het(L, { t: 'bot', id }); soatMic(L); if (!L.nguoi.size) lang.delete(L.so); };
    c.nhan = (m, nhi) => nhi ? nhiPhan(n, m) : chu(n, m); return n;
  }
  function nhiPhan(n, m) {
    if (m[0] === 1 && m.length === 7) { if (!n.xVi.lay()) return; n.x = kep(m.readInt16LE(1) / 100, 200); n.y = kep(m.readInt16LE(3) / 100, 200); n.th = m[5]; n.co = m[6]; n.p = phongCua(n.x, n.y)?.id ?? null; n.doi = true; }
    else if (m[0] === 2 && m.length > 3 && m.length < 700) { const L = n.L; if (!L.mic || n.tamTat || !n.p || !n.xTieng.lay()) return; const t = Date.now(); let g; for (const b of L.nguoi.values()) { if (b === n || !ngheMic(n, b) || b.chan?.has(n.id)) continue; for (const [k, v] of b.nghe) if (t - v > 400) b.nghe.delete(k); if (!b.nghe.has(n.id) && b.nghe.size >= luat.noiCungLuc) continue; b.nghe.set(n.id, t); if (b.c.cho > 65536) continue; if (!g) { const o = Buffer.allocUnsafe(m.length + 2); o[0] = 2; o.writeUInt16LE(n.id, 1); m.copy(o, 3, 1); g = dongGoi(o); } gui(b, g); dem.tieng++; } }
  }
  function chu(n, s) {
    let m; try { m = JSON.parse(s); } catch { return; } const L = n.L, kia = L.nguoi.get(m?.id);
    if (m?.t === 'noi') { const c = loc(m.c ?? ''); if (!c) return; if (!n.xChu.lay()) return n.c.gui(J({ t: 'nhac', c: 'Chậm lại một chút rồi nhắn tiếp nhé.' })); const g = dongGoi(J({ t: 'noi', id: n.id, c })); let k = 0; for (const b of L.nguoi.values()) if (b === n || (docChu(n, b) && !b.chan?.has(n.id))) { gui(b, g); if (b !== n) k++; (b.gan.push([n.ten, c]), b.gan.length > 20) && b.gan.shift(); } if (!k) n.c.gui(J({ t: 'nhac', c: 'Chưa có bạn nào đứng gần để đọc.' })); return; }
    if (!n.xKhac.lay()) return;
    if (m?.t === 'dang') { n.d = String(m.d).replace(/\D/g, '').slice(0, 20); het(L, { t: 'dang', id: n.id, d: n.d }, n); }
    else if (m?.t === 'chan' && kia) (n.chan ??= new Set())[m.bat ? 'add' : 'delete'](m.id);
    else if (m?.t === 'bao' && kia) { const o = { luc: new Date().toISOString(), lang: L.so, phong: n.p, nguoiBao: n.tk, biBao: kia.tk, tinGanDay: n.gan }; if (baoCao) appendFile(baoCao, J(o) + '\n').catch(console.error); for (const b of L.nguoi.values()) if (b.vai === 'lon') b.c.gui(J({ t: 'bao', tu: n.ten, ve: kia.ten, id: kia.id, phong: n.p })); n.c.gui(J({ t: 'nhac', c: 'Đã báo thầy cô.' })); }
    else if (n.vai === 'lon' && kia && kia.vai !== 'lon') { if (m.t === 'tat') { kia.tamTat = !!m.bat; kia.c.gui(J({ t: 'tat', bat: kia.tamTat })); } else if (m.t === 'moi_ra') { kia.c.gui(J({ t: 'loi', ly: 'Thầy cô mời em ra khỏi làng lúc này.' })); kia.c.ngat(4003); } }
  }
  // mỗi nhịp gửi cho từng bạn: người ở gần vừa di chuyển; người ở xa thì mỗi giây một lần; ai đứng yên thì không tốn gì
  function nhip() { for (const L of lang.values()) { L.nhip++; const xaToi = L.nhip % luat.nhip === 0, DS = [...L.nguoi.values()], moi = DS.filter(n => n.doi), lau = xaToi ? DS.filter(n => n.doiXa || n.doi) : []; for (const n of moi) { const b = n.b ??= Buffer.allocUnsafe(8); b.writeUInt16LE(n.id, 0); b.writeInt16LE(Math.round(n.x * 100), 2); b.writeInt16LE(Math.round(n.y * 100), 4); b[6] = n.th; b[7] = n.co; n.doi = false; n.doiXa = true; } if (!moi.length && !lau.length) continue;
    for (const b of DS) { if (b.c.cho > 65536) continue; let k = []; for (const n of moi) if (n !== b) { const d = Math.hypot(n.x - b.x, n.y - b.y); if (d < luat.gan) k.push([d, n]); } if (k.length > luat.nhin) k = k.sort((p, q) => p[0] - q[0]).slice(0, luat.nhin); const co = new Set(k.map(q => q[1])); for (const n of lau) if (n !== b && !co.has(n)) k.push([0, n]); if (!k.length) continue; const o = Buffer.allocUnsafe(1 + k.length * 8); o[0] = 1; k.forEach(([, n], i) => n.b.copy(o, 1 + i * 8)); gui(b, dongGoi(o)); } if (xaToi) for (const n of DS) n.doiXa = false; } }
  const h1 = setInterval(nhip, 1000 / luat.nhip), h2 = setInterval(() => { for (const L of lang.values()) for (const n of L.nguoi.values()) { if (!n.c.song) { n.c.ngat(1001); continue; } n.c.song = false; n.c.ping(); } }, 25000);
  return { vao, lang, dem, dong() { clearInterval(h1); clearInterval(h2); for (const L of lang.values()) for (const n of L.nguoi.values()) n.c.ngat(1001); } };
}
