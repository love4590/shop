// Builds the bot menu, the order summary, FAQ and terms from js/data.js (made by sync.js from config.json).
const shop = window.SHOP;
const money = (n) => `${shop.currency}${Number.isInteger(n) ? n : n.toFixed(2)}`;
const $ = (id) => document.getElementById(id);

// Longer descriptions per product, from the product READMEs. Prices and short features come from config.json.
const DETAILS = {
  moderation: {
    points: [
      'Kick, ban, unban and timeouts',
      'Warnings: 3 warnings give an automatic 1 hour timeout',
      'Spam filter for invite links, mention spam, flooding and your own blocked words',
      'Purge messages, slowmode, lock and unlock channels',
      'A log channel with a case number for every action',
    ],
    extra: 'Set up with one command: /setup',
    shots: ['The /help command with all moderation commands', 'Setup turns on the spam filter and makes a log channel', 'The private log channel for your staff', 'The welcome message after adding the bot'],
  },
  ticket: {
    points: [
      'A ticket panel with a button, or a menu with several ticket types',
      'A short question form before the ticket opens',
      'A private channel for the member and your support team',
      'Claim button, add or remove people, rename tickets',
      'Every closed ticket saved as a transcript and sent to the member',
    ],
    extra: 'Set up with one command: /setup',
    shots: ['The ticket panel with an Open a ticket button', 'The question form members fill in', 'A new ticket with Claim and Close buttons', 'The transcript members get when their ticket closes'],
  },
  economy: {
    points: [
      'Coins from /daily with a streak bonus, /weekly, /work and chatting',
      'A server shop that can sell roles, with optional limited stock',
      'Leaderboard, balance with rank, paying friends and an inventory',
      'Coinflip with a maximum bet, or turned off',
      'Your own currency name and emoji, rewards and cooldowns',
    ],
    extra: 'Members can start right away with /daily',
    shots: ['The /daily reward', 'The /balance card with rank and streak', 'Earning coins with /work', 'The welcome message after adding the bot'],
  },
  custom: {
    points: ['Your own commands and features', 'Your own name and avatar', 'Price and delivery time agreed in your ticket before we start'],
    link: { href: '#custom', text: 'See examples of custom bots' },
  },
};

const isCustom = (p) => p.id === 'custom';
const from = (p) => (isCustom(p) ? 'from ' : '');
// One-time price for a delivery choice: buying the code, or hosted by us
const priceOf = (p, choice) => (choice === 'hosted' ? p.hostedPrice : p.price);

// Screenshots from Discord (copied by sync.js). Custom bots have their own section further down.
function shotsHtml(p, details) {
  if (isCustom(p) || !p.images?.length) return '';
  const imgs = p.images.map((img, i) => {
    const alt = details.shots?.[i] ?? `Screenshot ${i + 1} of the ${p.name}`;
    const size = img.w ? ` width="${img.w}" height="${img.h}"` : '';
    return `<img src="${img.src}"${size} alt="${alt}" loading="lazy">`;
  });
  return `<span class="item-shots">${imgs.join('')}</span>`;
}

let product = shop.products[0];
let delivery = 'self';

// ---------- Menu ----------
const menu = $('menu');
for (const p of shop.products) {
  const details = DETAILS[p.id] ?? { points: p.features };
  const label = document.createElement('label');
  label.className = 'item';
  label.innerHTML = `
    <input type="radio" name="product" value="${p.id}">
    <span class="item-body">
      <span class="item-emoji" aria-hidden="true">${p.emoji}</span>
      <span class="item-name">${p.name}</span>
      <span class="item-price">${from(p)}${money(p.price)}<small>or ${money(p.hostedPrice)} + ${money(p.hostingPrice)}/mo hosted</small></span>
      <span class="item-desc">${p.description}</span>
      <span class="item-details">
        <ul>${details.points.map((t) => `<li>${t}</li>`).join('')}</ul>
        ${details.extra ? `<span class="extra">${details.extra}</span>` : ''}
        ${details.link ? `<a class="extra" href="${details.link.href}">${details.link.text}</a>` : ''}
        ${shotsHtml(p, details)}
      </span>
    </span>`;
  const input = label.querySelector('input');
  input.checked = p === product;
  input.addEventListener('change', () => {
    product = p;
    render();
  });
  menu.append(label);
}

for (const input of document.querySelectorAll('input[name="delivery"]')) {
  input.addEventListener('change', () => {
    delivery = input.value;
    render();
  });
}

// ---------- Order summary ----------
function render() {
  const hosted = delivery === 'hosted';
  $('r-name').textContent = `${product.emoji} ${product.name}`;
  $('r-price').textContent = from(product) + money(priceOf(product, delivery));
  $('r-self-price').textContent = from(product) + money(product.price);
  $('r-hosted-price').textContent = `${from(product)}${money(product.hostedPrice)} + ${money(product.hostingPrice)}/month`;
  $('r-delivery-note').textContent = hosted ? shop.hosting.hosted : shop.hosting.selfHost;

  const total = priceOf(product, delivery) + (hosted ? product.hostingPrice : 0);
  $('r-total').textContent = from(product) + money(total);
  const notes = [];
  if (hosted) notes.push(`Includes the 1st month of hosting. After that ${money(product.hostingPrice)} a month.`);
  if (isCustom(product)) notes.push('The final price is agreed in your ticket.');
  $('r-total-note').textContent = notes.join(' ');

  $('r-how').textContent = `In our server, open the order channel and pick ${product.name}.`;
}

$('r-pay').textContent = shop.paymentMethods.map((m) => m.replace(/^\S+\s/, '')).join(' or ');
const readyMade = shop.products.filter((p) => !isCustom(p));
const custom = shop.products.find(isCustom);
$('hosting-price').textContent = money(shop.hosting.pricePerMonth);
$('self-from').textContent = money(Math.min(...readyMade.map((p) => p.price)));
$('hosted-from').textContent = money(Math.min(...readyMade.map((p) => p.hostedPrice)));
if (custom) {
  $('custom-price').textContent = money(custom.hostedPrice);
  $('custom-code-price').textContent = money(custom.price);
}

// ---------- FAQ and terms ----------
$('faq-list').innerHTML = shop.faq
  .map((f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`)
  .join('');
$('terms-list').innerHTML = shop.terms.map((t) => `<li>${t}</li>`).join('');

$('year').textContent = new Date().getFullYear();
render();
