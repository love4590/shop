// Copies products, prices, hosting, FAQ, terms and payment methods from the shop bot's config.json
// to js/data.js, so the website always shows the same prices as Discord.
// Run after changing config.json:   node sync.js
const fs = require('fs');
const path = require('path');

const configPath = path.join(__dirname, '..', '..', 'Discord', 'shop', 'config.json');
const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));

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
  })),
};

const out = `// Made by sync.js from the shop bot's config.json. Do not edit by hand: change config.json and run "node sync.js".\nwindow.SHOP = ${JSON.stringify(data, null, 2)};\n`;
fs.writeFileSync(path.join(__dirname, 'js', 'data.js'), out);
console.log(`✅ js/data.js updated: ${data.products.length} products, hosting ${data.currency}${data.hosting.pricePerMonth}/month`);
