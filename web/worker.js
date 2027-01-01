// 작업기: 재료 찾기(그대로 둔 파일 또는 zip) → 해시 확인 → 고치기 → 결과 해시 확인 → 한 벌을 묶은 zip 하나
// 앞에 pnlib.js 와 apply.js 가 붙어서 한 덩어리로 들어간다. 바깥으로 나가는 요청 없음.
'use strict';
(function () {
    const post = (m) => self.postMessage(m), DIR = 'Policenauts_KR_0.9.2/', OUTZIP = 'Policenauts_KR_0.9.2.zip';
  class Stop extends Error { constructor(code, v) { super(code); this.code = code; this.v = v || {}; } }
  let tick = 0; const prog = (phase, done, total, force) => { const n = Date.now(); if (force || n - tick > 120) { tick = n; post({ t: 'prog', phase, done, total }); } };
  const crcT = new Int32Array(256); for (let i = 0; i < 256; i++) { let c = i; for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xedb88320 : c >>> 1; crcT[i] = c; }
  const crc = (c, d) => { for (let i = 0; i < d.length; i++) c = crcT[(c ^ d[i]) & 255] ^ (c >>> 8); return c; };
  const bytes = async (b, p, n) => new Uint8Array(await b.slice(p, p + n).arrayBuffer());

  // ---- 재료 찾기: 이름이 아니라 크기로 고르고 해시로 가린다 ----
  async function listZip(f) {
    const tail = await bytes(f, Math.max(0, f.size - 65557), 65557), v = new DataView(tail.buffer); let e = tail.length - 22;
    while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) return [];
    const n = v.getUint16(e + 10, true), cs = v.getUint32(e + 12, true), co = v.getUint32(e + 16, true), c = await bytes(f, co, cs), w = new DataView(c.buffer), out = [];
    for (let i = 0, p = 0; i < n && w.getUint32(p, true) === 0x02014b50; i++) {
      const m = w.getUint16(p + 10, true), z = w.getUint32(p + 20, true), u = w.getUint32(p + 24, true), a = w.getUint16(p + 28, true), b = w.getUint16(p + 30, true), k = w.getUint16(p + 32, true), h = w.getUint32(p + 42, true);
      out.push({ size: u, open: async () => { const q = new DataView((await bytes(f, h, 30)).buffer), s = h + 30 + q.getUint16(26, true) + q.getUint16(28, true), part = f.slice(s, s + z); if (m === 0) return part.stream(); if (m === 8) return part.stream().pipeThrough(new DecompressionStream('deflate-raw')); throw new Stop('zip', { name: f.name }); }, name: f.name });
      p += 46 + a + b + k;
    }
    return out;
  }
  async function find(files, man) {
    const want = { cd: man.cd.in[0], hd: man.hd.in[0], ccd: 1727, sub: 25690656 }, got = {}, seen = [];
    for (const f of files) {
      const h = f.size > 22 ? await bytes(f, 0, 4) : [0]; let items;
      if (h[0] === 0x50 && h[1] === 0x4b && h[2] === 3) items = await listZip(f); else items = [{ size: f.size, open: async () => f.stream(), name: f.name }];
      for (const it of items) { seen.push([it.name, it.size]); for (const k in want) if (it.size === want[k] && !got[k]) got[k] = it; }
    }
    return { got, seen };
  }
  async function each(it, fn) { const r = (await it.open()).getReader(); let n = 0; for (;;) { const { done, value } = await r.read(); if (done) break; fn(value, n); n += value.length; } return n; }
  async function whole(it) { const o = new Uint8Array(it.size); await each(it, (d, n) => { if (n + d.length > o.length) throw new Stop('zip', { name: it.name }); o.set(d, n); }); return o; }
  const sha = (d) => new Sha1().update(d).hex();

  // ---- 결과 zip: 누르지 않고 담음 ----
  const enc = new TextEncoder();
  const head = (name, size, c, time) => { const nb = enc.encode(name), b = new Uint8Array(30 + nb.length), v = new DataView(b.buffer); v.setUint32(0, 0x04034b50, true); v.setUint16(4, 20, true); v.setUint16(6, 0x800, true); v.setUint32(10, time, true); v.setUint32(14, c, true); v.setUint32(18, size, true); v.setUint32(22, size, true); v.setUint16(26, nb.length, true); b.set(nb, 30); return b; };
  const cent = (e, time) => { const nb = enc.encode(e.name), b = new Uint8Array(46 + nb.length), v = new DataView(b.buffer); v.setUint32(0, 0x02014b50, true); v.setUint16(4, 20, true); v.setUint16(6, 20, true); v.setUint16(8, 0x800, true); v.setUint32(12, time, true); v.setUint32(16, e.crc, true); v.setUint32(20, e.size, true); v.setUint32(24, e.size, true); v.setUint16(28, nb.length, true); v.setUint32(42, e.at, true); b.set(nb, 46); return b; };

  async function run(msg) {
    const t0 = Date.now(), raw = Uint8Array.from(atob(msg.pkg), (c) => c.charCodeAt(0)), pk = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
    const ml = new DataView(pk.buffer).getUint32(0, true), man = JSON.parse(new TextDecoder().decode(pk.subarray(4, 4 + ml))), bin = pk.subarray(4 + ml);
    const { got, seen } = await find(msg.files, man); post({ t: 'found', cd: !!got.cd, hd: !!got.hd, extra: !!(got.ccd && got.sub) });
    if (!got.cd || !got.hd) throw new Stop('missing', { cd: !!got.cd, hd: !!got.hd, seen: seen.slice(0, 6) });
    if (msg.t === 'check') return;
    const time = (0x5d98 << 16) >>> 0; let root; try { root = await navigator.storage.getDirectory(); } catch (e) { throw new Stop('opfs'); }
    try { await root.removeEntry(OUTZIP); } catch (e) { }
    const h = await (await root.getFileHandle(OUTZIP, { create: true })).createSyncAccessHandle(), ent = [];
    try {
      h.truncate(0);
      // 하드: 통째로 메모리에서
      const a = await whole(got.hd); { const x = sha(a); if (x === man.hd.out[1]) throw new Stop('already'); if (x !== man.hd.in[1]) throw new Stop('hash', { what: 'hd' }); } post({ t: 'ok', what: 'hd' });
      const o = a.slice(); PNA.applyOps(man.hd.ops, bin, { read: (p, n) => a.subarray(p, p + n) }, { write: (p, d) => o.set(d, p) }, (i, n) => prog('hd', i, n)); if (sha(o) !== man.hd.out[1]) throw new Stop('result', { what: 'hd' });
      // CD: 옮겨 적으며 해시, 그다음 바뀔 섹터만 고침
      const nm = DIR + 'Policenauts.img', at = head(nm, 0, 0, time).length, size = man.cd.in[0], s1 = new Sha1();
      const got1 = await each(got.cd, (d, n) => { h.write(d, { at: at + n }); s1.update(d); prog('copy', n + d.length, size); }); { const x = s1.hex(); if (x === man.cd.out[1]) throw new Stop('already'); if (got1 !== size || x !== man.cd.in[1]) throw new Stop('hash', { what: 'cd' }); } post({ t: 'ok', what: 'cd' });
      const hit = new Map(), sec = (l) => { const b = new Uint8Array(2352); h.read(b, { at: at + l * 2352 }); return b; };
      const read = (p, n) => { const r = new Uint8Array(n); for (let i = 0; i < n;) { const l = Math.floor((p + i) / 2048), q = (p + i) % 2048, k = Math.min(2048 - q, n - i); r.set(sec(l).subarray(16 + q, 16 + q + k), i); i += k; } return r; };
      const write = (p, d) => { for (let i = 0; i < d.length;) { const l = Math.floor((p + i) / 2048), q = (p + i) % 2048, k = Math.min(2048 - q, d.length - i); if (!hit.has(l)) hit.set(l, sec(l)); hit.get(l).set(d.subarray(i, i + k), 16 + q); i += k; } };
      PNA.applyOps(man.cd.ops, bin, { read }, { write }, (i, n) => prog('cd', i, n)); for (const [l, s] of hit) { fixSector(s, l); h.write(s, { at: at + l * 2352 }); }
      const s2 = new Sha1(), buf = new Uint8Array(4 << 20); let c = -1; for (let p = 0; p < size;) { const v = buf.subarray(0, Math.min(buf.length, size - p)); h.read(v, { at: at + p }); s2.update(v); c = crc(c, v); p += v.length; prog('verify', p, size); }
      if (s2.hex() !== man.cd.out[1]) throw new Stop('result', { what: 'cd' });
      let end = at + size; h.write(head(nm, size, ~c >>> 0, time), { at: 0 }); ent.push({ name: nm, size, crc: ~c >>> 0, at: 0 });
      const put = (name, d) => { const k = ~crc(-1, d) >>> 0, b = head(DIR + name, d.length, k, time); h.write(b, { at: end }); h.write(d, { at: end + b.length }); ent.push({ name: DIR + name, size: d.length, crc: k, at: end }); end += b.length + d.length; };
      put('Policenauts.hdi', o); let extra = 0;
      put('game.ini', enc.encode('[game]\r\ntitle=폴리스너츠 0.9.2\r\ndisk_c=Policenauts.hdi\r\ncd=Policenauts.ccd\r\nboot_drive=C\r\nmouse=required\r\n'));   // 큐하치 X 가 하드 · CD · 마우스를 바로 알아보게
      if (got.ccd && got.sub) { const x = await whole(got.ccd), y = await whole(got.sub); if (sha(x) === man.ccd && sha(y) === man.sub) { put('Policenauts.ccd', x); put('Policenauts.sub', y); extra = 1; } }
      const cs = end; for (const e of ent) { const b = cent(e, time); h.write(b, { at: end }); end += b.length; }
      const z = new Uint8Array(22), v = new DataView(z.buffer); v.setUint32(0, 0x06054b50, true); v.setUint16(8, ent.length, true); v.setUint16(10, ent.length, true); v.setUint32(12, end - cs, true); v.setUint32(16, cs, true); h.write(z, { at: end }); end += 22; h.truncate(end); h.flush(); h.close();
      post({ t: 'done', name: OUTZIP, size: end, cd: man.cd.out[1], hd: man.hd.out[1], extra, sec: Math.round((Date.now() - t0) / 1000) });
    } catch (e) { try { h.close(); } catch (x) { } try { await root.removeEntry(OUTZIP); } catch (x) { } throw e; }
  }
  self.onmessage = (ev) => {
    const m = ev.data;
    if (m.t === 'clean') { (async () => { const r = await navigator.storage.getDirectory(); try { await r.removeEntry(OUTZIP); } catch (e) { } post({ t: 'cleaned' }); })(); return; }
    run(m).catch((e) => post({ t: 'err', code: e instanceof Stop ? e.code : e && e.name === 'QuotaExceededError' ? 'space' : 'other', v: e.v || {}, text: String(e && e.message || e) }));
  };
})();
