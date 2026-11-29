QUAD BIOTECH — WEBSITE DELIVERY
================================

WHAT'S INSIDE
- index.html          Homepage
- softgel.html        About Softgel page
- style.css           All styling
- script.js           All interactions
- .htaccess           Server config (security, compression, caching)
- assets/img/         Images + favicon set
- assets/             Brochure PDF, encapsulation video
- README.txt          This file

TECH STACK
- Pure HTML / CSS / JavaScript — no build step, no framework
- Font Awesome 6 (CDN, SRI-pinned)
- Google Fonts (CDN)
- Fully static — no backend, no database

HOSTING REQUIREMENTS
- Any standard web host that serves static files
- Works with: cPanel / Hostinger / GoDaddy / Namecheap / Bluehost
- Also works with: Netlify / Vercel / GitHub Pages / Cloudflare Pages
- No PHP, no Node.js, no database
- SSL / HTTPS recommended (free Let's Encrypt via cPanel)

UPLOAD STEPS (cPanel / shared hosting)
1. Log in to hosting control panel
2. Open File Manager, navigate to public_html/ (or www/ root)
3. Upload this ZIP, right-click, Extract
4. Make sure index.html sits at the root — not inside a subfolder
5. IMPORTANT: enable "Show Hidden Files" in File Manager settings before
   extracting, so .htaccess is visible and applied
6. Visit yourdomain.com — site is live

AFTER SSL IS ACTIVE
Open .htaccess in a text editor, find the "Force HTTPS" block, and
uncomment the four lines (remove the # at the start). This redirects
all http:// visitors to https:// automatically.

SECURITY IN PLACE
- Content-Security-Policy meta tag blocks unauthorized scripts
- Subresource Integrity (SRI) on Font Awesome CDN
- rel="noopener noreferrer" on all external links
- .htaccess sets X-Content-Type-Options, X-Frame-Options, HSTS,
  Permissions-Policy, Referrer-Policy at the server level
- Form honeypot blocks most spam bots

WORKING FEATURES
- Enquiry + Contact forms → emails to quadbiotech@gmail.com
- Phone / WhatsApp / Email quick-dial buttons
- Brochure PDF download (65-page QUAD_BIOTECH_APPROVAL.pdf)
- Searchable + paginated ingredients table
- Auto-scrolling product marquee (pauses on hover)
- Scroll animations, 3D tilt cards

CONTACT FORM — ONE-TIME ACTIVATION
Forms go to FormSubmit (free, no signup). First submission after
go-live triggers a confirmation email to quadbiotech@gmail.com.
Click the link once in that email — from then on, every submission
lands directly in the inbox.

CONTACT INFO SHOWN ON SITE
- Phone:   +91-9896265464
- Email:   quadbiotech@gmail.com
- WhatsApp: wa.me/919896265464
- Address: Shop no. 16, Ward no. 7, near Tulsidass Petrol Pump,
           Gharaunda, Haryana, India
- Update in both index.html and softgel.html if they change

BROWSER SUPPORT
- Chrome / Edge / Firefox / Safari (latest 2 versions)
- Mobile responsive down to 320px width

TOTAL SIZE
~5 MB
