FATHIMA SHAHZA & MOHAMMED IRFAN — STATIC WEDDING WEBSITE

Files:
- index.html  Main page content
- style.css   Layout, colors, typography and responsive styles
- script.js   Opening card, petals, countdown, calendar download, music, share,
              WhatsApp wishes and the "Contact Us" button
- wedding_nasheed.mp3  Your local nasheed audio file

Run locally:
Open index.html in a browser, or run a local static server:
  python3 -m http.server 8000
Then visit http://localhost:8000

Deploy to Netlify:
1. Drag the fathima-shahza-wedding folder (or its ZIP contents) into Netlify Drop,
   or connect a Git repository containing these files.
2. No build command is needed. Publish directory: .

IMPORTANT BEFORE PUBLISHING:
1. In script.js, replace ADD_WHATSAPP_NUMBER with the family's WhatsApp number
   including country code, without +, spaces or punctuation (India: 91XXXXXXXXXX).
   Once a number is set, the "Need to Reach Us? / Contact Us" section appears.
2. Verify the exact spelling of all names, venue spelling and event details.
3. The map link currently searches Google Maps for "Hayath Convention Center Cherummuku".
4. Put wedding_nasheed.mp3 in this same folder as index.html. The Music control plays/pauses it.

The site is static. Guest wishes are composed in WhatsApp and are not stored on a server.

Push access test from Claude (2026-12-15).
