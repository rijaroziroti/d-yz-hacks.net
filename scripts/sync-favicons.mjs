import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const logoPath = path.join(publicDir, 'images', 'dayz-site-logo.png');

if (!fs.existsSync(logoPath)) {
  throw new Error(`Favicon source logo is missing: ${path.relative(root, logoPath)}`);
}

async function makePng(size, filename) {
  const buffer = await sharp(logoPath)
    .resize(size, size, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();
  fs.writeFileSync(path.join(publicDir, filename), buffer);
  return buffer;
}

const iconSizes = [16, 32, 48, 192, 512];
const iconBuffers = new Map();
for (const size of iconSizes) {
  iconBuffers.set(size, await makePng(size, `favicon-${size}.png`));
}

await makePng(180, 'apple-touch-icon.png');
await makePng(192, 'android-chrome-192x192.png');
await makePng(512, 'android-chrome-512x512.png');
await makePng(512, 'favicon.png');

function pngSetToIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);

  let offset = 6 + pngs.length * 16;
  const entries = pngs.map(({ size, data }) => {
    const entry = Buffer.alloc(16);
    entry[0] = size >= 256 ? 0 : size;
    entry[1] = size >= 256 ? 0 : size;
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += data.length;
    return entry;
  });

  return Buffer.concat([header, ...entries, ...pngs.map(({ data }) => data)]);
}

const ico = pngSetToIco([16, 32, 48].map((size) => ({ size, data: iconBuffers.get(size) })));
fs.writeFileSync(path.join(publicDir, 'favicon.ico'), ico);
console.log('Synced favicon PNG, ICO, Android, and Apple icons from the DayZ site logo.');
