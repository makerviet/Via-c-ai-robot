// Thẻ “Vườn”: bảng điều khiển vườn thông minh và sơ đồ vòng Vườn – Ao – Chuồng.
import { NGUONG } from './vuon.js';
const $ = i => document.getElementById(i), so = v => Math.round(v);
export function bangVuon(V, { baiToi, robot }) {
  const S = V.S, BUOI = [['Sáng', 8], ['Trưa', 12], ['Chiều', 16.5], ['Tối', 20]]; let k = V.khu.find(k => k.id === 'chanh');
  $('p-vuon').innerHTML = `<p id="vnhac" role="status"></p>
<div class="doi" id="vbuoi" role="group" aria-label="Thời điểm trong ngày">${BUOI.map(([t, g]) => `<button data-g="${g}">${t}</button>`).join('')}</div>
<div class="hang"><button id="vchay" aria-pressed="false">Cho ngày trôi</button><span id="vgio"></span></div>
<h2>Điều khiển từng vườn</h2><div id="vkhu" role="group" aria-label="Chọn vườn">${V.khu.map(k => `<button data-k="${k.id}">${k.ten.replace('Vườn ', '').replace(/^./, c => c.toUpperCase())}</button>`).join('')}</div>
<div class="do"><span>Độ ẩm đất</span><div class="thanh"><i id="vam"></i><u style="left:${NGUONG.kho}%;width:${NGUONG.du + 10 - NGUONG.kho}%"></u></div><b id="tam"></b></div>
<div class="do"><span>Ánh sáng</span><div class="thanh"><i id="vsang"></i><u style="left:30%;width:50%"></u></div><b id="tsang"></b></div>
<p class="nho">Vạch xanh là khoảng dễ chịu của cây.</p>
<div id="vnut"><button id="vtuoi"></button><button id="vluoi"></button><button id="vden"></button></div>
<label class="chon"><input type="checkbox" id="vtd"> Để vườn tự tưới và tự kéo lưới</label>
<h2>Vòng Vườn – Ao – Chuồng</h2><div id="vso"></div>
<label class="keo"><span>Số gà <b id="nga"></b></span><input type="range" id="vga" min="0" max="30"></label>
<label class="keo"><span>Số cá <b id="nca"></b></span><input type="range" id="vca" min="0" max="80"></label>
<div class="doi" id="vphan" role="group" aria-label="Phân gà đưa đi đâu"><button data-p="u">Phân gà đem ủ</button><button data-p="ao">Phân gà thả xuống ao</button></div>
<div class="hang"><button id="vlai">Đặt lại vườn</button></div>
<p class="nho">Thử xem: cho 30 con gà, thả phân xuống ao rồi bấm “Cho ngày trôi”. Chuyện gì xảy ra với cá? Làm sao cứu ao? Số liệu trong mô hình này là giả định để thấy nguyên lý, không phải số đo nông nghiệp.</p>`;
  const O = (x, y, t, id, c) => `<g><rect x="${x}" y="${y}" width="96" height="58" rx="12" fill="${c}"/><text x="${x + 48}" y="${y + 22}" class="t">${t}</text><text x="${x + 48}" y="${y + 42}" id="s-${id}"></text></g>`, M = (d, t, x, y, a = 'middle') => `<path d="${d}" marker-end="url(#mt)"/><text x="${x}" y="${y}" text-anchor="${a}" class="n">${t}</text>`;
  $('vso').innerHTML = `<svg viewBox="0 0 360 262" role="img" aria-label="Vườn cho rau lá nuôi gà; gà cho phân; phân đem ủ bón vườn hoặc xuống ao; nước ao tưới vườn"><defs><marker id="mt" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L8 4L0 8z"/></marker></defs>${O(132, 6, 'Vườn', 'cay', '#bfe08a')}${O(8, 190, 'Ao', 'ca', '#9fd3e6')}${O(256, 190, 'Chuồng', 'ga', '#f9d977')}${O(132, 104, 'Ủ phân', 'u', '#d9b893')}${M('M228 42Q300 70 306 184', 'rau, lá', 300, 98, 'start')}${M('M54 186Q64 66 126 42', 'nước ao', 58, 98, 'end')}<g id="d-u">${M('M262 188L226 166', 'phân', 268, 170, 'start')}</g><g id="d-ao">${M('M252 224H112', 'phân', 180, 216)}</g>${M('M180 102V70', 'phân ủ', 188, 90, 'start')}</svg>`;
  const chon = (i, bay) => { k = V.khu.find(q => q.id === i); ve(); if (bay) baiToi(i); }, dat = (e, t) => { if (e.textContent !== t) e.textContent = t; }, an = (e, b) => e.setAttribute('aria-pressed', b);
  $('vkhu').onclick = e => { const i = e.target.closest('button')?.dataset.k; if (i) chon(i, true); }; $('vbuoi').onclick = e => { const g = e.target.closest('button')?.dataset.g; if (g) { S.gio = +g; ve(); } }; $('vchay').onclick = () => { S.chay = !S.chay; ve(); };
  const tay = () => { if (k.tuDong) k.tuDong = false; }; $('vtuoi').onclick = () => { tay(); k.tuoi = k.tuoi ? 0 : 99; ve(); }; $('vluoi').onclick = () => { tay(); k.luoiDat = +!k.luoiDat; ve(); }; $('vden').onclick = () => { k.den = !k.den; ve(); }; $('vtd').onchange = e => { k.tuDong = e.target.checked; if (k.tuDong) k.tuoi = 0; };
  $('vga').oninput = e => { S.ga = +e.target.value; ve(); }; $('vca').oninput = e => { S.ca = +e.target.value; ve(); }; $('vphan').onclick = e => { const p = e.target.closest('button')?.dataset.p; if (p) { S.phan = p; ve(); } }; $('vlai').onclick = () => { V.lamLai(); ve(); };
  const muc = v => v > 75 ? 'khỏe' : v > 45 ? 'hơi yếu' : 'yếu lắm';
  function ve() { const [m, t] = V.nhac(), n = $('vnhac'); dat(n, t); n.className = m; const g = Math.floor(S.gio), p = Math.floor((S.gio - g) * 6) * 10; dat($('vgio'), `Ngày ${S.ngay}, ${g} giờ${p ? ' ' + p : ''}`); an($('vchay'), S.chay); dat($('vchay'), S.chay ? 'Dừng thời gian' : 'Cho ngày trôi'); for (const b of $('vbuoi').children) an(b, !S.chay && +b.dataset.g === S.gio); for (const b of $('vkhu').children) an(b, b.dataset.k === k.id);
    const a = k.am, s = V.sang(k); $('vam').style.width = a + '%'; $('vsang').style.width = s + '%'; $('vam').className = a < NGUONG.kho - 5 || a > NGUONG.ung ? 'xau' : ''; $('vsang').className = 'nang' + (s > 90 ? ' xau' : ''); dat($('tam'), so(a) + '%'); dat($('tsang'), so(s) + '%'); an($('vtuoi'), k.tuoi > 0); dat($('vtuoi'), k.tuoi > 0 ? 'Tắt tưới' : 'Mở tưới'); an($('vluoi'), !!k.luoiDat); dat($('vluoi'), k.luoiDat ? 'Mở lưới che' : 'Kéo lưới che'); an($('vden'), k.den); dat($('vden'), k.den ? 'Tắt đèn' : 'Bật đèn'); $('vtd').checked = k.tuDong;
    for (const [id, v] of [['cay', muc(S.kCay)], ['ca', S.ca ? `${so(S.ca)} cá, ${muc(S.kCa)}` : 'không có cá'], ['ga', S.ga ? `${so(S.ga)} gà, ${muc(S.kGa)}` : 'không có gà'], ['u', `đầy ${so(S.u)}%`]]) dat($('s-' + id), v); $('d-u').style.opacity = S.phan === 'u' ? 1 : .15; $('d-ao').style.opacity = S.phan === 'ao' ? 1 : .15; for (const b of $('vphan').children) an(b, b.dataset.p === S.phan); if (document.activeElement !== $('vga')) $('vga').value = S.ga; if (document.activeElement !== $('vca')) $('vca').value = S.ca; dat($('nga'), so(S.ga) + ' con'); dat($('nca'), so(S.ca) + ' con'); }
  ve(); return { ve, chon, get khu() { return k; } };
}
