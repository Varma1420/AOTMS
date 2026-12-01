import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const OUT_DIR = path.join(process.cwd(), 'public', 'images', 'menu');
fs.mkdirSync(OUT_DIR, { recursive: true });

// Query Wikimedia Commons for authentic high-res food photography for each dish
const DISH_QUERIES = [
  ['signature-chicken-biryani', 'Hyderabadi chicken dum biryani'],
  ['royal-mutton-biryani', 'Mutton biryani'],
  ['special-veg-biryani', 'Veg biryani vegetable pulao'],
  ['egg-biryani', 'Egg biryani'],
  ['prawns-biryani', 'Prawn biryani shrimp biryani'],
  ['fish-biryani', 'Fish biryani'],
  ['paneer-biryani', 'Paneer biryani'],
  ['chicken-family-pack', 'Biryani pot indian feast'],
  ['chicken-65', 'Chicken 65'],
  ['chicken-tikka', 'Chicken tikka'],
  ['chicken-lollipop', 'Chicken lollipop indian'],
  ['apollo-fish', 'Fried fish starter indian spicy'],
  ['paneer-65', 'Paneer tikka starter'],
  ['gobi-65', 'Gobi manchurian gobi 65'],
  ['butter-chicken', 'Butter chicken murgh makhani'],
  ['kadai-chicken', 'Kadai chicken curry'],
  ['andhra-chicken-curry', 'Indian chicken curry bowl'],
  ['paneer-butter-masala', 'Paneer butter masala'],
  ['dal-tadka', 'Dal tadka'],
  ['butter-naan', 'Butter naan bread'],
  ['garlic-naan', 'Garlic naan'],
  ['tandoori-roti', 'Tandoori roti'],
  ['pulka', 'Phulka chapati roti'],
  ['chicken-biryani-combo', 'Indian thali biryani'],
  ['mutton-biryani-combo', 'Mutton biryani plate'],
  ['veg-biryani-combo', 'Vegetarian indian thali'],
  ['family-biryani-feast', 'Indian biryani feast'],
  ['gulab-jamun', 'Gulab jamun'],
  ['double-ka-meetha', 'Double ka meetha shahi tukda'],
  ['kaju-katli', 'Kaju katli'],
  ['rasmalai', 'Rasmalai'],
  ['mango-lassi', 'Mango lassi'],
  ['sweet-lassi', 'Sweet lassi yogurt drink'],
  ['masala-buttermilk', 'Masala chaas buttermilk'],
  ['badam-milk', 'Badam milk almond saffron'],
  ['fresh-lime-soda', 'Fresh lime soda mint'],
  ['soft-drink', 'Cola glass ice drink'],
];

async function searchCommonsImage(query) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(
    query
  )}&gsrlimit=8&prop=imageinfo&iiprop=url|mime|size&iiurlwidth=900&format=json`;

  const res = await fetch(url, {
    headers: { 'User-Agent': 'AOTMS-Menu-Builder/1.0 (contact@aotms.in)' },
  });
  if (!res.ok) return null;
  const json = await res.json();
  const pages = Object.values(json?.query?.pages || {});
  // Sort by resolution & prefer jpg/png/webp
  const candidates = pages
    .map((p) => p.imageinfo?.[0])
    .filter(
      (info) =>
        info &&
        info.thumburl &&
        /^image\/(jpeg|png|webp)$/i.test(info.mime) &&
        info.width >= 500 &&
        info.height >= 350
    );

  // Prefer landscape / 4:3 food photos
  candidates.sort((a, b) => {
    const ratioA = Math.abs(a.width / a.height - 1.35);
    const ratioB = Math.abs(b.width / b.height - 1.35);
    return ratioA - ratioB;
  });

  return candidates[0]?.thumburl || null;
}

async function downloadAndSave(slug, imgUrl) {
  const res = await fetch(imgUrl, {
    headers: { 'User-Agent': 'AOTMS-Menu-Builder/1.0 (contact@aotms.in)' },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const arr = await res.arrayBuffer();
  const buf = Buffer.from(arr);

  await sharp(buf)
    .resize(680, 460, { fit: 'cover', position: 'attention' })
    .modulate({ saturation: 1.06, brightness: 1.02 })
    .webp({ quality: 82 })
    .toFile(path.join(OUT_DIR, `${slug}.webp`));
}

async function main() {
  const results = {};
  for (const [slug, query] of DISH_QUERIES) {
    try {
      let imgUrl = await searchCommonsImage(query);
      if (!imgUrl) {
        imgUrl = await searchCommonsImage(query.split(' ')[0] + ' indian food');
      }
      if (imgUrl) {
        await downloadAndSave(slug, imgUrl);
        results[slug] = `/images/menu/${slug}.webp`;
        console.log(`OK: ${slug}`);
      } else {
        console.warn(`MISS: ${slug}`);
      }
    } catch (err) {
      console.warn(`ERR ${slug}:`, err.message);
    }
  }
  console.log('Total saved:', Object.keys(results).length);
}

main();
