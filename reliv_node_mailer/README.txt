━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  RELIV EMAIL AUTOMATION — Node.js + Nodemailer
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

REQUIREMENTS
  - Node.js installed (https://nodejs.org)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SETUP (ONE TIME)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Open Terminal / Command Prompt in this folder

2. Install dependencies:
   npm install

3. Gmail credentials are already set in .env:
   GMAIL_USER=relivcustomercare.in@gmail.com
   GMAIL_PASS=ibmj qnlx gchi cfke

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
RUN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

   node server.js

Then open browser → http://localhost:3000

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
HOW TO USE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Add brand name + their marketing/collab email
2. Click "Send to All Brands"
3. Each brand gets a fully personalised email:
   - Their name replaced everywhere in the email
   - A custom tagline generated for their brand
   - Sent individually (NOT cc'd together)
4. Live status dots: Green = sent, Red = failed

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
BRAND TAGLINES (auto-assigned)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Flo Mattress    → "Flo the Night. Reliv the Day."
Wakefit         → "Wake Right. Reliv the Night."
boAt            → "Plug In. Stand Out. Reliv the Beat."
Scaler          → "Scale Up. Reliv the Grind."
Physics Wallah  → "Study Hard. Reliv the Day."
Bewakoof        → "Be You. Be Bold. Reliv the Vibe."
Rapido          → "Ride Fast. Reliv the Journey."
Blinkit         → "Blink Once. Remember Forever. Reliv."
Zepto           → "Quick Delivery. Lasting Impact. Reliv."
Groww           → "Invest Smart. Reliv the Future."
CRED            → "Reward Smart. Reliv the Moment."
...and more (unknown brands get a default tagline)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
