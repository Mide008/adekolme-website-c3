// scripts/fetch-yebotech-images.mjs
// Downloads the manufacturer photos for products added from yebotech.com and saves them
// as 640px webp in public/p. Run once on your own machine: npm run fetch:images
// Confirm Adekolme may reuse Yebotech photography (it is the authorised representative) before launch.
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';

const base = 'https://yebotech.com/wp-content/uploads/2025/';
const files = {
  'pad-45-black': '03/Yebotech-YL20-PDL-03.jpg',
  'display-lock': '05/Cellphone-Display-Lock-Front.jpg',
  'key-safe': '03/Yebotech-info-Secure-Key-Storage.jpg',
};

await mkdir('public/p', { recursive: true });
let failed = 0;
for (const [id, path] of Object.entries(files)) {
  try {
    const res = await fetch(base + path);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const buf = Buffer.from(await res.arrayBuffer());
    const out = await sharp(buf).flatten({ background: '#ffffff' }).resize(640, 640, { fit: 'contain', background: '#ffffff' }).webp({ quality: 86 }).toBuffer();
    await writeFile(`public/p/${id}.webp`, out);
    console.log('saved', id);
  } catch (e) {
    failed++;
    console.error('failed', id, e.message);
  }
}
process.exit(failed ? 1 : 0);
