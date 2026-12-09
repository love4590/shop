// Copies products, prices, hosting, FAQ, terms and payment methods from the shop bot's config.json
// to js/data.js, so the website always shows the same prices as Discord.
// Run after changing config.json:   node sync.js
const fs = require('fs');
const path = require('path');

const shopDir = path.join(__dirname, '..', '..', 'Discord', 'shop');
const config = JSON.parse(fs.readFileSync(path.join(shopDir, 'config.json'), 'utf8'));

// Copies the showcase screenshots (same ones as in Discord: max 4, in file name order) to img/<product id>/.
const IMAGE = /\.(png|jpe?g|gif|webp)$/i;
function pngSize(file) {
  const b = fs.readFileSync(file);
  return b.subarray(1, 4).toString() === 'PNG' ? { w: b.readUInt32BE(16), h: b.readUInt32BE(20) } : {};
}
function copyImages(id) {
  const from = path.join(shopDir, 'showcase', id);
  const to = path.join(__dirname, 'img', id);
  fs.rmSync(to, { recursive: true, force: true });
  if (!fs.existsSync(from)) return [];
  const names = fs.readdirSync(from).filter((n) => IMAGE.test(n)).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).slice(0, 4);
  fs.mkdirSync(to, { recursive: true });
  return names.map((name) => {
    fs.copyFileSync(path.join(from, name), path.join(to, name));
    return { src: `img/${id}/${name}`, ...pngSize(path.join(from, name)) };
  });
}

const data = {
  shopName: config.shopName,
  currency: config.currency,
  paymentMethods: config.paymentMethods,
  hosting: config.hosting,
  faq: config.faq,
  terms: config.terms,
  products: config.products.map((p) => ({
    id: p.id,
    name: p.name,
    emoji: p.emoji,
    price: p.price,
    hostedPrice: p.hostedPrice ?? p.price,
    hostingPrice: p.hostingPrice ?? config.hosting.pricePerMonth,
    description: p.description,
    features: p.features,
    images: copyImages(p.id),
  })),
};

const out = `// Made by sync.js from the shop bot's config.json. Do not edit by hand: change config.json and run "node sync.js".\nwindow.SHOP = ${JSON.stringify(data, null, 2)};\n`;
fs.writeFileSync(path.join(__dirname, 'js', 'data.js'), out);
const images = data.products.reduce((n, p) => n + p.images.length, 0);
console.log(`✅ js/data.js updated: ${data.products.length} products, ${images} screenshots, hosting ${data.currency}${data.hosting.pricePerMonth}/month`);
