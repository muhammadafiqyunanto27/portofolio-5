import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const outDir = path.resolve('public/images');
await fs.mkdir(outDir, { recursive: true });

// Curated Unsplash architectural, minimalist, dark/neutral photography
const assets = [
  {
    name: 'hero-architecture.webp',
    url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85',
    width: 1440,
    height: 1152,
  },
  {
    name: 'project-acoustics.webp',
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    width: 1600,
    height: 900,
  },
  {
    name: 'project-mobility.webp',
    url: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1600&q=85',
    width: 1400,
    height: 960,
  },
  {
    name: 'project-archive.webp',
    url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=85',
    width: 1200,
    height: 1200,
  },
  {
    name: 'project-kora.webp',
    url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85',
    width: 1440,
    height: 900,
  },
  {
    name: 'about-studio.webp',
    url: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85',
    width: 960,
    height: 1200,
  },
  {
    name: 'approach-light.webp',
    url: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1400&q=85',
    width: 1280,
    height: 960,
  },
  {
    name: 'detail-material.webp',
    url: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=85',
    width: 1200,
    height: 900,
  },
];

for (const asset of assets) {
  const res = await fetch(asset.url);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${asset.name}: ${res.status} ${res.statusText}`);
  }
  const buffer = Buffer.from(await res.arrayBuffer());
  const outPath = path.join(outDir, asset.name);
  await sharp(buffer)
    .resize(asset.width, asset.height, { fit: 'cover', position: 'attention' })
    .webp({ quality: 82 })
    .toFile(outPath);
  const stat = await fs.stat(outPath);
  console.log(`Saved ${asset.name} (${Math.round(stat.size / 1024)} KB)`);
}
