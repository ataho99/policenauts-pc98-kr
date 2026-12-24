// 꾸러미를 한 이미지에 적용하는 순서. space = {read(off,len) → 바이트, write(off,bytes)} (CD 는 섹터 안 자료 자리, 하드는 파일 자리). 원본 읽기는 src, 쓰기는 dst.
'use strict';
(function (g) {
  const L = typeof require !== 'undefined' ? require('./pnlib.js') : g.PN;
  function rePack(plain, tok, total, kind) {
    const o = new Uint8Array(total), h = kind === 2 ? 2 : 0, m = kind === 2 ? 31 : 15; let n = 0, t = 0, p = 0;
    while (t < h) o[n++] = tok[t++];
    while (n < total) {
      let f = tok[t++]; o[n++] = f;
      for (let k = 0; k < 8 && n < total; k++, f >>= 1) { if (f & 1) o[n++] = plain[p++]; else { o[n++] = tok[t++]; const hi = tok[t++]; o[n++] = hi; p += (hi & m) + 3; } }
    }
    return o;
  }
  function rawUnpack(c, kind) {
    const N = kind === 2 ? 0x800 : 0x1000, ring = new Uint8Array(N), out = []; let r = kind === 2 ? 0x7de : 0xfee, p = kind === 2 ? 2 : 0;
    while (p < c.length) {
      let f = c[p++];
      for (let k = 0; k < 8 && p < c.length; k++, f >>= 1) {
        if (f & 1) { const x = c[p++]; out.push(x); ring[r] = x; r = (r + 1) % N; }
        else { const lo = c[p++], hi = c[p++]; const q = kind === 2 ? ((hi >> 5) << 8) | lo : lo | ((hi & 0xf0) << 4), n = (hi & (kind === 2 ? 31 : 15)) + 3; for (let i = 0; i < n; i++) { const x = ring[(q + i) % N]; out.push(x); ring[r] = x; r = (r + 1) % N; } }
      }
    }
    return Uint8Array.from(out);
  }
  function applyOps(ops, bin, src, dst, step) {
    ops.forEach((o, i) => {
      const s = src.read(o[1], o[2]), p = { i: o[5] };
      if (o[0] === 'lz') dst.write(o[3], L.lzPack(L.applyDelta(L.lzUnpack(s, 0, true).out, bin, p, o[4]), true));
      else if (o[0] === 'lzp') dst.write(o[3], rePack(L.applyDelta(rawUnpack(s, o[6]), bin, p, o[4]), bin.subarray(o[8]), o[7], o[6]));
      else dst.write(o[3], L.applyDelta(s, bin, p, o[4]));
      if (step) step(i + 1, ops.length);
    });
  }
  if (typeof module !== 'undefined') module.exports = { applyOps }; else g.PNA = { applyOps };
})(typeof self !== 'undefined' ? self : this);
