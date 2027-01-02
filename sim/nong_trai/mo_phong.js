// Bộ máy mô phỏng: robot chạy xích (động học, chặn va chạm với vật cản và với nhau), lệnh theo tên, chương trình khối, nhiệm vụ.
// Lệnh ở đây trùng tên với lệnh trên topic /task của ROS 2, nên khối kéo thả, Python và C++ điều khiển cùng một thứ.
import { DIEM, TRAM, VATCAN, NHA_TAM, U_PHAN, timDuong, choNhuong, cachVat, cayCua, VUON } from './ban_do.js';
import { NGHI, NGHI_F, KHOP } from './robot.js';
export const VMAX = .4, WMAX = 1.2, BK = .3, LAI = 3, THAN_R = .68, DUNG_R = 1.1; // hai robot không bao giờ gần nhau hơn THAN_R; tự dừng khi có robot phía trước trong DUNG_R; m/s như docs/SIMULATION.md; rad/s; bán kính va chạm (m)
const kep = (v, a, b) => Math.min(b, Math.max(a, v)), goc = a => Math.atan2(Math.sin(a), Math.cos(a)), em = s => s * s * (3 - 2 * s);
export class Loi extends Error {}

export class Robot {
  constructor(tg, i, ten, x, y, th = 0, full = false) { Object.assign(this, { tg, i, ten, full, nghi: full ? NGHI_F : NGHI, dau0: { x, y, th } }); this.lamLai(); }
  lamLai() { const d = this.dau0; Object.assign(this, { x: d.x, y: d.y, th: d.th, v: 0, w: 0, qL: 0, qR: 0, la: 0, sau: 0, hoa: 0, pin: 86, viec: '', dang: null, cmd: null, cmdT: -9, va: 0, sac: false, vet: [], phu: null, ban: false, tay: false, phim: { v: 0, w: 0 }, lv: 0, lw: 0, bi: null, biLuc: -9, biTu: 0, tayLuc: -9, choLuc: -9, choTu: 0, diLuc: -9, duong: null, doan: 1, dich: null }); this.pose = { ...this.nghi }; this.dem = { la: 0, sau: 0, hoa: 0, nong: 0, tuot: new Set(), di: 0, cham: 0 }; this.khopDat = null; }
  // chuyển động một nhịp, chặn khi chạm vật cản
  chay(v, w, dt, k = this.tg.nhanh) { v = kep(v, -VMAX, VMAX) * k; w = kep(w, -WMAX, WMAX) * k; if (v) { const r = this.vuong(v, dt); if (r) { const t = this.tg.t; if (t - this.biLuc > .3 || this.bi !== r) this.biTu = t; this.bi = r; this.biLuc = t; v = 0; } } const th = this.th + w * dt, x = this.x + v * Math.cos(th) * dt, y = this.y + v * Math.sin(th) * dt; this.th = goc(th); if (cachVat(x, y) < BK - (this.sac || this.vaoTram ? .1 : 0) && cachVat(x, y) < cachVat(this.x, this.y)) { if (!this.cham) this.dem.cham++; this.cham = true; this.v = 0; } else { if (Math.abs(v) > 0) this.cham = false; this.x = x; this.y = y; this.v = v; this.dem.di += Math.abs(v) * dt; if (v) this.diLuc = this.tg.t; } this.w = w; const s = .222; this.qL += (this.v - w * s) * dt * 1000; this.qR += (this.v + w * s) * dt * 1000; this.pin = Math.max(5, this.pin - (Math.abs(this.v) + .1) * dt * .004); if (Math.abs(this.v) > .02) this.sac = false; }
  // robot nào đang chắn hướng đi: chạm thân thì luôn chặn; robot tự chạy còn dừng từ xa
  vuong(v, dt) { const c = Math.cos(this.th) * Math.sign(v), s = Math.sin(this.th) * Math.sign(v), b = Math.abs(v) * dt; for (const r of this.tg.robot) { if (r === this) continue; const x = r.x - this.x, y = r.y - this.y, d = Math.hypot(x, y); if (d > DUNG_R + .3) continue; const t = x * c + y * s; if (t <= 0) continue; if (Math.hypot(x - c * b, y - s * b) < THAN_R) return r; if (this.tg.lai !== this.i && !this.vaoTram && d < DUNG_R && Math.abs(x * s - y * c) < .64) return r; } return null; }
  // đã phải đứng chờ robot khác bao lâu (giây); 0 là không chờ
  ket() { return this.bi && this.tg.t - this.biLuc < .25 ? this.tg.t - this.biTu : 0; }
  noi() { return this.ket() > .25 ? 'dừng chờ ' + this.bi.ten : this.viec; }
  // các điểm robot này sắp đi qua
  sapQua() { const P = [{ x: this.x, y: this.y }], them = (x, y) => { const a = P.at(-1), n = Math.ceil(Math.hypot(x - a.x, y - a.y) / .3); for (let i = 1; i <= n && P.length < 60; i++) P.push({ x: a.x + (x - a.x) * i / n, y: a.y + (y - a.y) * i / n }); }; if (this.duong) for (const p of this.duong.slice(this.doan)) them(p.x, p.y); else for (let i = 1; i < 14; i++) { const x = this.x + Math.cos(this.th) * i * .3, y = this.y + Math.sin(this.th) * i * .3; if (cachVat(x, y) < BK) break; them(x, y); } return P; }
  // tự né sang chỗ trống, chờ robot kia đi qua rồi làm việc tiếp
  *nhuong(a) { this.mon = null; this.duong = null; this.viec = 'nhường đường'; const khac = this.tg.robot.filter(r => r !== this), c = choNhuong(this, a.sapQua(), khac); if (c) { try { yield* this.di_toi(c); } catch (e) { if (!(e instanceof Loi)) throw e; } } const t0 = this.tg.t; while (this.tg.t - t0 < 20 && (this.tg.t - t0 < 1.5 || (Math.hypot(a.x - this.x, a.y - this.y) < 2.4 && this.tg.t - (a.diLuc ?? -9) < 6))) { this.v = this.w = 0; yield; } }
  nhuongDuoc() { return this.i > 0 && this.i !== this.tg.lai && this.nen && !this.sac && !this.vaoTram && this.tg.t - this.tayLuc > .1 && this.viec !== 'nhường đường'; }
  // --- người lái bằng phím: chạy nhanh gấp LAI lần robot thật cho đỡ lâu, vẫn chặn va chạm ---
  buocLai(dt) {
    if (this.phu) { try { if (this.phu.next(this.ban ? dt * 2 : dt).done) this.xongViec(); } catch (e) { if (!(e instanceof Loi)) throw e; this.xongViec(); this.phu = this.ve_nghi(); } }
    const p = this.ban ? { v: 0, w: 0 } : this.phim; this.lv += kep(p.v * VMAX * LAI - this.lv, -3 * dt, 3 * dt); this.lw += kep(p.w * 1.5 - this.lw, -8 * dt, 8 * dt);
    const t = TRAM.find(t => Math.abs(this.x - t.x) < .35 && Math.abs(this.y - t.y) < 1.7), dx = this.lv * Math.cos(this.th) * dt, dy = this.lv * Math.sin(this.th) * dt; this.vaoTram = !!t;
    this.chay(this.lv / LAI, this.lw / LAI, dt, LAI); if (this.ket()) { this.lv = 0; return; }
    if (this.cham && this.lv) { const k = [[this.x + dx, this.y], [this.x, this.y + dy]].find(([x, y]) => cachVat(x, y) >= BK && !this.tg.robot.some(r => r !== this && Math.hypot(r.x - x, r.y - y) < THAN_R)); if (k) [this.x, this.y] = k; else this.lv = 0; } // trượt dọc theo vật cản
    if (t && !this.lv && Math.hypot(this.x - t.x, this.y - t.y) < .25 && Math.abs(goc(this.th + Math.PI / 2)) < .3) this.sac = true;
  }
  xongViec() { this.phu = null; this.ban = false; this.mon = null; this.viec = 'bạn đang lái'; }
  // việc làm được ở chỗ đang đứng, hoặc null
  viecGan() { const V = this.tg.cay; return DK.thay_sau.f(this) ? 'bat_sau' : this.la && DK.nong_doi.f(this) ? 'cho_tam_an' : this.gan(V.vuon.dau.cay, 1.25, c => V.conLa(c) > 14) ? 'hai_la' : DK.thay_hoa_tan.f(this) ? 'tia_hoa' : !V.muaTet && this.gan([...V.vuon.dao.cay, ...V.vuon.mai.cay], 1.9, c => V.conLa(c) > c.la.length * .25) ? 'tuot_la' : this.full && this.gan([...V.vuon.dao.cay, ...V.vuon.mai.cay], 2.2) ? 'kham_cay' : this.hoa && Math.hypot(this.x - (U_PHAN.x0 + U_PHAN.x1) / 2, this.y - 14.5) < 2.6 ? 'do_phan' : null; }
  lamViec() { const op = this.ban ? null : this.viecGan(); if (!op) return; this.phu = this[op](); this.ban = true; this.viec = LENH[op].noi(); }
  // --- lệnh di chuyển (generator: mỗi nhịp nhận dt) ---
  *huongToi(a) { for (;;) { const e = goc(a - this.th); if (Math.abs(e) < .012) { this.th = goc(a); break; } this.chay(0, kep(e * 3, -1, 1) + Math.sign(e) * .08, yield); } this.v = this.w = 0; }
  *toi(p) { let ket = 0; for (;;) { const dx = p.x - this.x, dy = p.y - this.y, d = Math.hypot(dx, dy); if (d < .05) break; if (this.ket() > 2) return true; const e = goc(Math.atan2(dy, dx) - this.th), dt = yield; if (Math.abs(e) > .5) { this.cham = false; this.chay(0, Math.sign(e) * .9, dt); } else this.chay(Math.min(VMAX, d * 1.6 + .06) * Math.cos(e), e * 2.4, dt); if (this.cham && (ket += dt) > 2) throw new Loi('bị vật cản chặn đường'); } this.v = this.w = 0; }
  // đứng chờ quá lâu thì bỏ
  cho() { if (this.tg.t - this.choLuc > 4) this.choTu = this.tg.t; this.choLuc = this.tg.t; return this.tg.t - this.choTu > 40; }
  *di_toi(ten) { const d = typeof ten === 'object' ? ten : DIEM[ten]; if (!d) throw new Loi(`không có địa điểm “${ten}”`); if (this.sac) yield* this.di_thang(1.6); this.dich = ten; const khac = f => this.tg.robot.filter(r => r !== this && f(r)), dung = r => this.tg.t - r.diLuc > 1; let P = timDuong(this, d, khac(dung)) ?? timDuong(this, d); if (!P) throw new Loi('không tìm được đường'); this.duong = P; this.doan = 1;
    while (this.doan < P.length) { if (yield* this.toi(P[this.doan])) { const Q = timDuong(this, d, khac(() => true)); this.biTu = this.tg.t; if (Q) { this.duong = P = Q; this.doan = 1; } else if ((yield, this.cho())) throw new Loi('robot khác đang chắn đường'); } else this.doan++; } this.duong = null; if (d.t !== undefined) yield* this.huongToi(d.t); }
  *di_thang(m) { let con = Math.abs(+m || 0), t = 0; const s = Math.sign(+m || 0); while (con > .002) { const dt = yield, x = this.x, y = this.y; this.chay(s * Math.min(VMAX, con * 2 + .04), 0, dt); con -= Math.hypot(this.x - x, this.y - y); if (this.cham && (t += dt) > .6) throw new Loi('chạm vật cản, dừng lại'); if (this.ket() > 40) throw new Loi('robot khác đang chắn đường'); } this.v = 0; }
  *quay(do_) { let con = (+do_ || 0) * Math.PI / 180; while (Math.abs(con) > .004) { const dt = yield, w = kep(con * 3, -1, 1), a = this.th; this.chay(0, w, dt); const d = goc(this.th - a); con -= d; if (Math.sign(con) !== Math.sign(w)) break; } this.w = 0; }
  *doi(s) { let t = +s || 0; while (t > 0) t -= (yield) * this.tg.nhanh; }
  // --- tay máy ---
  *toiDang(p, T) { const a = { ...this.pose }; let t = 0; while (t < T) { t += (yield) * this.tg.nhanh; this.tayLuc = this.tg.t; const s = em(Math.min(1, t / T)); for (const k in p) this.pose[k] = a[k] + (p[k] - a[k]) * s; } }
  *kichBan(ten, xoay, { t0 = .5, t1 = 99, ve = 99, sk = [] } = {}) { // chạy động tác đã mô phỏng trên bản vẽ, cộng thêm góc xoay cột về phía cây
    const S = this.tg.dongTac[ten].filter(q => q[0] >= t0 && q[0] < t1), het = Math.max(...S.map(q => q[0] + q[1])), dau = { ...this.pose }, last = {}; let t = t0; const seg = S.map(q => ({ a: q[0], b: q[0] + q[1], k: q[2], to: q[3] })), xc = this.pose.xoay_cot;
    while (t < het) { const truoc = t; this.tayLuc = this.tg.t; t = Math.min(het, t + (yield) * 1.5 * this.tg.nhanh); for (const s of seg) { if (t < s.a || s.xong) continue; if (s.tu === undefined) s.tu = last[s.k] ?? dau[s.k]; const f = em(Math.min(1, (t - s.a) / (s.b - s.a))), v = s.tu + (s.to - s.tu) * f; if (s.k !== 'xoay_cot') this.pose[s.k] = v; last[s.k] = v; if (t >= s.b) s.xong = true; } this.pose.xoay_cot = t < t0 + 1.8 ? xc + (xoay - xc) * em((t - t0) / 1.8) : t < ve ? xoay : xoay * (1 - em(Math.min(1, (t - ve) / 1.2))); for (const [k, f] of sk) if (truoc < k && t >= k) f(); }
  }
  *ve_nghi() { this.mon = null; yield* this.toiDang({ ...this.nghi }, this.full ? 1.6 : 1.1); }
  gan(ds, tam, loc = () => true) { let b = null, bd = tam; for (const o of ds) { if (!loc(o)) continue; const d = Math.hypot(o.x - this.x, o.y - this.y); if (d < bd) { bd = d; b = o; } } return b; }
  gocToi(o) { return kep(goc(Math.atan2(o.y - this.y, o.x - this.x) - this.th) * 180 / Math.PI, -175, 175); }
  // --- việc nhà nông ---
  *hai_la() { const V = this.tg.cay, c = this.gan(V.vuon.dau.cay, 1.25, c => V.conLa(c) > 14); if (!c) throw new Loi('ở đây không có cây dâu còn lá'); const x = this.gocToi(c); this.nhin = c; yield* this.kichBan('hai_la', x, { ve: 10, sk: [[8, () => { V.haiLa(c, 6); this.mon = 'la'; }], [10.6, () => { this.mon = null; this.la++; this.dem.la++; }]] }); yield* this.ve_nghi(); }
  *bat_sau() { const V = this.tg.cay, s = this.gan(V.sau, 1.35, s => s.con); if (!s) throw new Loi('không thấy con sâu nào ở gần'); const x = this.gocToi(s); this.nhin = s; yield* this.kichBan('bat_sau', x, { t1: 8.5, ve: 5, sk: [[4.4, () => { V.batSau(s); this.mon = 'sau'; }], [7.9, () => { this.mon = null; this.sau++; this.dem.sau++; }]] }); yield* this.ve_nghi(); }
  *vuon_tay(x, cao, giua) { const h = kep(470 + (cao - .95) * 1000, 20, 480), T = s => ({ [`${s}.shoulder_pan`]: 0, [`${s}.shoulder_lift`]: 60, [`${s}.elbow_flex`]: 10, [`${s}.wrist_flex`]: -15, [`${s}.wrist_roll`]: 0 }); yield* this.toiDang({ xoay_cot: x, nang: h, cui_dau: 24 }, 1.6); yield* this.toiDang({ ...T('tay_phai'), ...T('tay_trai'), 'tay_phai.gripper': 45, 'tay_trai.gripper': 40 }, 1.2); yield* this.toiDang({ 'tay_phai.gripper': 0, 'tay_trai.gripper': 5 }, .6); giua(); yield* this.toiDang({ 'tay_phai.shoulder_lift': -30, 'tay_phai.elbow_flex': 75, 'tay_phai.wrist_flex': -60, 'tay_trai.shoulder_lift': -30, 'tay_trai.elbow_flex': 75, 'tay_trai.wrist_flex': -60 }, 1); }
  *cho_tam_an() { const n = this.gan(this.tg.nha.nong, 1.7, o => !o.no && Math.abs(o.y - this.y) < 1.7 && trongNha(this)); if (!n) throw new Loi(trongNha(this) ? 'nong tằm ở gần đều đã có lá' : 'phải vào nhà tằm mới cho tằm ăn được'); if (!this.la) throw new Loi('giỏ hết lá dâu'); this.mon = 'la'; yield* this.vuon_tay(this.gocToi(n), n.z + .12, () => { this.mon = null; this.la--; this.dem.nong++; this.tg.nha.dat(n, true); }); yield* this.ve_nghi(); }
  *tia_hoa() { const V = this.tg.cay, c = this.gan(V.vuon.hong.cay, 1.2, c => c.tan.length); if (!c) throw new Loi('không thấy bông hồng tàn ở gần'); yield* this.vuon_tay(this.gocToi(c), .6, () => { const k = V.tiaHoa(c); this.hoa += k; this.dem.hoa += k; }); yield* this.ve_nghi(); }
  *tuot_la() { const V = this.tg.cay; if (V.muaTet) throw new Loi('cây đang nở hoa, chuyển sang “Tháng Chạp” rồi mới tuốt lá'); const c = this.gan([...V.vuon.dao.cay, ...V.vuon.mai.cay], 1.9, c => V.conLa(c) > c.la.length * .25); if (!c) throw new Loi('không có cây đào, mai còn lá ở gần'); yield* this.kichBan('hai_la', this.gocToi(c), { ve: 10, sk: [7.4, 8, 8.6, 9.2].map(t => [t, () => V.haiLa(c, Math.ceil(c.la.length * .2))]) }); this.dem.tuot.add(c.id); yield* this.ve_nghi(); }
  *kham_cay() { const V = this.tg.cay, c = this.gan([...V.vuon.dao.cay, ...V.vuon.mai.cay, ...V.vuon.dau.cay], 2.2), x = c ? this.gocToi(c) : 0; yield* this.toiDang({ xoay_cot: x, nang: 330, cui_dau: 30 }, 2); yield* this.toiDang({ xoay_dau: 25 }, .7); yield* this.toiDang({ xoay_dau: -25 }, 1.1); yield* this.toiDang({ xoay_dau: 0, nang: 690, cui_dau: -6 }, 2.2); yield* this.toiDang({ xoay_cot: x * .6 }, .8); yield* this.ve_nghi(); } // cúi soi gốc rồi vươn lên soi ngọn
  *do_phan() { if (Math.hypot(this.x - (U_PHAN.x0 + U_PHAN.x1) / 2, this.y - 14.5) > 2.6) throw new Loi('phải đứng cạnh chỗ ủ phân'); yield* this.toiDang({ xoay_cot: 0, cui_dau: 30 }, 1.2); this.hoa = 0; yield* this.ve_nghi(); }
  *ve_tram() { const t = this.gan(TRAM, 1e9, t => !this.tg.robot.some(r => r !== this && Math.hypot(r.x - t.x, r.y - t.y) < 1)); if (!t) throw new Loi('cả hai trạm đều bận'); yield* this.ve_nghi(); yield* this.di_toi({ x: t.x, y: t.y - 1.6, t: -Math.PI / 2 }); this.vaoTram = true; try { yield* this.di_thang(-1.6); } finally { this.vaoTram = false; } this.sac = true; }
  // chạy một lệnh dạng chữ: "di_toi luong_dau_3", "di_thang 1.5", "hai_la"
  lenh(op, v) { if (!LENH[op]) throw new Loi(`không hiểu lệnh “${op}”`); return this[op](v); }
  // chạy chương trình đọc từ khối; trả về true khi gặp khối “dừng”
  *chuongTrinh(ds, bao) {
    for (const b of ds) { bao?.(b); const T = e => tinh(e, this), vong = function* (r) { const t = r.tg.t; if (yield* r.chuongTrinh(b.trong, bao)) return true; bao?.(b); if (r.tg.t === t) yield* r.doi(.1); return false; }; // vòng lặp rỗng vẫn phải nhường nhịp cho cảnh
      if (b.op === 'lap') { const n = Math.min(1e4, Math.round(T(b.v))); for (let i = 0; i < n; i++) if (yield* this.chuongTrinh(b.trong, bao)) return true; }
      else if (b.op === 'mai') { for (;;) if (yield* vong(this)) return true; }
      else if (b.op === 'trong_khi' || b.op === 'den_khi') { while (!!T(b.v) === (b.op === 'trong_khi')) if (yield* vong(this)) return true; }
      else if (b.op === 'cho_den') { while (!T(b.v)) yield* this.doi(.1); }
      else if (b.op === 'neu') { const D = T(b.v) ? b.trong : b.khac; if (D && (yield* this.chuongTrinh(D, bao))) return true; }
      else if (b.op === 'dung') return true;
      else { const v = LENH[b.op].tham === 'so' ? T(b.v) : b.v; this.viec = LENH[b.op].noi(v); yield* this.lenh(b.op, v); } }
    return false;
  }
}
const trongNha = r => r.x > NHA_TAM.x0 && r.x < NHA_TAM.x1 && r.y > NHA_TAM.y0 && r.y < NHA_TAM.y1;
// tham: kiểu tham số; y: phần này mới là ý tưởng, chưa mô phỏng tay máy
export const LENH = {
  di_toi: { ten: 'đi tới', tham: 'diem', mac: 'nha_tam_1', noi: v => `đang tới ${DIEM[v]?.ten ?? 'điểm hẹn'}` },
  di_thang: { ten: 'đi thẳng', tham: 'so', mac: 1, dv: 'm', noi: () => 'đang chạy thẳng' },
  quay: { ten: 'quay', tham: 'so', mac: 90, dv: 'độ', noi: () => 'đang quay' },
  hai_la: { ten: 'hái lá dâu', noi: () => 'đang hái lá dâu' }, bat_sau: { ten: 'bắt sâu', noi: () => 'đang bắt sâu' },
  cho_tam_an: { ten: 'cho tằm ăn', noi: () => 'đang cho tằm ăn' }, tia_hoa: { ten: 'tỉa hoa tàn', noi: () => 'đang tỉa hoa tàn' }, tuot_la: { ten: 'tuốt lá đào, mai', noi: () => 'đang tuốt lá' },
  kham_cay: { ten: 'khám cây', an: true, noi: () => 'đang khám cây' },
  do_phan: { ten: 'đổ vào chỗ ủ phân', noi: () => 'đang đổ chỗ ủ phân' }, ve_tram: { ten: 'về trạm sạc', noi: () => 'đang về trạm sạc' }, doi: { ten: 'đợi', tham: 'so', mac: 1, dv: 'giây', noi: () => 'đang đợi' },
};
export const DK = { thay_sau: { ten: 'thấy sâu ở gần', f: r => !!r.gan(r.tg.cay.sau, 1.35, s => s.con) }, thay_hoa_tan: { ten: 'thấy hoa tàn ở gần', f: r => !!r.gan(r.tg.cay.vuon.hong.cay, 1.2, c => c.tan.length) }, con_la: { ten: 'giỏ còn lá', f: r => r.la > 0 }, nong_doi: { ten: 'có nong tằm đói ở gần', f: r => trongNha(r) && !!r.gan(r.tg.nha.nong, 1.7, o => !o.no && Math.abs(o.y - r.y) < 1.7) } };
export const SO = { gio_la: { ten: 'số mớ lá trong giỏ', f: r => r.la }, hu_sau: { ten: 'số sâu trong hũ', f: r => r.sau }, hoa_tan: { ten: 'số bông tàn đã cắt', f: r => r.hoa }, pin: { ten: 'phần trăm pin', f: r => Math.round(r.pin) } };
const TINH = { '+': (a, b) => +a + +b, '-': (a, b) => a - b, '*': (a, b) => a * b, '/': (a, b) => a / b, '>': (a, b) => +a > +b, '<': (a, b) => +a < +b, '=': (a, b) => +a === +b, va: (a, b) => !!(a && b), hoac: (a, b) => !!(a || b), khong: a => !a, tron: a => Math.round(a), ngau: (a, b) => { const x = Math.min(a, b), y = Math.max(a, b); return Number.isInteger(x) && Number.isInteger(y) ? x + Math.floor(Math.random() * (y - x + 1)) : x + Math.random() * (y - x); } };
// giá trị một biểu thức: số, tên cảm biến, hoặc { p, a, b }
const tinh = (e, r) => typeof e === 'string' ? (DK[e] ?? SO[e]).f(r) : typeof e === 'object' && e ? TINH[e.p](tinh(e.a, r), tinh(e.b, r)) : e;
const L = (op, v, trong) => ({ op, ...(v !== undefined && { v }), ...(trong && { trong }) });
export const NHIEM_VU = [
  { id: 'm1', ten: 'Dạo quanh làng', cap: 'Làm quen', de: 'Đưa VIA C từ sân làng vào nhà tằm, không chạm vật cản.', dat: r => trongNha(r) && r.dem.cham === 0 && !r.dang, do_: r => trongNha(r) ? 'đã vào nhà tằm' : 'chưa tới nhà tằm', mau: [L('di_toi', 'nha_tam_1')] },
  { id: 'm2', ten: 'Hái lá dâu', cap: 'Làm quen', de: 'Vào một luống dâu và hái đủ 3 mớ lá vào giỏ.', dat: r => r.dem.la >= 3, do_: r => `${Math.min(3, r.dem.la)}/3 mớ lá`, mau: [L('di_toi', 'luong_dau_10'), L('lap', 3, [L('hai_la'), L('di_thang', 1)])] },
  { id: 'm3', ten: 'Cho tằm ăn', cap: 'Kết hợp', de: 'Hái lá dâu, mang về nhà tằm và rải cho 2 nong tằm đang đói.', dat: r => r.dem.nong >= 2, do_: r => `${Math.min(2, r.dem.nong)}/2 nong tằm`, mau: [L('di_toi', 'luong_dau_10'), L('lap', 2, [L('hai_la'), L('di_thang', .8)]), L('di_toi', 'nha_tam_1'), L('lap', 6, [L('neu', 'nong_doi', [L('neu', 'con_la', [L('cho_tam_an')])]), L('di_thang', .9)])] },
  { id: 'm4', ten: 'Bắt sâu vườn chanh', cap: 'Cảm biến', de: 'Chạy dọc luống chanh, thấy sâu thì bắt bỏ vào hũ. Cần 3 con.', dat: r => r.dem.sau >= 3, do_: r => `${Math.min(3, r.dem.sau)}/3 con sâu`, mau: [L('di_toi', 'luong_chanh_2'), L('lap', 11, [L('neu', 'thay_sau', [L('bat_sau')]), L('di_thang', 1)])] },
  { id: 'm5', ten: 'Tỉa hoa hồng tàn', cap: 'Cảm biến', de: 'Tìm bông hồng tàn dọc luống, tỉa đủ 3 bông rồi mang ra chỗ ủ phân.', dat: r => r.dem.hoa >= 3 && r.hoa === 0, do_: r => `${Math.min(3, r.dem.hoa)}/3 bông tàn${r.dem.hoa >= 3 ? (r.hoa ? ', chưa đổ ủ phân' : ', đã đổ ủ phân') : ''}`, mau: [L('di_toi', 'luong_hong_2'), L('lap', 11, [L('neu', 'thay_hoa_tan', [L('tia_hoa')]), L('di_thang', 1)]), L('di_toi', 'u_phan'), L('do_phan')] },
  { id: 'm6', ten: 'Tuốt lá đào đón Tết', cap: 'Mùa vụ', chap: true, de: 'Tháng Chạp phải tuốt lá để đào, mai nở đúng Tết. Tuốt lá cho 2 cây.', dat: r => r.dem.tuot.size >= 2, do_: r => `${Math.min(2, r.dem.tuot.size)}/2 cây`, mau: [L('di_toi', 'luong_dao_3'), L('tuot_la'), L('di_thang', 2.4), L('tuot_la')] },
  { id: 'm7', ten: 'Về trạm sạc', cap: 'Tự hành', de: 'Cho robot tự lùi vào trạm sạc.', dat: r => r.sac, do_: r => r.sac ? 'đang sạc' : 'chưa vào trạm', mau: [L('ve_tram')] },
];
export class TheGioi {
  constructor(cay, nha, dongTac) { Object.assign(this, { cay, nha, dongTac, nhanh: 1, t: 0, lai: null }); 
    this.robot = [new Robot(this, 0, 'VIA C của bạn', 0, -1.2, Math.PI / 2), new Robot(this, 1, 'VIA C hái dâu', DIEM.luong_dau_7.x, 6.2, Math.PI / 2), new Robot(this, 2, 'VIA C vườn chanh', DIEM.luong_chanh_1.x, -5.3, -Math.PI / 2), new Robot(this, 3, 'VIA C vườn hoa', DIEM.luong_hong_4.x, -5.2, -Math.PI / 2), new Robot(this, 4, 'VIA C trực sạc', TRAM[1].x, TRAM[1].y, -Math.PI / 2), new Robot(this, 5, 'VIA C Full', DIEM.luong_mai_2.x, -4.1, -Math.PI / 2, true)];
    this.robot[4].sac = true; this.robot[4].viec = 'đang sạc'; this.duDinh(); }
  duDinh() { const vong = (r, ds) => { r.lamNen = function* () { yield* r.ve_nghi(); yield* chay(r, ds); }; return chay(r, ds); }, chay = function* (r, ds) { for (;;) { try { yield* r.chuongTrinh(ds()); } catch (e) { if (!(e instanceof Loi)) throw e; yield* r.ve_nghi(); yield* r.doi(1); } } }; let a = 7, n = 0, e = 0; const R = this.robot,
      // luống kế tiếp đang trống: không có robot khác đứng trong đó và không phải nơi robot của người học sắp tới
      luong = (r, v, so, sau) => { let t; for (let i = 0; i < so; i++) { t = v === 'nha' ? `nha_tam_${sau()}` : `luong_${v}_${sau()}`; const D = DIEM[t], V = VUON.find(o => o.id === v); if (!R.some(o => o !== r && ((o.i === 0 && o.dang && o.dich === t) || (V ? Math.abs(o.x - D.x) < .95 && o.y > V.y0 - 1 && o.y < V.y1 + 1 : o.x > NHA_TAM.x0 && o.x < NHA_TAM.x1 && Math.abs(o.y - D.y) < 1)))) break; } return t; };
    R[1].nen = vong(R[1], () => [...(n++ ? [L('di_toi', luong(R[1], 'dau', 10, () => a = a % 10 + 1))] : []), L('lap', R[1].la > 3 ? 0 : 3, [L('hai_la'), L('di_thang', 1)]), L('di_toi', luong(R[1], 'nha', 2, () => e++ % 2 + 1)), L('lap', 7, [L('neu', 'nong_doi', [L('neu', 'con_la', [L('cho_tam_an')])]), L('di_thang', .9)])]);
    let c = 0; R[2].nen = vong(R[2], () => { if (this.cay.sau.filter(s => s.con && s.cay.vuon === 'chanh').length < 3) for (const s of this.cay.sau) if (!s.con) { s.con = true; this.cay.hienSau(s); } return [...(c++ ? [L('di_toi', luong(R[2], 'chanh', 4, () => c++ % 4 + 1))] : []), L('lap', 11, [L('neu', 'thay_sau', [L('bat_sau')]), L('di_thang', 1)])]; });
    let d = 4, h = 0; R[3].nen = vong(R[3], () => { return [...(h++ ? [L('di_toi', luong(R[3], 'hong', 5, () => d = d % 5 + 1))] : []), L('lap', 11, [L('neu', 'thay_hoa_tan', [L('tia_hoa')]), L('di_thang', 1)])]; });
    let m = 2, g = 0; R[5].nen = vong(R[5], () => { return [...(g++ ? [L('di_toi', luong(R[5], 'mai', 3, () => m = m % 3 + 1))] : []), L('lap', 5, [L('di_thang', 2.2), L(this.cay.muaTet ? 'kham_cay' : 'tuot_la')])]; });
    const s = R[4]; s.nen = null; s.lamNen = function* () { for (;;) { try { yield* s.ve_nghi(); s.viec = LENH.ve_tram.noi(); yield* s.ve_tram(); s.viec = 'đang sạc'; return; } catch (e) { if (!(e instanceof Loi)) throw e; yield* s.doi(2); } } }; }
  // người lái nhận robot số i; i = null là thôi lái. Robot được trả lại sẽ làm tiếp việc của nó từ chỗ đang đứng.
  nhanLai(i) { if (i === this.lai) return; const c = this.robot[this.lai]; if (c) { Object.assign(c, { v: 0, w: 0, lv: 0, lw: 0, phim: { v: 0, w: 0 }, ban: false, mon: null, vaoTram: false, viec: c.sac ? 'đang sạc' : '' }); c.phu = c.i ? null : c.ve_nghi(); if (c.i && !(c.i === 4 && c.sac)) c.nen = c.lamNen(); }
    this.lai = i; const r = this.robot[i]; if (!r) return; if (!i) this.dung('đã chuyển sang lái bằng phím'); Object.assign(r, { duong: null, mon: null, vaoTram: false, v: 0, w: 0, tay: true, viec: 'bạn đang lái', phu: r.ve_nghi() }); }
  lamLai() { this.lai = null; this.cay.lamLai(); this.nha.lamLai(); for (const r of this.robot) r.lamLai(); this.robot[4].sac = true; this.robot[4].viec = 'đang sạc'; this.duDinh(); }
  // chạy chương trình trên robot số 0
  batDau(gen, xong) { const r = this.robot[0]; if (!this.lai && this.lai !== null) this.nhanLai(null); if (r.tay) { r.tay = false; r.dem = { la: 0, sau: 0, hoa: 0, nong: 0, tuot: new Set(), di: 0, cham: 0 }; } r.phu = null; r.dang = gen; r.xong = xong; }
  dung(loi = null) { const r = this.robot[0]; if (!r.dang) return; r.dang = null; r.v = r.w = 0; r.viec = ''; r.duong = null; r.mon = null; const f = r.xong; r.xong = null; r.pose = { ...r.nghi }; f?.(loi ?? 'đã dừng'); }
  // robot đứng chờ nhau: robot tự chạy nhường người lái và robot của người học, số lớn nhường số nhỏ
  nhuongNhau() { const hang = r => r.i === this.lai ? -2 : r.i; for (const r of this.robot) { const k = r.ket(), b = r.bi; if (k < .8) continue; if (b.nhuongDuoc() && hang(b) > hang(r)) this.datNen(b, b.nhuong(r)); else if (k > 6 && r.nhuongDuoc()) this.datNen(r, r.doi(.1)); } }
  datNen(r, dau) { r.mon = null; r.duong = null; r.biLuc = -9; const sau = r.lamNen(); r.nen = (function* () { yield* dau; yield* sau; })(); }
  buoc(dt) { this.t += dt; this.nhuongNhau(); for (const r of this.robot) { const lai = r.i === this.lai, gen = r.i ? r.nen : r.dang; if (lai && !(r.cmd && !r.phim.v && !r.phim.w)) r.buocLai(dt); else if (gen && !lai) { try { const k = gen.next(dt); if (k.done) { if (!r.i) { r.dang = null; r.viec = ''; const f = r.xong; r.xong = null; f?.(null); } else r.nen = null; } } catch (e) { if (!(e instanceof Loi) || r.i) throw e; r.dang = null; r.viec = ''; r.v = r.w = 0; r.duong = null; r.mon = null; r.pose = { ...r.nghi }; const f = r.xong; r.xong = null; f?.(e.message); } }
      else if (!r.i && r.cmd) { if (this.t - r.cmdT > .5) { r.v = r.w = 0; r.cmd = null; } else r.chay(r.cmd.v, r.cmd.w, dt); }
      if (!lai && !r.i && r.phu && !r.dang && r.phu.next(dt).done) r.phu = null;
      if (!r.i && r.khopDat && !r.dang && !r.phu) for (const k in r.khopDat) { const d = r.khopDat[k] - r.pose[k], m = (k === 'nang' ? 120 : 90) * dt; r.pose[k] += kep(d, -m, m); }
      if (r.sac) r.pin = Math.min(100, r.pin + dt * 1.2 * this.nhanh); } }
}
// lidar 2D: 180 tia quanh robot, tính trên thân cây và hộp
const THAN = VUON.flatMap(v => cayCua(v).map(c => ({ x: c.x, y: c.y, r: v.goc })));
export function lidar(r, xa = 6, n = 180) { const K = [...THAN, ...r.tg.robot.filter(o => o !== r).map(o => ({ x: o.x, y: o.y, r: .28 }))].filter(c => Math.hypot(c.x - r.x, c.y - r.y) < xa + .2), H = VATCAN.filter(o => o.x0 - xa < r.x && o.x1 + xa > r.x && o.y0 - xa < r.y && o.y1 + xa > r.y), da = 2 * Math.PI / n, ranges = []; for (let i = 0; i < n; i++) { const a = r.th - Math.PI + i * da, cx = Math.cos(a), sy = Math.sin(a); let d = xa; for (const c of K) { const dx = c.x - r.x, dy = c.y - r.y, t = dx * cx + dy * sy; if (t <= 0 || t - c.r > d) continue; const h = dx * dx + dy * dy - t * t; if (h < c.r * c.r) d = Math.min(d, t - Math.sqrt(c.r * c.r - h)); } for (const o of H) { let a0 = 0, a1 = d; const tx = [(o.x0 - r.x) / cx, (o.x1 - r.x) / cx].sort((p, q) => p - q), ty = [(o.y0 - r.y) / sy, (o.y1 - r.y) / sy].sort((p, q) => p - q); a0 = Math.max(a0, tx[0], ty[0]); a1 = Math.min(a1, tx[1], ty[1]); if (a0 < a1) d = Math.min(d, a0); } ranges.push(d < xa ? +d.toFixed(3) : null); } return { angle_min: -Math.PI, angle_increment: da, range_max: xa, ranges }; }
export { KHOP };
