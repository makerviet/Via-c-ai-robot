// Sinh mã Python và C++ (lớp ViaC của gói via_com_farm) từ chương trình đọc ở khối ThingBlock.
import { LENH, DK } from './mo_phong.js';
const HOA = { py: { va: 'and', hoac: 'or', '=': '==' }, cpp: { va: '&&', hoac: '||', '=': '==' } };
const so = (v, cpp) => cpp && Number.isInteger(v) ? v.toFixed(1) : String(v);
function bieu(e, k) { // biểu thức lồng nhau, luôn có ngoặc để khỏi nhầm thứ tự
  const cpp = k === 'cpp'; if (typeof e === 'boolean') return cpp ? String(e) : e ? 'True' : 'False'; if (typeof e === 'number') return so(e, cpp);
  if (typeof e === 'string') return `robot.${DK[e] ? 'kiem_tra' : 'gia_tri'}("${e}")`;
  if (e.p === 'khong') return cpp ? `!${bieu(e.a, k)}` : `(not ${bieu(e.a, k)})`;
  if (e.p === 'tron') return cpp ? `std::round(${bieu(e.a, k)})` : `round(${bieu(e.a, k)})`;
  if (e.p === 'ngau') return `robot.ngau_nhien(${bieu(e.a, k)}, ${bieu(e.b, k)})`;
  return `(${bieu(e.a, k)} ${HOA[k][e.p] ?? e.p} ${bieu(e.b, k)})`;
}
const tron = v => Math.max(0, Math.round(v)), goi = (b, k) => { const t = LENH[b.op].tham; return `robot.${b.op}(${t === 'diem' ? `"${b.v}"` : !t ? '' : typeof b.v === 'number' ? b.v : bieu(b.v, k)})`; };
const nghi = D => D.some(b => LENH[b.op] || b.op === 'cho_den') ? D : [...D, { op: 'doi', v: .1 }]; // vòng lặp không có lệnh nào thì đợi chút để robot kịp báo tin mới
export function sinhPy(D, ten) {
  const f = (D, t) => D.length ? D.map(b => t + than(b, t)).join('\n') : t + 'pass', T = '    ', dk = b => bieu(b.v, 'py').replace(/^\((.*)\)$/s, (m, r) => canBang(r) ? r : m);
  const than = (b, t) => { switch (b.op) {
    case 'lap': return `for _ in range(${typeof b.v === 'number' ? tron(b.v) : `round(${bieu(b.v, 'py')})`}):\n${f(b.trong, t + T)}`;
    case 'mai': return `while True:\n${f(nghi(b.trong), t + T)}`;
    case 'trong_khi': return `while ${dk(b)}:\n${f(nghi(b.trong), t + T)}`;
    case 'den_khi': return `while not ${bieu(b.v, 'py')}:\n${f(nghi(b.trong), t + T)}`;
    case 'cho_den': return `while not ${bieu(b.v, 'py')}:\n${t + T}robot.doi(0.1)`;
    case 'neu': return `if ${dk(b)}:\n${f(b.trong, t + T)}${b.khac ? `\n${t}else:\n${f(b.khac, t + T)}` : ''}`;
    case 'dung': return `robot.xong()\n${t}raise SystemExit`;
    default: return goi(b, 'py'); } };
  return `# ${ten}\nfrom via_com_farm.via_c import ViaC\n\nrobot = ViaC()\n${D.length ? f(D, '') + '\n' : ''}robot.xong()\n`;
}
const canBang = s => { let n = 0; for (const c of s) { if (c === '(') n++; else if (c === ')' && --n < 0) return false; } return n === 0; };
export function sinhCpp(D, ten) {
  const f = (D, t) => D.map(b => t + than(b, t) + '\n').join(''), T = '  ', dk = b => { const s = bieu(b.v, 'cpp'); return s[0] === '(' && canBang(s.slice(1, -1)) ? s : `(${s})`; }, khoi = (D, t) => `{\n${f(D, t + T)}${t}}`;
  const than = (b, t) => { switch (b.op) {
    case 'lap': return `for (int i = 0; i < ${typeof b.v === 'number' ? tron(b.v) : `std::lround(${bieu(b.v, 'cpp')})`}; ++i) ${khoi(b.trong, t)}`;
    case 'mai': return `while (true) ${khoi(nghi(b.trong), t)}`;
    case 'trong_khi': return `while ${dk(b)} ${khoi(nghi(b.trong), t)}`;
    case 'den_khi': return `while (!${bieu(b.v, 'cpp')}) ${khoi(nghi(b.trong), t)}`;
    case 'cho_den': return `while (!${bieu(b.v, 'cpp')}) ${khoi([{ op: 'doi', v: .1 }], t)}`;
    case 'neu': return `if ${dk(b)} ${khoi(b.trong, t)}${b.khac ? ` else ${khoi(b.khac, t)}` : ''}`;
    case 'dung': return 'return 0;';
    default: return goi(b, 'cpp') + ';'; } };
  return `// ${ten}\n#include "via_com_farm_cpp/via_c.hpp"\n\nint main(int argc, char ** argv)\n{\n  ViaC robot(argc, argv);\n${f(D, '  ')}  return 0;\n}\n`;
}
