NABEEL K & IRSHIFA NP — STATIC WEDDING RECEPTION WEBSITE

Live site: https://nabeel-irshifa-wedding.pages.dev/

Files:
- index.html        Main page content and link-preview (WhatsApp) tags
- style.css         Layout, colors, typography and responsive styles
- script.js         Opening card, petals, countdown, calendar download, music, share,
                    WhatsApp wishes and the "Contact Us" button
- og-preview.jpg    Image shown when the link is shared on WhatsApp and other apps
- wedding_nasheed.mp3  Background music: original soft Hijaz-maqam instrumental
                       (oud-style melody over a quiet drone, no vocals or drums, ~1 min loop)

Run locally:
  python3 -m http.server 8000
Then visit http://localhost:8000

No build command is needed. Publish directory: .

BEFORE SHARING:
1. In script.js, replace ADD_WHATSAPP_NUMBER with the family's WhatsApp number
   including country code, without +, spaces or punctuation (India: 91XXXXXXXXXX).
   Once a number is set, the "Need to Reach Us? / Contact Us" section appears.
2. Verify the exact spelling of all names, venue spelling and event details.
3. The map link searches Google Maps for "Parappan Square Venniyoor".
4. If the site moves to a different address, update the og:url, og:image and
   canonical links at the top of index.html.

The site is static. Guest wishes are composed in WhatsApp and are not stored on a server.
