// Made by sync.js from the shop bot's config.json. Do not edit by hand: change config.json and run "node sync.js".
window.SHOP = {
  "shopName": "ByteShop",
  "currency": "€",
  "paymentMethods": [
    "💳 PayPal",
    "🏦 iDEAL / Wero"
  ],
  "hosting": {
    "pricePerMonth": 2,
    "selfHost": "You buy the bot's code and get a step-by-step guide, and run it yourself. No monthly costs.",
    "hosted": "We keep your bot online 24/7. You only invite it to your server."
  },
  "faq": [
    {
      "q": "How do I order a bot?",
      "a": "Pick a product in the order channel. A private ticket opens where we help you."
    },
    {
      "q": "How long does delivery take?",
      "a": "Ready-made bots usually within 1–3 days. Custom bots depend on the size of the project."
    },
    {
      "q": "How can I pay?",
      "a": "See the payment-methods channel. Payment is only arranged inside your ticket."
    },
    {
      "q": "Do I get support after buying?",
      "a": "Yes! Customers get access to the Customers area, including bot-help."
    },
    {
      "q": "Can you host the bot for me?",
      "a": "Yes! When you order, choose ☁️ Hosted by ByteShop and we keep your bot online 24/7 for a small monthly fee. Hosting is also the cheapest way to start. Or choose 📥 Self-host: you buy the code and run it yourself, with no monthly costs."
    }
  ],
  "terms": [
    "Payment is made in advance, before we start building your bot.",
    "Ready-made bots are delivered within 1–3 days after payment. Custom bots: delivery time is agreed in your ticket.",
    "Refunds are possible as long as we have not started working on your bot. After delivery, no refunds.",
    "You get 14 days of free bug fixes after delivery. New features cost extra.",
    "Purchased bots are for your own server(s) only and may not be resold or shared.",
    "The ByteShop branding and credits in a bot may not be removed or changed.",
    "Hosting by ByteShop is paid per month in advance. If you don't renew, your bot goes offline until you pay again.",
    "By ordering, you agree to these terms."
  ],
  "products": [
    {
      "id": "moderation",
      "name": "Moderation Bot",
      "emoji": "🛡️",
      "price": 10,
      "hostedPrice": 3,
      "hostingPrice": 2,
      "description": "Keep your server safe and clean.",
      "features": [
        "Kick, ban & timeout",
        "Automatic spam filter",
        "Log channel for every action"
      ]
    },
    {
      "id": "ticket",
      "name": "Ticket Bot",
      "emoji": "🎫",
      "price": 12,
      "hostedPrice": 4,
      "hostingPrice": 2,
      "description": "Professional support through tickets.",
      "features": [
        "Ticket panel with buttons",
        "Private ticket channels",
        "Logs of closed tickets"
      ]
    },
    {
      "id": "economy",
      "name": "Economy Bot",
      "emoji": "💰",
      "price": 15,
      "hostedPrice": 5,
      "hostingPrice": 2,
      "description": "Coins, a shop and leaderboards for your community.",
      "features": [
        "Daily rewards",
        "Custom server shop",
        "Leaderboard"
      ]
    },
    {
      "id": "custom",
      "name": "Custom Bot",
      "emoji": "⚙️",
      "price": 30,
      "hostedPrice": 20,
      "hostingPrice": 3,
      "description": "A bot fully made to order. These are starting prices.",
      "features": [
        "Your own features",
        "Your own name & avatar"
      ]
    }
  ]
};
