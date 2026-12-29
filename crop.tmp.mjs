import sharp from 'sharp';
const [,, src, top, h, out, w] = process.argv;
const m = await sharp(src).metadata();
await sharp(src).extract({ left: 0, top: +top, width: m.width, height: Math.min(+h, m.height - +top) }).resize({ width: +(w||800) }).png().toFile(out);
