/* Compact pure-JS QR Code SVG generator (ISO/IEC 18004, Byte mode, ECC-L, versions 1..10) */
(() => {
  "use strict";

  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGenPoly(ecLen) {
    let poly = [1];
    for (let i = 0; i < ecLen; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsCompute(data, ecLen) {
    const gen = rsGenPoly(ecLen);
    const out = new Uint8Array(ecLen);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ out[0];
      out.copyWithin(0, 1);
      out[ecLen - 1] = 0;
      if (factor !== 0) {
        for (let j = 0; j < ecLen; j++) {
          out[j] ^= gfMul(gen[j + 1], factor);
        }
      }
    }
    return out;
  }

  // [version]: [totalDataCodewords, ecPerBlock, numBlocksGroup1, dataPerBlockG1, numBlocksGroup2, dataPerBlockG2, alignCoords]
  const VERSIONS = {
    1:  [19,  7,  1, 19, 0, 0, []],
    2:  [34,  10, 1, 34, 0, 0, [6, 18]],
    3:  [55,  15, 1, 55, 0, 0, [6, 22]],
    4:  [80,  20, 1, 80, 0, 0, [6, 26]],
    5:  [108, 26, 1, 108, 0, 0, [6, 30]],
    6:  [136, 18, 2, 68, 0, 0, [6, 34]],
    7:  [156, 20, 2, 78, 0, 0, [6, 22, 38]],
    8:  [194, 24, 2, 97, 0, 0, [6, 24, 42]],
    9:  [232, 30, 2, 116, 0, 0, [6, 26, 46]],
    10: [274, 18, 2, 68, 2, 69, [6, 28, 50]],
    11: [324, 20, 4, 81, 0, 0, [6, 30, 54]],
    12: [370, 24, 2, 92, 2, 93, [6, 32, 58]]
  };

  function encodeQr(text) {
    const bytes = new TextEncoder().encode(text);
    let ver = 1;
    while (ver <= 12) {
      const lenBits = ver <= 9 ? 8 : 16;
      const capBits = VERSIONS[ver][0] * 8;
      if (4 + lenBits + bytes.length * 8 <= capBits) break;
      ver++;
    }
    if (ver > 12) throw new Error("QR payload too long");

    const [totalData, ecPerBlock, g1Count, g1Data, g2Count, g2Data, align] = VERSIONS[ver];
    const bits = [];
    const pushBits = (val, n) => { for (let i = n - 1; i >= 0; i--) bits.push((val >> i) & 1); };
    pushBits(0b0100, 4); // Byte mode
    pushBits(bytes.length, ver <= 9 ? 8 : 16);
    for (const b of bytes) pushBits(b, 8);
    const maxBits = totalData * 8;
    for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);
    const pads = [0xec, 0x11];
    let pi = 0;
    while (bits.length < maxBits) { pushBits(pads[pi++ & 1], 8); }

    const dataBytes = new Uint8Array(totalData);
    for (let i = 0; i < totalData; i++) {
      let v = 0;
      for (let b = 0; b < 8; b++) v = (v << 1) | bits[i * 8 + b];
      dataBytes[i] = v;
    }

    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (let i = 0; i < g1Count; i++) {
      const blk = dataBytes.slice(offset, offset + g1Data);
      offset += g1Data;
      dataBlocks.push(blk);
      ecBlocks.push(rsCompute(blk, ecPerBlock));
    }
    for (let i = 0; i < g2Count; i++) {
      const blk = dataBytes.slice(offset, offset + g2Data);
      offset += g2Data;
      dataBlocks.push(blk);
      ecBlocks.push(rsCompute(blk, ecPerBlock));
    }

    const codewords = [];
    const maxD = Math.max(g1Data, g2Data);
    for (let i = 0; i < maxD; i++) {
      for (const blk of dataBlocks) if (i < blk.length) codewords.push(blk[i]);
    }
    for (let i = 0; i < ecPerBlock; i++) {
      for (const blk of ecBlocks) codewords.push(blk[i]);
    }

    const size = ver * 4 + 17;
    const mod = Array.from({ length: size }, () => new Uint8Array(size));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    function setFunc(r, c, dark) {
      if (r < 0 || r >= size || c < 0 || c >= size) return;
      mod[r][c] = dark ? 1 : 0;
      isFunc[r][c] = 1;
    }

    function drawFinder(r, c) {
      for (let dy = -1; dy <= 7; dy++) {
        for (let dx = -1; dx <= 7; dx++) {
          const dark = dx >= 0 && dx <= 6 && dy >= 0 && dy <= 6 &&
            (dx === 0 || dx === 6 || dy === 0 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4));
          setFunc(r + dy, c + dx, dark);
        }
      }
    }

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    for (let i = 8; i < size - 8; i++) {
      setFunc(6, i, (i & 1) === 0);
      setFunc(i, 6, (i & 1) === 0);
    }

    for (const r of align) {
      for (const c of align) {
        if (isFunc[r][c]) continue;
        for (let dy = -2; dy <= 2; dy++) {
          for (let dx = -2; dx <= 2; dx++) {
            const dist = Math.max(Math.abs(dx), Math.abs(dy));
            setFunc(r + dy, c + dx, dist !== 1);
          }
        }
      }
    }

    // Reserve format & version areas
    for (let i = 0; i < 9; i++) { setFunc(8, i, false); setFunc(i, 8, false); }
    for (let i = 0; i < 8; i++) { setFunc(8, size - 1 - i, false); setFunc(size - 1 - i, 8, false); }
    setFunc(size - 8, 8, true);

    if (ver >= 7) {
      let rem = ver;
      for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
      const vBits = (ver << 12) | rem;
      for (let i = 0; i < 18; i++) {
        const bit = ((vBits >>> i) & 1) === 1;
        const a = size - 11 + (i % 3);
        const b = Math.floor(i / 3);
        setFunc(a, b, bit);
        setFunc(b, a, bit);
      }
    }

    // Place data bits with mask 0 ((r + c) % 2 === 0)
    const MASK = 0;
    let bitIdx = 0;
    const totalBits = codewords.length * 8;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) {
        for (let j = 0; j < 2; j++) {
          const col = right - j;
          const upward = ((right + 1) & 2) === 0;
          const row = upward ? size - 1 - vert : vert;
          if (isFunc[row][col]) continue;
          let dark = false;
          if (bitIdx < totalBits) {
            dark = ((codewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1) === 1;
            bitIdx++;
          }
          if (((row + col) % 2) === 0) dark = !dark;
          mod[row][col] = dark ? 1 : 0;
        }
      }
    }

    // Write format info for ECC-L (01) + MASK 0 (000) -> data = 0b01000 = 8
    const fmtData = (1 << 3) | MASK;
    let rem = fmtData;
    for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    const fmtBits = ((fmtData << 10) | rem) ^ 0x5412;
    for (let i = 0; i <= 5; i++) setFunc(8, i, ((fmtBits >>> i) & 1) === 1);
    setFunc(8, 7, ((fmtBits >>> 6) & 1) === 1);
    setFunc(8, 8, ((fmtBits >>> 7) & 1) === 1);
    setFunc(7, 8, ((fmtBits >>> 8) & 1) === 1);
    for (let i = 9; i < 15; i++) setFunc(14 - i, 8, ((fmtBits >>> i) & 1) === 1);
    for (let i = 0; i < 8; i++) setFunc(size - 1 - i, 8, ((fmtBits >>> i) & 1) === 1);
    for (let i = 8; i < 15; i++) setFunc(8, size - 15 + i, ((fmtBits >>> i) & 1) === 1);
    setFunc(size - 8, 8, true);

    return { size, mod };
  }

  window.renderQrSvg = function renderQrSvg(text, px = 216) {
    const { size, mod } = encodeQr(text);
    const pad = 3;
    const vb = size + pad * 2;
    let paths = "";
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (mod[r][c]) {
          paths += `M${c + pad},${r + pad}h1v1h-1z`;
        }
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 ${vb} ${vb}" shape-rendering="crispEdges" role="img" aria-label="Subscription QR Code"><rect width="${vb}" height="${vb}" rx="2" fill="#ffffff"/><path d="${paths}" fill="#0a0a0c"/></svg>`;
  };
})();
