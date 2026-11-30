const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

// CRC32 calculation for PNG chunks
function makeCRCTable() {
  let c;
  const crcTable = [];
  for (let n = 0; n < 256; n++) {
    c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    }
    crcTable[n] = c;
  }
  return crcTable;
}

const crcTable = makeCRCTable();

function crc32(buf) {
  let crc = 0 ^ (-1);
  for (let i = 0; i < buf.length; i++) {
    crc = (crc >>> 8) ^ crcTable[(crc ^ buf[i]) & 0xFF];
  }
  return (crc ^ (-1)) >>> 0;
}

function createChunk(type, data) {
  const len = data.length;
  const buf = Buffer.alloc(12 + len);
  buf.writeUInt32BE(len, 0);
  buf.write(type, 4);
  data.copy(buf, 8);
  const typeAndData = buf.subarray(4, 8 + len);
  const crc = crc32(typeAndData);
  buf.writeUInt32BE(crc, 8 + len);
  return buf;
}

function generatePNG(size) {
  const width = size;
  const height = size;

  // IHDR chunk
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type 6: RGBA
  ihdr[10] = 0; // compression
  ihdr[11] = 0; // filter
  ihdr[12] = 0; // interlace

  const ihdrChunk = createChunk('IHDR', ihdr);

  // Raw image data with 1 byte filter per row
  const rowBytes = width * 4;
  const rawData = Buffer.alloc(height * (1 + rowBytes));

  const center = size / 2;
  const radius = size * 0.44;
  const crossW = size * 0.14;
  const crossH = size * 0.52;

  let offset = 0;
  for (let y = 0; y < height; y++) {
    rawData[offset++] = 0; // No filter for row
    for (let x = 0; x < width; x++) {
      const dx = x - center;
      const dy = y - center;
      const dist = Math.sqrt(dx * dx + dy * dy);

      // Default background: deep graphite #0f0d13
      let r = 15, g = 13, b = 19, a = 255;

      // Outer badge circle/squircle
      if (dist <= radius) {
        // Red badge emergency gradient
        r = 24; g = 20; b = 32;
      }

      // Pulse ring
      if (Math.abs(dist - (radius * 0.75)) < size * 0.02) {
        r = 255; g = 59; b = 59; a = 220;
      }

      // Emergency Cross (vertical bar)
      const inV = Math.abs(dx) <= crossW / 2 && Math.abs(dy + size * 0.05) <= crossH / 2;
      // Emergency Cross (horizontal bar)
      const inH = Math.abs(dy + size * 0.05) <= crossW / 2 && Math.abs(dx) <= crossH / 2;

      if (inV || inH) {
        r = 255; g = 59; b = 59; a = 255;
      }

      // Center bright beacon
      if (Math.sqrt(dx * dx + (dy + size * 0.05) * (dy + size * 0.05)) < crossW * 0.4) {
        r = 255; g = 255; b = 255; a = 255;
      }

      rawData[offset++] = r;
      rawData[offset++] = g;
      rawData[offset++] = b;
      rawData[offset++] = a;
    }
  }

  const compressedData = zlib.deflateSync(rawData);
  const idatChunk = createChunk('IDAT', compressedData);
  const iendChunk = createChunk('IEND', Buffer.alloc(0));

  const pngHeader = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  return Buffer.concat([pngHeader, ihdrChunk, idatChunk, iendChunk]);
}

const iconsDir = path.join(__dirname, '..', 'public', 'icons');
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

fs.writeFileSync(path.join(iconsDir, 'icon-192.png'), generatePNG(192));
fs.writeFileSync(path.join(iconsDir, 'icon-512.png'), generatePNG(512));
console.log('Successfully generated icon-192.png and icon-512.png');

