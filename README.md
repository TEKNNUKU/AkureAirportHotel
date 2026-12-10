# Akure Airport Hotel: QR Experience (Next.js)

## Run locally
    npm install
    npm run dev        # http://localhost:3000

## Deploy (Vercel)
Push this folder to GitHub and import it in Vercel. Framework preset: Next.js. No settings needed.

## Edit contact details
`lib/data.js` holds the WhatsApp number, social links (Instagram, TikTok, Facebook), map links, room captions and hooks.
Paste your real Facebook page link into `facebook`. Until you do, the Facebook button opens a Facebook search for the hotel name.

## About protecting the code
A browser must receive the page's code and images to show them, so nobody can fully hide them from DevTools.
What this project does:
- production build is minified and bundled; source maps are off (`next.config.mjs`)
- `console.*` calls are stripped; X-Frame-Options blocks other sites embedding the page
For stronger deterrence, add an obfuscation step (e.g. `webpack-obfuscator`) and test thoroughly.
Keep anything truly private (API keys, customer data) on the server, never in this front-end code.
