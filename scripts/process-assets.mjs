import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const ARTIFACT_DIR = 'C:/Users/NB LAPTOP/.gemini/antigravity/brain/fdd09ee7-053c-415c-ae53-66ca51c97b6a';
const UPLOADED_LOGO = path.join(ARTIFACT_DIR, '.user_uploaded/media_1796307314288_b8c73a4c.png');
const PUBLIC_DIR = 'D:/APPs/CitiHousingBusiness.com/public';
const IMAGES_DIR = path.join(PUBLIC_DIR, 'images');

fs.mkdirSync(IMAGES_DIR, { recursive: true });
fs.mkdirSync(path.join(PUBLIC_DIR, 'maps'), { recursive: true });

async function processLogo() {
  if (!fs.existsSync(UPLOADED_LOGO)) {
    console.warn('Uploaded logo not found at:', UPLOADED_LOGO);
    return;
  }

  const { data, info } = await sharp(UPLOADED_LOGO)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  // Remove near-white background pixels cleanly with smooth anti-aliased edge feathering
  const pixels = Buffer.from(data);
  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];
    const a = pixels[i + 3];

    if (a === 0) continue;

    // White / near-white threshold -> transparent, soft ramp on edges
    const minC = Math.min(r, g, b);
    const maxC = Math.max(r, g, b);
    const spread = maxC - minC;

    if (minC > 240 && spread < 20) {
      pixels[i + 3] = 0;
    } else if (minC > 215 && spread < 28) {
      const factor = Math.max(0, Math.min(1, (240 - minC) / 25));
      pixels[i + 3] = Math.round(a * factor);
    }
  }

  const trimmed = sharp(pixels, {
    raw: { width: info.width, height: info.height, channels: 4 },
  }).trim({ threshold: 10 });

  const trimmedBuf = await trimmed.png().toBuffer();

  // Save crisp transparent WebP & PNG for header/footer/share + 64x64 favicon
  await sharp(trimmedBuf)
    .resize(256, 256, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .webp({ quality: 90, alphaQuality: 95 })
    .toFile(path.join(PUBLIC_DIR, 'logo.webp'));

  await sharp(trimmedBuf)
    .resize(256, 256, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png({ compressionLevel: 9 })
    .toFile(path.join(PUBLIC_DIR, 'logo.png'));

  await sharp(trimmedBuf)
    .resize(64, 64, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png({ compressionLevel: 9 })
    .toFile(path.join(PUBLIC_DIR, 'favicon.png'));

  const webpStats = fs.statSync(path.join(PUBLIC_DIR, 'logo.webp'));
  console.log(`Logo processed cleanly: logo.webp (${(webpStats.size / 1024).toFixed(1)} KB), logo.png, favicon.png`);
}

async function convertGeneratedImages() {
  const files = fs.readdirSync(ARTIFACT_DIR).filter((f) => f.endsWith('.jpg') || f.endsWith('.png'));

  const targets = [
    { prefix: 'raw_banner_1', out: 'banner-1.webp', width: 1440, height: 540, quality: 78 },
    { prefix: 'raw_banner_2', out: 'banner-2.webp', width: 1440, height: 540, quality: 78 },
    { prefix: 'raw_banner_3', out: 'banner-3.webp', width: 1440, height: 540, quality: 78 },
    { prefix: 'raw_cat_homes', out: 'cat-homes.webp', width: 800, height: 600, quality: 78 },
    { prefix: 'cat_plots', out: 'cat-plots.webp', width: 800, height: 600, quality: 78 },
    { prefix: 'cat_commercial', out: 'cat-commercial.webp', width: 800, height: 600, quality: 78 },
    { prefix: 'cat_flats', out: 'cat-flats.webp', width: 800, height: 600, quality: 78 },
  ];

  for (const t of targets) {
    const match = files.find((f) => f.startsWith(t.prefix));
    if (!match) {
      console.warn(`Missing generated image for ${t.prefix}`);
      continue;
    }
    const src = path.join(ARTIFACT_DIR, match);
    const dest = path.join(IMAGES_DIR, t.out);
    await sharp(src)
      .resize(t.width, t.height, { fit: 'cover', position: 'center' })
      .webp({ quality: t.quality, effort: 6 })
      .toFile(dest);
    const sz = fs.statSync(dest).size;
    console.log(`Compressed ${t.out}: ${(sz / 1024).toFixed(1)} KB`);
  }
}

await processLogo();
await convertGeneratedImages();
