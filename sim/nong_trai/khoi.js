// Vùng lập trình khối: dùng đúng bộ khối của ThingBlock (packages/thingblock-blocks), không tự chế trình kéo thả.
// Tệp này chỉ thêm gói khối VIA C theo dạng gói ngoại vi của ThingBlock, và đọc chương trình ra dạng mà mo_phong.js, sinh_ma.js hiểu.
import * as TB from './thingblock/thingblock-khoi.js';
import { DIEM } from './ban_do.js';
import { LENH, DK, SO } from './mo_phong.js';

// ---------- gói khối VIA C (cùng dạng manifest, blocks, toolbox với gói ngoại vi của ThingBlock) ----------
const MAU = '#C8322B', DAU = '#9E241E';
const so = (v, loai = 'math_number') => ({ shadow: { type: loai, fields: { NUM: v } } });
const lenh = Object.entries(LENH).filter(([op]) => op !== 'doi' && !LENH[op].an); // “đợi” đã có sẵn trong nhóm Điều khiển của ThingBlock
function registerBlocks(Blockly) {
  const dinhNghia = (type, json) => { Blockly.Blocks[type] = { init() { this.jsonInit({ colour: MAU, ...json }); } }; };
  for (const [op, l] of lenh) {
    const cho = l.tham === 'diem' ? [{ type: 'field_dropdown', name: 'V', options: Object.entries(DIEM).map(([id, d]) => [d.ten, id]) }] : l.tham ? [{ type: 'input_value', name: 'V' }] : [];
    dinhNghia('viaC_' + op, { message0: l.ten + (cho.length ? ' %1' : '') + (l.dv ? ' ' + l.dv : ''), args0: cho, extensions: ['shape_statement'] });
  }
  for (const [id, d] of Object.entries(DK)) dinhNghia('viaC_' + id, { message0: d.ten, extensions: ['output_boolean'] });
  for (const [id, d] of Object.entries(SO)) dinhNghia('viaC_' + id, { message0: d.ten, extensions: ['output_number'] });
}
export const GOI = {
  id: 'via-c', kind: 'peripheral', name: 'VIA C', blocks: registerBlocks,
  toolbox: { kind: 'category', name: 'VIA C', toolboxitemid: 'viaC', colour: MAU, secondaryColour: DAU, contents: [...lenh.map(([op, l]) => ({ kind: 'block', type: 'viaC_' + op, ...(l.tham === 'diem' && { fields: { V: l.mac } }), ...(l.tham === 'so' && { inputs: { V: so(l.mac) } }) })), ...[...Object.keys(DK), ...Object.keys(SO)].map(id => ({ kind: 'block', type: 'viaC_' + id }))] },
};

// ---------- hộp công cụ: khối lõi của ThingBlock + gói VIA C ----------
const nhom = (khoa, mac, id, colour, secondaryColour, contents) => ({ kind: 'category', name: TB.ScratchMsgs.translate(khoa, mac), toolboxitemid: id, colour, secondaryColour, contents: contents.map(([type, inputs]) => ({ kind: 'block', type, ...(inputs && { inputs }) })) });
const hai = (a, b) => ({ NUM1: so(a), NUM2: so(b) }), ss = () => ({ OPERAND1: so(''), OPERAND2: so(5) });
const hopCongCu = () => ({ kind: 'categoryToolbox', contents: [
  GOI.toolbox,
  nhom('CATEGORY_EVENTS', 'Sự kiện', 'events', '#FFBF00', '#CC9900', [['event_whenflagclicked']]),
  nhom('CATEGORY_CONTROL', 'Điều khiển', 'control', '#FFAB19', '#CF8B17', [['control_wait', { DURATION: so(1, 'math_positive_number') }], ['control_repeat', { TIMES: so(3, 'math_whole_number') }], ['control_forever'], ['control_if'], ['control_if_else'], ['control_wait_until'], ['control_repeat_until'], ['control_while'], ['control_stop']]),
  nhom('CATEGORY_OPERATORS', 'Phép toán', 'operators', '#59C059', '#389438', [['operator_add', hai('', '')], ['operator_subtract', hai('', '')], ['operator_multiply', hai('', '')], ['operator_divide', hai('', '')], ['operator_random', { FROM: so(1), TO: so(10) }], ['operator_gt', ss()], ['operator_lt', ss()], ['operator_equals', ss()], ['operator_and'], ['operator_or'], ['operator_not'], ['operator_round', { NUM: so('') }]]),
] });

// ---------- đọc khối thành chương trình ----------
const HAI = { operator_add: ['+', 'NUM1', 'NUM2'], operator_subtract: ['-', 'NUM1', 'NUM2'], operator_multiply: ['*', 'NUM1', 'NUM2'], operator_divide: ['/', 'NUM1', 'NUM2'], operator_random: ['ngau', 'FROM', 'TO'], operator_gt: ['>', 'OPERAND1', 'OPERAND2'], operator_lt: ['<', 'OPERAND1', 'OPERAND2'], operator_equals: ['=', 'OPERAND1', 'OPERAND2'], operator_and: ['va', 'OPERAND1', 'OPERAND2'], operator_or: ['hoac', 'OPERAND1', 'OPERAND2'] };
function bieu(b, mac) { // biểu thức: số, tên cảm biến (chuỗi) hoặc { p, a, b }
  if (!b) return mac;
  if (b.type.startsWith('math_')) return Number(b.getFieldValue('NUM')) || 0;
  if (b.type.startsWith('viaC_')) return b.type.slice(5);
  const o = b.type.startsWith('operator_') && HAI[b.type], vao = (n, m) => bieu(b.getInputTargetBlock(n), m);
  if (o) { const m = o[0] === 'va' || o[0] === 'hoac' ? false : 0; return { p: o[0], a: vao(o[1], m), b: vao(o[2], m) }; }
  if (b.type === 'operator_not') return { p: 'khong', a: vao('OPERAND', false) };
  if (b.type === 'operator_round') return { p: 'tron', a: vao('NUM', 0) };
  throw Error(`Khối “${b.toString()}” chưa dùng được với VIA C`);
}
function doc(b) {
  const D = [];
  for (; b; b = b.getNextBlock()) {
    const vao = (n, m) => bieu(b.getInputTargetBlock(n), m), trong = (n = 'SUBSTACK') => doc(b.getInputTargetBlock(n)), k = o => D.push({ ...o, id: b.id });
    if (b.type.startsWith('viaC_')) { const op = b.type.slice(5), t = LENH[op].tham; k({ op, ...(t && { v: t === 'diem' ? b.getFieldValue('V') : vao('V', 0) }) }); }
    else if (b.type === 'control_wait') k({ op: 'doi', v: vao('DURATION', 0) });
    else if (b.type === 'control_repeat') k({ op: 'lap', v: vao('TIMES', 0), trong: trong() });
    else if (b.type === 'control_forever') k({ op: 'mai', trong: trong() });
    else if (b.type === 'control_if') k({ op: 'neu', v: vao('CONDITION', false), trong: trong() });
    else if (b.type === 'control_if_else') k({ op: 'neu', v: vao('CONDITION', false), trong: trong(), khac: trong('SUBSTACK2') });
    else if (b.type === 'control_repeat_until') k({ op: 'den_khi', v: vao('CONDITION', false), trong: trong() });
    else if (b.type === 'control_while') k({ op: 'trong_khi', v: vao('CONDITION', false), trong: trong() });
    else if (b.type === 'control_wait_until') k({ op: 'cho_den', v: vao('CONDITION', false) });
    else if (b.type === 'control_stop') { if (b.getFieldValue('STOP_OPTION') !== 'other scripts') k({ op: 'dung' }); }
    else throw Error(`Khối “${b.toString()}” chưa dùng được với VIA C`);
  }
  return D;
}

// ---------- bài mẫu (chương trình) thành khối ----------
const KHOI = { lap: 'control_repeat', mai: 'control_forever', neu: 'control_if', den_khi: 'control_repeat_until', trong_khi: 'control_while', cho_den: 'control_wait_until', doi: 'control_wait' };
const khoiBieu = v => { if (typeof v === 'string') return { type: 'viaC_' + v }; const [t, [, a, b]] = Object.entries(HAI).find(([, h]) => h[0] === v.p), o = x => typeof x === 'number' ? so(x) : { block: khoiBieu(x) }; return { type: t, inputs: { [a]: o(v.a), [b]: o(v.b) } }; };
function xep(D) {
  return D.reduceRight((sau, { op, v, trong }) => {
    const l = LENH[op], b = { type: KHOI[op] ?? 'viaC_' + op, inputs: {} };
    if (op === 'doi') b.inputs.DURATION = so(v, 'math_positive_number'); else if (op === 'lap') b.inputs.TIMES = so(v, 'math_whole_number'); else if (l?.tham === 'diem') b.fields = { V: v }; else if (l?.tham) b.inputs.V = so(v); else if (v !== undefined) b.inputs.CONDITION = { block: khoiBieu(v) };
    if (trong?.length) b.inputs.SUBSTACK = { block: xep(trong) };
    if (sau) b.next = { block: sau };
    return b;
  }, null);
}
export const thanhKhoi = D => { const dau = { type: 'event_whenflagclicked', x: 24, y: 24 }, k = xep(D); if (k) dau.next = { block: k }; return { blocks: { languageVersion: 0, blocks: [dau] } }; };

// ---------- mở vùng khối ----------
export function moVung(cho, khiDoi) {
  TB.ScratchMsgs.setLocale('vi'); GOI.blocks(TB);
  const kieu = (a, b, c) => ({ colourPrimary: a, colourSecondary: b, colourTertiary: c, colourQuaternary: c });
  const ws = TB.inject(cho, {
    toolbox: hopCongCu(), media: 'thingblock/media/', sounds: false, comments: false, collapse: false, trashcan: false,
    theme: new TB.Theme('via-c', { control: kieu('#FFAB19', '#EC9C13', '#CF8B17'), event: kieu('#FFBF00', '#E6AC00', '#CC9900'), operators: kieu('#59C059', '#46B946', '#389438'), textField: kieu('#FFFFFF', '#FFFFFF', '#AAAAAA') }, undefined, { workspaceBackgroundColour: '#ffffff', flyoutBackgroundColour: '#f9f9f9', flyoutOpacity: 1, toolboxBackgroundColour: '#ffffff' }),
    zoom: { controls: true, wheel: false, pinch: true, startScale: .675 }, move: { drag: true, wheel: true, scrollbars: true }, grid: { spacing: 40, length: 2, colour: '#ddd' },
  });
  // màn hình hẹp: ngăn khối tự đóng (chế độ autoClose có sẵn), chạm một nhóm mới mở, để còn chỗ xếp chương trình
  const ngan = ws.getFlyout(), do_ = ws.getMetricsManager(), rong = do_.getFlyoutMetrics.bind(do_); do_.getFlyoutMetrics = o => ngan.autoClose ? { ...rong(o), width: 0 } : rong(o);
  const vua = () => { if (!cho.clientWidth) return; const hep = cho.clientWidth < 520; if (hep !== ngan.autoClose) { ngan.autoClose = hep; ngan.setVisible(!hep); if (hep) ws.getToolbox().clearSelection(); } TB.svgResize(ws); };
  vua(); new ResizeObserver(vua).observe(cho);
  let sang = null; ws.addChangeListener(e => { if (!e.isUiEvent) khiDoi(); });
  return {
    ws,
    nap(s) { TB.Events.disable(); try { ws.clear(); TB.serialization.workspaces.load(s, ws); } finally { TB.Events.enable(); } ws.scroll(0, 0); khiDoi(); },
    luu: () => TB.serialization.workspaces.save(ws),
    doc() { // chỉ các khối nối dưới “Khi bấm vào cờ” mới chạy, như trong ThingBlock
      const co = ws.getTopBlocks(true).filter(b => b.type === 'event_whenflagclicked');
      if (co.length > 1) throw Error('Một robot chỉ nên có một khối “Khi bấm vào cờ”'); return co.length ? doc(co[0].getNextBlock()) : []; },
    to(id) { if (id === sang) return; const vien = (k, b) => { const p = ws.getBlockById(k ?? '')?.pathObject.svgPath; if (b) p?.setAttribute('filter', 'url(#blocklyStackGlowFilter)'); else p?.removeAttribute('filter'); }; vien(sang, false); sang = id ?? null; vien(sang, true); }, // viền sáng của ThingBlock quanh khối đang chạy
  };
}
