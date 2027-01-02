// WebSocket tối giản theo RFC 6455, không cần cài gói ngoài. Chỉ nhận thư ngắn (≤ 4 KB) vì trang chỉ gửi thư ngắn.
import crypto from 'node:crypto';
const GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11', TOI_DA = 4096;
export function dongGoi(d) { const nhi = typeof d !== 'string', b = nhi ? d : Buffer.from(d), n = b.length, h = n < 126 ? 2 : n < 65536 ? 4 : 10, o = Buffer.allocUnsafe(h + n); o[0] = nhi ? 0x82 : 0x81; if (h === 2) o[1] = n; else if (h === 4) { o[1] = 126; o.writeUInt16BE(n, 2); } else { o[1] = 127; o.writeBigUInt64BE(BigInt(n), 2); } o.set(b, h); return o; }
export function nhanNoi(req, s) {
  const k = req.headers['sec-websocket-key']; if (String(req.headers.upgrade).toLowerCase() !== 'websocket' || !k) { s.end('HTTP/1.1 400 Bad Request\r\n\r\n'); return null; }
  s.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${crypto.createHash('sha1').update(k + GUID).digest('base64')}\r\n\r\n`); s.setNoDelay(true); s.setTimeout(0);
  let b = Buffer.alloc(0), mo = true; const c = { nhan: null, dong: null, song: true, get mo() { return mo; }, get cho() { return s.writableLength; }, gui(d) { if (mo) s.write(dongGoi(d)); }, guiSan(g) { if (mo) s.write(g); }, ping() { if (mo) s.write(Buffer.from([0x89, 0])); },
    ngat(ma = 1000) { if (!mo) return; const f = Buffer.from([0x88, 2, ma >> 8, ma & 255]); s.end(f); xong(); setTimeout(() => s.destroy(), 2000).unref(); } };
  const xong = () => { if (mo) { mo = false; c.dong?.(); } };
  s.on('data', d => { b = b.length ? Buffer.concat([b, d]) : d; while (mo && b.length >= 2) { const op = b[0] & 15, fin = b[0] & 128; let n = b[1] & 127, h = 2; if (!(b[1] & 128)) return c.ngat(1002); if (n === 127) return c.ngat(1009); if (n === 126) { if (b.length < 4) return; n = b.readUInt16BE(2); h = 4; } if (n > TOI_DA) return c.ngat(1009); if (b.length < h + 4 + n) return; const m = b.subarray(h, h + 4), p = Buffer.allocUnsafe(n); for (let i = 0; i < n; i++) p[i] = b[h + 4 + i] ^ m[i & 3]; b = b.subarray(h + 4 + n); c.song = true; if (op === 8) return c.ngat(); if (op === 9) { s.write(Buffer.concat([Buffer.from([0x8a, Math.min(125, n)]), p.subarray(0, 125)])); continue; } if (op === 10) continue; if (!fin || (op !== 1 && op !== 2)) return c.ngat(1003); try { c.nhan?.(op === 1 ? p.toString() : p, op === 2); } catch (e) { console.error(e); c.ngat(1011); } } });
  s.on('close', xong); s.on('error', () => { s.destroy(); xong(); }); s.on('end', () => s.end()); return c;
}
