// Makes the bot menu and order summary interactive. The page content itself is already in index.html
// (written by sync.js with js/render.js), so the page also works without JavaScript.
const shop = window.SHOP;
const view = window.makeShopRender(shop);
const $ = (id) => document.getElementById(id);

let product = shop.products.find((p) => document.querySelector(`input[name="product"][value="${p.id}"]`)?.checked) ?? shop.products[0];
let delivery = document.querySelector('input[name="delivery"]:checked')?.value ?? 'self';

function render() {
  for (const [id, text] of Object.entries(view.summary(product, delivery))) $(id).textContent = text;
}

for (const input of document.querySelectorAll('input[name="product"]')) {
  input.addEventListener('change', () => {
    product = shop.products.find((p) => p.id === input.value);
    render();
  });
}
for (const input of document.querySelectorAll('input[name="delivery"]')) {
  input.addEventListener('change', () => {
    delivery = input.value;
    render();
  });
}

$('year').textContent = new Date().getFullYear();
render();
