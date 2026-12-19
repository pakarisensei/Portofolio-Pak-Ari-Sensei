import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

// CRC32 helper for PNG chunks
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4);
  const combined = Buffer.concat([typeBuf, data]);
  crc.writeUInt32BE(crc32(combined), 0);
  return Buffer.concat([len, combined, crc]);
}

function encodePNG(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const raw = Buffer.alloc(height * (1 + width * 4));
  for (let y = 0; y < height; y++) {
    const rowStart = y * (1 + width * 4);
    raw[rowStart] = 0; // filter type 0
    rgba.copy(raw, rowStart + 1, y * width * 4, (y + 1) * width * 4);
  }

  const compressed = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);
}

// 7x9 bitmap font for "A" and "S"
const GLYPH_A = [
  '0011100',
  '0111110',
  '1100011',
  '1100011',
  '1111111',
  '1111111',
  '1100011',
  '1100011',
  '1100011',
];

const GLYPH_S = [
  '0111110',
  '1111111',
  '1100000',
  '1111100',
  '0111110',
  '0000111',
  '0000011',
  '1111111',
  '0111110',
];

function sampleGlyph(glyph, u, v) {
  if (u < 0 || u >= 1 || v < 0 || v >= 1) return 0;
  const gx = Math.min(6, Math.floor(u * 7));
  const gy = Math.min(8, Math.floor(v * 9));
  return glyph[gy][gx] === '1' ? 1 : 0;
}

function renderIcon(size, maskable = false) {
  const rgba = Buffer.alloc(size * size * 4);
  const cx = size / 2;
  const cy = size / 2;
  // Safe zone scale: maskable icons keep the ring & letters inside central 76% circle
  const scale = maskable ? 0.78 : 0.92;
  const outerR = (size * 0.36) * scale;
  const ringHalfWidth = Math.max(2, size * 0.022 * scale);
  const cornerRadius = maskable ? 0 : size * 0.21;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;

      // Rounded rect mask for non-maskable icons
      if (!maskable) {
        const dx = Math.max(cornerRadius - x, 0, x - (size - 1 - cornerRadius));
        const dy = Math.max(cornerRadius - y, 0, y - (size - 1 - cornerRadius));
        const distCorner = Math.hypot(dx, dy);
        if (distCorner > cornerRadius + 0.5) {
          rgba[idx] = 0;
          rgba[idx + 1] = 0;
          rgba[idx + 2] = 0;
          rgba[idx + 3] = 0;
          continue;
        }
      }

      // Base dark metallic background gradient (#0f2537 -> #071018)
      const t = (x + y) / (2 * size);
      let r = Math.round(15 * (1 - t) + 6 * t);
      let g = Math.round(37 * (1 - t) + 14 * t);
      let b = Math.round(55 * (1 - t) + 22 * t);

      const distCenter = Math.hypot(x - cx, y - cy);

      // Subtle radial glow
      const glow = Math.max(0, 1 - distCenter / (size * 0.48));
      r = Math.min(255, Math.round(r + glow * 16));
      g = Math.min(255, Math.round(g + glow * 34));
      b = Math.min(255, Math.round(b + glow * 50));

      // Inner dark circle fill
      if (distCenter < outerR) {
        r = 11;
        g = 25;
        b = 38;
      }

      // Glowing sky-blue ring around badge
      const ringDist = Math.abs(distCenter - outerR);
      if (ringDist <= ringHalfWidth + 1.0) {
        const alpha = Math.max(0, Math.min(1, 1 - (ringDist - ringHalfWidth + 0.5)));
        const ringR = 56;
        const ringG = 189;
        const ringB = 248;
        r = Math.round(r * (1 - alpha) + ringR * alpha);
        g = Math.round(g * (1 - alpha) + ringG * alpha);
        b = Math.round(b * (1 - alpha) + ringB * alpha);
      }

      // Render "AS" monogram in center
      const glyphH = outerR * 0.88;
      const glyphW = glyphH * (7 / 9);
      const gap = glyphW * 0.18;
      const totalW = glyphW * 2 + gap;
      const startX = cx - totalW / 2;
      const startY = cy - glyphH / 2;

      let inLetter = 0;
      if (y >= startY && y < startY + glyphH) {
        const v = (y - startY) / glyphH;
        if (x >= startX && x < startX + glyphW) {
          const u = (x - startX) / glyphW;
          inLetter = sampleGlyph(GLYPH_A, u, v);
        } else if (x >= startX + glyphW + gap && x < startX + totalW) {
          const u = (x - (startX + glyphW + gap)) / glyphW;
          inLetter = sampleGlyph(GLYPH_S, u, v);
        }
      }

      if (inLetter) {
        const vt = (y - startY) / glyphH;
        r = Math.round(255 * (1 - vt * 0.15));
        g = Math.round(255 * (1 - vt * 0.08));
        b = 255;
      }

      rgba[idx] = r;
      rgba[idx + 1] = g;
      rgba[idx + 2] = b;
      rgba[idx + 3] = 255;
    }
  }

  return encodePNG(size, size, rgba);
}

const targets = [
  { file: 'pwa-192x192.png', size: 192, maskable: false },
  { file: 'pwa-512x512.png', size: 512, maskable: false },
  { file: 'pwa-maskable-512x512.png', size: 512, maskable: true },
  { file: 'apple-touch-icon.png', size: 180, maskable: true },
];

for (const t of targets) {
  const buf = renderIcon(t.size, t.maskable);
  const pubPath = path.resolve('public', t.file);
  const rootPath = path.resolve(t.file);
  fs.writeFileSync(pubPath, buf);
  fs.writeFileSync(rootPath, buf);
  console.log(`Generated ${t.file} (${buf.length} bytes)`);
}
fs.copyFileSync(path.resolve('public/icon.svg'), path.resolve('icon.svg'));
