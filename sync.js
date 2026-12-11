// Copies products, prices, hosting, FAQ, terms and payment methods from the shop bot's config.json
// to js/data.js and index.html, so the website always shows the same prices as Discord.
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
// Writes the bots, FAQ, terms and prices straight into index.html, so search engines, link previews
// and visitors without JavaScript see the whole page. js/main.js only adds the clicking.
const view = require('./js/render.js')(data);
const htmlFile = path.join(__dirname, 'index.html');
let html = fs.readFileSync(htmlFile, 'utf8');
const between = (name, content) => {
  const re = new RegExp(`(<!-- sync:${name} -->)[\\s\\S]*?(\\n\\s*<!-- /sync:${name} -->)`);
  if (!re.test(html)) throw new Error(`Marker <!-- sync:${name} --> missing in index.html`);
  html = html.replace(re, (_, open, close) => `${open}\n        ${content}${close}`);
};
const setText = (id, text) => {
  const re = new RegExp(`(<(\\w+)[^>]*\\bid="${id}"[^>]*>)[^<]*(</\\2>)`);
  if (!re.test(html)) throw new Error(`Element #${id} missing in index.html`);
  html = html.replace(re, (_, open, tag, close) => open + text.replace(/&/g, '&amp;').replace(/</g, '&lt;') + close);
};
between('menu', view.menuHtml());
between('faq', view.faqHtml());
between('terms', view.termsHtml());
const texts = { ...view.fixedText, ...view.summary(data.products[0], 'self'), year: String(new Date().getFullYear()) };
for (const [id, text] of Object.entries(texts)) setText(id, text);
fs.writeFileSync(htmlFile, html);

const images = data.products.reduce((n, p) => n + p.images.length, 0);
console.log(`✅ js/data.js and index.html updated: ${data.products.length} products, ${images} screenshots, hosting ${data.currency}${data.hosting.pricePerMonth}/month`);
