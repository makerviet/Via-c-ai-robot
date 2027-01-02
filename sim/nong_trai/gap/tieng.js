// Tiếng nói khi đứng gần nhau. Thu mic, nén Opus 24 kbit/giây, chỉ gửi lúc đang nói và lúc có người đứng gần.
// Không ghi âm ở đâu cả. Cần Chrome, Edge 94+, Firefox 130+ hoặc Safari 26+, và trang phải mở bằng https.
const HZ = 48000, KHUNG = HZ * .06;
const THU = `registerProcessor('thu', class extends AudioWorkletProcessor { constructor() { super(); this.b = new Float32Array(${KHUNG}); this.n = 0; } process(v) { const k = v[0][0]; if (k) for (let i = 0; i < k.length; i++) { this.b[this.n++] = k[i]; if (this.n === ${KHUNG}) { this.port.postMessage(this.b.slice()); this.n = 0; } } return true; } });`;
export const coMic = () => !!(globalThis.AudioEncoder && globalThis.AudioWorkletNode && navigator.mediaDevices?.getUserMedia);
export class Tieng {
  // gui(bytes): gửi một khung; canGui(): đang có ai nghe được không
  constructor({ gui, canGui }) { Object.assign(this, { gui, canGui, bat: false, dangNoi: false, muc: 0, im: 0, seq: 0, nguoi: new Map(), dem: { gui: 0, byte: 0 } }); }
  async mo() { // gọi trong cú bấm của người dùng thì trình duyệt mới cho phát tiếng
    if (!this.ac) this.ac = new AudioContext({ sampleRate: HZ, latencyHint: 'interactive' }); await this.ac.resume(); }
  async batMic() {
    if (!coMic()) throw Error('Trình duyệt này chưa dùng được mic trong làng. Hãy mở bằng Chrome hoặc Edge mới.');
    await this.mo();
    try { this.luong = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 } }); }
    catch (e) { throw Error(e.name === 'NotFoundError' ? 'Máy này chưa có mic.' : 'Trình duyệt chưa cho dùng mic. Bấm biểu tượng ổ khóa cạnh địa chỉ trang để cho phép.'); }
    if (!this.worklet) { const u = URL.createObjectURL(new Blob([THU], { type: 'text/javascript' })); await this.ac.audioWorklet.addModule(u); URL.revokeObjectURL(u); this.worklet = true; }
    this.ma = new AudioEncoder({ output: c => { const b = new Uint8Array(c.byteLength + 2); b[0] = 2; b[1] = this.seq = (this.seq + 1) & 255; c.copyTo(b.subarray(2)); this.dem.gui++; this.dem.byte += b.length; this.gui(b); }, error: e => { console.warn('mic', e); this.tatMic(); } });
    this.ma.configure({ codec: 'opus', sampleRate: HZ, numberOfChannels: 1, bitrate: 24000, opus: { frameDuration: 60000, application: 'voip' } });
    this.nguon = this.ac.createMediaStreamSource(this.luong); this.thu = new AudioWorkletNode(this.ac, 'thu', { numberOfOutputs: 0 }); this.nguon.connect(this.thu); this.t = 0; this.thu.port.onmessage = e => this.khung(e.data); this.bat = true;
  }
  khung(d) { let s = 0; for (const v of d) s += v * v; this.muc = Math.sqrt(s / d.length); this.im = this.muc > .012 ? 0 : this.im + 1; this.dangNoi = this.bat && this.im < 7; this.t += 60000;
    if (!this.dangNoi || !this.canGui() || this.ma?.state !== 'configured') return; const a = new AudioData({ format: 'f32-planar', sampleRate: HZ, numberOfFrames: d.length, numberOfChannels: 1, timestamp: this.t, data: d }); this.ma.encode(a); a.close(); }
  tatMic() { this.bat = this.dangNoi = false; this.luong?.getTracks().forEach(t => t.stop()); this.nguon?.disconnect(); if (this.thu) this.thu.port.onmessage = null; try { this.ma?.close(); } catch { } this.ma = this.luong = this.nguon = this.thu = null; }
  // nhận một khung tiếng của bạn id; loa nhỏ dần theo khoảng cách do dat() chỉnh
  nhan(id, goi) { if (this.ac?.state !== 'running' || !globalThis.AudioDecoder) return; let n = this.nguoi.get(id);
    if (!n || n.giai.state !== 'configured') { n = { lucNoi: 0, toi: 0, t: 0, loa: n?.loa ?? this.ac.createGain(), lech: n?.lech ?? this.ac.createStereoPanner() }; n.loa.connect(n.lech); n.lech.connect(this.ac.destination); n.giai = new AudioDecoder({ output: a => this.phat(n, a), error: e => console.warn('loa', e) }); n.giai.configure({ codec: 'opus', sampleRate: HZ, numberOfChannels: 1 }); this.nguoi.set(id, n); }
    n.lucNoi = performance.now(); n.t += 60000; n.giai.decode(new EncodedAudioChunk({ type: 'key', timestamp: n.t, data: goi })); }
  phat(n, a) { const b = this.ac.createBuffer(1, a.numberOfFrames, a.sampleRate); a.copyTo(b.getChannelData(0), { planeIndex: 0, format: 'f32-planar' }); a.close(); const s = this.ac.createBufferSource(), now = this.ac.currentTime; s.buffer = b; s.connect(n.loa); if (n.toi < now + .01) n.toi = now + .12; if (n.toi > now + .6) return; s.start(n.toi); n.toi += b.duration; }
  dat(id, gain, lech) { const n = this.nguoi.get(id); if (!n) return; n.loa.gain.setTargetAtTime(gain, this.ac.currentTime, .08); n.lech.pan.setTargetAtTime(lech, this.ac.currentTime, .08); }
  noi(id) { const n = this.nguoi.get(id); return !!n && performance.now() - n.lucNoi < 350; }
  bo(id) { const n = this.nguoi.get(id); if (!n) return; try { n.giai.close(); } catch { } n.loa.disconnect(); n.lech.disconnect(); this.nguoi.delete(id); }
}
