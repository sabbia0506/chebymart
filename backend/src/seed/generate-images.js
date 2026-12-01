// Generate placeholder SVG gambar produk ChebyMart
// Tiap produk dapat satu file SVG, bentuk ikon ditentukan oleh field "icon" (dikelompokkan ke bentuk dasar),
// warna ditentukan oleh field "color" di products-data.js, supaya gambar selalu konsisten dengan nama produknya.

const fs = require('fs');
const path = require('path');
const products = require('./products-data');

const outDir = path.join(__dirname, '..', '..', '..', 'frontend', 'public', 'images', 'products');
fs.mkdirSync(outDir, { recursive: true });

function slugify(name) {
  return name.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

// Kelompokkan 50 icon key menjadi bentuk dasar supaya tetap representatif tanpa gambar bespoke satu-satu
const SHAPE_MAP = {
  apple: 'round-fruit', orange: 'round-fruit', tomato: 'round-fruit',
  banana: 'curved-fruit',
  carrot: 'elongated-veg', potato: 'elongated-veg',
  leaf: 'leaf',
  milk: 'carton', 'milk-can': 'can', 'choco-milk': 'carton',
  egg: 'oval',
  yogurt: 'cup',
  cheese: 'wedge',
  butter: 'block',
  bread: 'loaf',
  chips: 'bag', biscuit: 'disc-stack', wafer: 'disc-stack', nuts: 'bag', granola: 'bar',
  donut: 'ring',
  water: 'bottle', tea: 'bottle', juice: 'bottle', 'sports-drink': 'bottle', soda: 'bottle-can',
  coffee: 'mug',
  rice: 'sack', sugar: 'sack', salt: 'sack', flour: 'sack',
  oil: 'jerrycan', 'soy-sauce': 'bottle-dark',
  spice: 'pouch',
  chicken: 'cut-meat', beef: 'cut-meat', fish: 'fish', shrimp: 'shrimp', nugget: 'cut-meat', meatball: 'ball-group',
  soap: 'bottle-pump', shampoo: 'bottle-pump', sanitizer: 'bottle-pump', 'dish-soap': 'bottle-pump', 'air-freshener': 'bottle-pump',
  toothpaste: 'tube',
  wipes: 'pack',
  detergent: 'sack',
  tissue: 'box',
  'trash-bag': 'bag',
};

function shadeColor(hex, percent) {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, Math.max(0, ((n >> 16) & 0xff) + percent));
  const g = Math.min(255, Math.max(0, ((n >> 8) & 0xff) + percent));
  const b = Math.min(255, Math.max(0, (n & 0xff) + percent));
  return `rgb(${r},${g},${b})`;
}

function shapeSvg(shape, color) {
  const dark = shadeColor(color, -40);
  const light = shadeColor(color, 60);
  const cx = 150, cy = 150;
  switch (shape) {
    case 'round-fruit':
      return `<circle cx="${cx}" cy="${cy+10}" r="80" fill="${color}"/>
        <ellipse cx="${cx-28}" cy="${cy-18}" rx="26" ry="16" fill="${light}" opacity="0.55"/>
        <rect x="${cx-6}" y="${cy-92}" width="10" height="26" rx="4" fill="#6b4226"/>
        <ellipse cx="${cx+18}" cy="${cy-86}" rx="16" ry="9" fill="#588157" transform="rotate(-20 ${cx+18} ${cy-86})"/>`;
    case 'curved-fruit':
      return `<path d="M 80 210 Q 90 90 220 70 Q 230 110 190 150 Q 140 210 80 210 Z" fill="${color}"/>
        <path d="M 80 210 Q 90 90 220 70" stroke="${dark}" stroke-width="4" fill="none"/>`;
    case 'elongated-veg':
      return `<path d="M 150 60 Q 200 90 190 160 Q 185 220 150 235 Q 115 220 110 160 Q 100 90 150 60 Z" fill="${color}"/>
        <ellipse cx="135" cy="95" rx="18" ry="10" fill="${light}" opacity="0.5"/>
        <path d="M150 60 L150 35 M140 55 L130 32 M160 55 L170 32" stroke="#588157" stroke-width="6" stroke-linecap="round"/>`;
    case 'leaf':
      return `<path d="M150 50 C 220 70 230 150 150 250 C 70 150 80 70 150 50 Z" fill="${color}"/>
        <path d="M150 70 L150 230" stroke="${dark}" stroke-width="4"/>`;
    case 'carton':
      return `<path d="M100 70 L200 70 L200 240 L100 240 Z" fill="${color}"/>
        <path d="M100 70 L150 40 L200 70 Z" fill="${dark}"/>
        <rect x="100" y="140" width="100" height="18" fill="${light}" opacity="0.6"/>`;
    case 'can':
      return `<rect x="105" y="80" width="90" height="150" rx="8" fill="${color}"/>
        <ellipse cx="150" cy="80" rx="45" ry="12" fill="${light}"/>
        <ellipse cx="150" cy="230" rx="45" ry="12" fill="${dark}"/>`;
    case 'oval':
      return `<ellipse cx="${cx}" cy="${cy+10}" rx="62" ry="80" fill="${color}"/>
        <ellipse cx="${cx-18}" cy="${cy-30}" rx="18" ry="24" fill="${light}" opacity="0.6"/>`;
    case 'cup':
      return `<path d="M100 100 L200 100 L190 220 Q150 240 110 220 Z" fill="${color}"/>
        <ellipse cx="150" cy="100" rx="50" ry="14" fill="${light}"/>`;
    case 'wedge':
      return `<path d="M90 210 L210 210 L150 90 Z" fill="${color}"/>
        <circle cx="150" cy="170" r="8" fill="${dark}"/><circle cx="170" cy="190" r="6" fill="${dark}"/>`;
    case 'block':
      return `<rect x="90" y="110" width="120" height="80" rx="6" fill="${color}"/>
        <rect x="90" y="110" width="120" height="20" fill="${light}" opacity="0.5"/>`;
    case 'loaf':
      return `<path d="M90 150 Q90 100 150 95 Q210 100 210 150 L210 210 L90 210 Z" fill="${color}"/>
        <path d="M110 150 Q150 130 190 150" stroke="${dark}" stroke-width="3" fill="none"/>`;
    case 'bag':
      return `<path d="M100 100 L200 100 L210 220 L90 220 Z" fill="${color}"/>
        <path d="M120 100 Q150 70 180 100" stroke="${dark}" stroke-width="6" fill="none"/>`;
    case 'disc-stack':
      return `<ellipse cx="150" cy="200" rx="60" ry="16" fill="${dark}"/>
        <ellipse cx="150" cy="175" rx="60" ry="16" fill="${color}"/>
        <ellipse cx="150" cy="150" rx="60" ry="16" fill="${light}"/>`;
    case 'bar':
      return `<rect x="80" y="130" width="140" height="50" rx="10" fill="${color}"/>
        <rect x="95" y="130" width="10" height="50" fill="${light}" opacity="0.6"/>
        <rect x="130" y="130" width="10" height="50" fill="${light}" opacity="0.4"/>`;
    case 'ring':
      return `<circle cx="${cx}" cy="${cy}" r="75" fill="${color}"/>
        <circle cx="${cx}" cy="${cy}" r="30" fill="#f8f9fa"/>`;
    case 'bottle':
      return `<rect x="130" y="60" width="40" height="30" fill="${dark}"/>
        <path d="M125 90 L175 90 L185 220 Q150 235 115 220 Z" fill="${color}"/>
        <rect x="120" y="130" width="60" height="30" fill="${light}" opacity="0.5"/>`;
    case 'bottle-dark':
      return `<rect x="135" y="60" width="30" height="25" fill="#1d1d1d"/>
        <path d="M128 85 L172 85 L180 220 Q150 232 120 220 Z" fill="${color}"/>`;
    case 'bottle-can':
      return `<rect x="110" y="90" width="80" height="140" rx="10" fill="${color}"/>
        <ellipse cx="150" cy="90" rx="40" ry="10" fill="${light}"/>`;
    case 'mug':
      return `<path d="M100 110 L190 110 L185 210 Q145 225 105 210 Z" fill="${color}"/>
        <path d="M190 130 Q220 130 220 160 Q220 190 190 185" stroke="${color}" stroke-width="12" fill="none"/>`;
    case 'sack':
      return `<path d="M105 100 Q150 80 195 100 L205 220 Q150 240 95 220 Z" fill="${color}"/>
        <path d="M120 100 Q150 90 180 100" stroke="${dark}" stroke-width="4" fill="none"/>`;
    case 'jerrycan':
      return `<rect x="100" y="90" width="100" height="130" rx="10" fill="${color}"/>
        <rect x="130" y="65" width="30" height="30" fill="${dark}"/>
        <rect x="170" y="120" width="18" height="30" rx="6" fill="${light}"/>`;
    case 'pouch':
      return `<path d="M110 90 L190 90 L200 215 Q150 230 100 215 Z" fill="${color}"/>
        <rect x="120" y="90" width="60" height="16" fill="${dark}"/>`;
    case 'cut-meat':
      return `<ellipse cx="${cx}" cy="${cy}" rx="78" ry="55" fill="${color}"/>
        <ellipse cx="${cx}" cy="${cy}" rx="78" ry="55" fill="none" stroke="${dark}" stroke-width="4"/>`;
    case 'fish':
      return `<path d="M70 150 Q140 100 220 150 Q140 200 70 150 Z" fill="${color}"/>
        <path d="M70 150 L40 130 L40 170 Z" fill="${dark}"/>
        <circle cx="100" cy="140" r="5" fill="#1d1d1d"/>`;
    case 'shrimp':
      return `<path d="M100 200 Q70 140 110 90 Q160 70 190 110 Q200 150 160 170 Q130 190 100 200 Z" fill="${color}"/>`;
    case 'ball-group':
      return `<circle cx="120" cy="170" r="35" fill="${color}"/><circle cx="175" cy="150" r="35" fill="${dark}"/><circle cx="150" cy="200" r="30" fill="${color}"/>`;
    case 'bottle-pump':
      return `<rect x="120" y="100" width="60" height="130" rx="12" fill="${color}"/>
        <rect x="135" y="70" width="30" height="35" fill="${dark}"/>
        <rect x="160" y="55" width="10" height="25" fill="#6c757d"/>`;
    case 'tube':
      return `<path d="M100 100 L200 100 L190 190 Q150 210 110 190 Z" fill="${color}"/>
        <rect x="90" y="90" width="120" height="16" rx="6" fill="${dark}"/>`;
    case 'pack':
      return `<rect x="95" y="110" width="110" height="90" rx="10" fill="${color}"/>
        <rect x="95" y="110" width="110" height="24" fill="${dark}"/>`;
    case 'box':
      return `<rect x="95" y="100" width="110" height="110" rx="6" fill="${color}"/>
        <rect x="120" y="80" width="60" height="25" rx="10" fill="${light}"/>`;
    default:
      return `<circle cx="${cx}" cy="${cy}" r="80" fill="${color}"/>`;
  }
}

function buildSvg(product) {
  const shape = SHAPE_MAP[product.icon] || 'default';
  const body = shapeSvg(shape, product.color);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="300" height="300">
  <defs>
    <radialGradient id="bg" cx="50%" cy="38%" r="70%">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="1" stop-color="#eef2ee"/>
    </radialGradient>
  </defs>
  <rect width="300" height="300" rx="20" fill="url(#bg)"/>
  ${body}
</svg>`;
}

let count = 0;
const manifest = [];
for (const p of products) {
  const slug = slugify(p.name);
  const fileName = `${slug}.svg`;
  fs.writeFileSync(path.join(outDir, fileName), buildSvg(p));
  manifest.push({ name: p.name, image_file: fileName });
  count++;
}

console.log(`Generated ${count} product images in ${outDir}`);
module.exports = { slugify };
