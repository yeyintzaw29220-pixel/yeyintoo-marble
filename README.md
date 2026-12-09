# YE YINT OO — Sagyin Marble Website

## Folder Structure
```text
yeyintoo-website/
├── index.html
├── styles.css
├── products.js
├── app.js
└── images/
    ├── buddha-lustrous-white.jpg
    ├── buddha-honey-amber.jpg
    ├── buddha-matte-white.jpg
    └── logo.jpg (optional — automatic YYO fallback displays if omitted)
```

## Quick Setup
1. Save your 3 Buddha statue photos inside the `images/` folder using the exact filenames above.
2. Open `products.js` and replace the placeholder WhatsApp, Viber, LINE, Messenger, WeChat, and Email contacts inside `window.YYO_CONFIG.channels`.
3. To add more product images later, upload them to `images/` and update the `image: "images/your-file.jpg"` field inside `window.YYO_PRODUCTS` in `products.js`.
