// 폴리스너츠 PC-98 한글판 패처 — 셈 부분(풀기 · 누르기 · 차분 적용 · CD 섹터 검사값 · SHA-1)
// 브라우저 작업기와 Node 시험이 같은 파일을 씀. 바깥 라이브러리 없음.
'use strict';

// ---- LZSS 풀기 ----
// N = 고리 크기(2048 · 4096), start = 고리 첫 자리. 앞 두 바이트 = 푼 길이.
function lzUnpack(src, pos, swap) {
  const n = src[pos] | (src[pos + 1] << 8); pos += 2;
  const ring = new Uint8Array(0x800), out = new Uint8Array(n); let r = 0x7de, o = 0, flags = 0, bits = 0;
  while (o < n) {
    if (!bits) { flags = src[pos++]; bits = 8; }
    const lit = flags & 1; flags >>= 1; bits--;
    if (lit) { const c = src[pos++]; ring[r] = c; r = (r + 1) & 0x7ff; out[o++] = c; }
    else {
      const lo = src[pos++], hi = src[pos++]; let q = ((hi >> 5) << 8) | lo;
      for (let k = (hi & 0x1f) + 3; k > 0; k--) { const c = ring[q]; q = (q + 1) & 0x7ff; ring[r] = c; r = (r + 1) & 0x7ff; if (o < n) out[o++] = c; }
    }
  }
  return { out: swap ? bitSwap(out) : out, end: pos };
}
function bitSwap(b) { const o = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) { const c = b[i]; o[i] = (c & 0x77) | ((c & 0x80) >> 4) | ((c & 0x08) << 4); } return o; }

// ---- LZSS 누르기 (Okumura, N=2048 F=34 문턱 2) ----
function lzPack(plain, pre) {
  const N = 0x800, F = 34, TH = 2, NIL = N, data = bitSwap(plain), n = data.length;
  const buf = new Uint8Array(N + F - 1), lson = new Int32Array(N + 1).fill(NIL), rson = new Int32Array(N + 257).fill(NIL), dad = new Int32Array(N + 1).fill(NIL);
  let mp = 0, ml = 0;
  const insert = (r) => {
    let cmp = 1, p = N + 1 + buf[r]; rson[r] = lson[r] = NIL; ml = 0;
    for (;;) {
      if (cmp >= 0) { if (rson[p] !== NIL) p = rson[p]; else { rson[p] = r; dad[r] = p; return; } }
      else { if (lson[p] !== NIL) p = lson[p]; else { lson[p] = r; dad[r] = p; return; } }
      let i = 1;
      for (; i < F; i++) { cmp = buf[r + i] - buf[p + i]; if (cmp) break; }
      if (i > ml) { mp = p; ml = i; if (ml >= F) break; }
    }
    dad[r] = dad[p]; lson[r] = lson[p]; rson[r] = rson[p]; dad[lson[p]] = r; dad[rson[p]] = r;
    if (rson[dad[p]] === p) rson[dad[p]] = r; else lson[dad[p]] = r;
    dad[p] = NIL;
  };
  const del = (p) => {
    if (dad[p] === NIL) return;
    let q;
    if (rson[p] === NIL) q = lson[p]; else if (lson[p] === NIL) q = rson[p];
    else {
      q = lson[p];
      if (rson[q] !== NIL) { while (rson[q] !== NIL) q = rson[q]; rson[dad[q]] = lson[q]; dad[lson[q]] = dad[q]; lson[q] = lson[p]; dad[lson[p]] = q; }
      rson[q] = rson[p]; dad[rson[p]] = q;
    }
    dad[q] = dad[p];
    if (rson[dad[p]] === p) rson[dad[p]] = q; else lson[dad[p]] = q;
    dad[p] = NIL;
  };
  const res = [n & 255, n >> 8]; let code = [], flags = 0, mask = 1, s = 0, r = N - F, pos = 0, ln = 0;
  while (ln < F && pos < n) buf[r + ln++] = data[pos++];
  if (!n) return Uint8Array.from(res);
  if (pre) for (let i = 1; i <= F; i++) insert(r - i);
  insert(r);
  while (ln > 0) {
    if (ml > ln) ml = ln;
    if (ml <= TH) { ml = 1; flags |= mask; code.push(buf[r]); } else code.push(mp & 0xff, ((mp >> 3) & 0xe0) | (ml - 3));
    mask <<= 1;
    if (mask === 0x100) { res.push(flags, ...code); code = []; flags = 0; mask = 1; }
    const last = ml; let i = 0;
    for (; i < last && pos < n; i++) { const c = data[pos++]; del(s); buf[s] = c; if (s < F - 1) buf[s + N] = c; s = (s + 1) & (N - 1); r = (r + 1) & (N - 1); insert(r); }
    for (; i < last; i++) { del(s); s = (s + 1) & (N - 1); r = (r + 1) & (N - 1); if (--ln) insert(r); }
  }
  if (code.length) res.push(flags, ...code);
  return Uint8Array.from(res);
}

// ---- 차분: 가변 길이 수의 나열. 0 = 끝, 짝수 2k = 그대로 k바이트 넣기, 홀수 2k+1 = 원본 자리에서 k바이트 베끼기(자리 = 앞 베낀 끝에서의 부호 있는 거리) ----
function readVar(d, p) { let v = 0, m = 1; for (;;) { const b = d[p.i++]; v += (b & 127) * m; if (b < 128) return v; m *= 128; } }
function applyDelta(srcBuf, d, p, outLen) {
  const out = new Uint8Array(outLen); let o = 0, last = 0;
  for (;;) {
    const v = readVar(d, p); if (!v) break;
    const k = Math.floor(v / 2);
    if (v % 2) { const z = readVar(d, p); last += z % 2 ? -(z + 1) / 2 : z / 2; if (last < 0 || last + k > srcBuf.length || o + k > outLen) throw new Error('차분 자리가 벗어남'); out.set(srcBuf.subarray(last, last + k), o); last += k; }
    else { if (o + k > outLen) throw new Error('차분 길이가 벗어남'); out.set(d.subarray(p.i, p.i + k), o); p.i += k; }
    o += k;
  }
  if (o !== outLen) throw new Error('차분 결과 길이가 다름');
  return out;
}

// ---- CD 모드 1 섹터 검사값 ----
const eccF = new Uint8Array(256), eccB = new Uint8Array(256), edcT = new Uint32Array(256);
for (let i = 0; i < 256; i++) { const j = ((i << 1) ^ (i & 0x80 ? 0x11d : 0)) & 255; eccF[i] = j; eccB[i ^ j] = i; let e = i; for (let k = 0; k < 8; k++) e = (e >>> 1) ^ (e & 1 ? 0xd8018001 : 0); edcT[i] = e >>> 0; }
function eccBlock(s, at, major, minor, mult, inc, to) {
  const size = major * minor;
  for (let m = 0; m < major; m++) {
    let idx = (m >> 1) * mult + (m & 1), a = 0, b = 0;
    for (let k = 0; k < minor; k++) { const t = s[at + idx]; idx += inc; if (idx >= size) idx -= size; a ^= t; b ^= t; a = eccF[a]; }
    a = eccB[eccF[a] ^ b]; s[to + m] = a; s[to + m + major] = a ^ b;
  }
}
const bcd = (v) => (Math.floor(v / 10) << 4) | v % 10;
function fixSector(s, lba) { // s = 2352바이트. 원본이 통째로 빈 섹터면 모드 1 머리(동기 · 분초 · 모드)를 세움. 그다음 검사값.
  if (s[15] === 0 && s[1] === 0) { s.fill(0xff, 1, 11); const t = lba + 150; s[12] = bcd(Math.floor(t / 4500)); s[13] = bcd(Math.floor(t / 75) % 60); s[14] = bcd(t % 75); s[15] = 1; }
  if (s[15] !== 1) throw new Error('모드 1 섹터가 아님');
  let e = 0; for (let i = 0; i < 2064; i++) e = (e >>> 8) ^ edcT[(e ^ s[i]) & 255];
  e >>>= 0; s[2064] = e & 255; s[2065] = (e >>> 8) & 255; s[2066] = (e >>> 16) & 255; s[2067] = e >>> 24; s.fill(0, 2068, 2076);
  eccBlock(s, 12, 86, 24, 2, 86, 2076); eccBlock(s, 12, 52, 43, 86, 88, 2248);
}

// ---- SHA-1 (이어 넣기) ----
class Sha1 {
  constructor() { this.h = new Int32Array([0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476, 0xc3d2e1f0]); this.w = new Int32Array(80); this.b = new Uint8Array(64); this.n = 0; this.t = 0; }
  _blk(d, p) {
    const w = this.w, h = this.h;
    for (let i = 0; i < 16; i++, p += 4) w[i] = (d[p] << 24) | (d[p + 1] << 16) | (d[p + 2] << 8) | d[p + 3];
    for (let i = 16; i < 80; i++) { const x = w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16]; w[i] = (x << 1) | (x >>> 31); }
    let a = h[0], b = h[1], c = h[2], e = h[3], g = h[4];
    for (let i = 0; i < 80; i++) {
      const f = i < 20 ? ((b & c) | (~b & e)) + 0x5a827999 : i < 40 ? (b ^ c ^ e) + 0x6ed9eba1 : i < 60 ? ((b & c) | (b & e) | (c & e)) + 0x8f1bbcdc : (b ^ c ^ e) + 0xca62c1d6;
      const x = (((a << 5) | (a >>> 27)) + f + g + w[i]) | 0; g = e; e = c; c = (b << 30) | (b >>> 2); b = a; a = x;
    }
    h[0] = (h[0] + a) | 0; h[1] = (h[1] + b) | 0; h[2] = (h[2] + c) | 0; h[3] = (h[3] + e) | 0; h[4] = (h[4] + g) | 0;
  }
  update(d) {
    let p = 0; this.t += d.length;
    if (this.n) { while (p < d.length && this.n < 64) this.b[this.n++] = d[p++]; if (this.n === 64) { this._blk(this.b, 0); this.n = 0; } }
    for (; p + 64 <= d.length; p += 64) this._blk(d, p);
    while (p < d.length) this.b[this.n++] = d[p++];
    return this;
  }
  hex() {
    const t = this.t, pad = new Uint8Array((this.n < 56 ? 64 : 128) - this.n); pad[0] = 0x80; const v = new DataView(pad.buffer);
    v.setUint32(pad.length - 8, Math.floor(t / 0x20000000)); v.setUint32(pad.length - 4, (t * 8) >>> 0); this.update(pad);
    return Array.from(this.h, (x) => (x >>> 0).toString(16).padStart(8, '0')).join('');
  }
}

if (typeof module !== 'undefined') module.exports = { lzUnpack, lzPack, bitSwap, applyDelta, readVar, fixSector, Sha1 };
else self.PN = { lzUnpack, lzPack, bitSwap, applyDelta, readVar, fixSector, Sha1 };
