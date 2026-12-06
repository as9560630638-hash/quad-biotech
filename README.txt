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
  · connect-src allows https://formsubmit.co so fetch() to the AJAX
    endpoint works — don't narrow this directive
- Subresource Integrity (SRI) on Font Awesome CDN
- rel="noopener noreferrer" on all external links
- .htaccess sets X-Content-Type-Options, X-Frame-Options, HSTS,
  Permissions-Policy, Referrer-Policy at the server level
- Form honeypot blocks most spam bots

WORKING FEATURES
- Enquiry + Contact forms:
  · Primary (cPanel / PHP hosts): sends directly via same-origin send-enquiry.php
    from noreply@quadbiotech.com to quadbiotech@gmail.com (passes domain SPF)
  · Fallback (static hosts without PHP): falls back to FormSubmit AJAX with an
    8.5s timeout so submissions never freeze if FormSubmit is down
  · WhatsApp + Email App fallback buttons pre-filled with the visitor's details
    directed to +91-9896265464 / quadbiotech@gmail.com
- Phone / WhatsApp / Email quick-dial buttons in sidebar + footer
- Brochure PDF download (65-page QUAD_BIOTECH_APPROVAL.pdf)
- Searchable + paginated ingredients table
- Auto-scrolling product marquee (pauses on hover)
- Scroll animations, subtle 3D card tilt

CONTACT FORM — ONE-TIME ACTIVATION (IMPORTANT)
Forms POST to https://formsubmit.co/ajax/quadbiotech@gmail.com (free,
no signup, no API key). The FIRST submission after go-live triggers
a confirmation email FROM FormSubmit to quadbiotech@gmail.com. The
inbox owner must click the link in that email ONCE to activate the
endpoint — from then on every submission lands in the inbox instantly.

If a user ever gets a "could not send" message on the form, they can
still press the "Send via WhatsApp" button right below the form —
it opens WhatsApp with their name/email/message pre-filled, directed
to +91-9896265464. Zero backend dependency.

To change the receiving email later:
  1. In index.html + softgel.html, find each form's action attribute
     (4 forms total — modal + footer on each page) and replace
     "quadbiotech@gmail.com" with the new address.
  2. The first submission to the new address re-triggers FormSubmit's
     activation click. One-time only.

CLOUDFLARE / CDN CACHING NOTE (IMPORTANT)
If the live domain is fronted by Cloudflare (or any aggressive CDN),
the edge may cache style.css / script.js for days, hiding new uploads.
Three options when deploying updates:
  · Easiest: Cloudflare dashboard → Caching → Purge Everything
  · Second: bump the ?v=NN query in the two <link>/<script> tags
    inside index.html and softgel.html (already pinned at ?v=NN in
    this ZIP — increment on every meaningful CSS/JS change)
  · Third: set Cloudflare page rule "Cache Level: Bypass" for
    *.css and *.js if you want zero caching on code files

CONTACT INFO SHOWN ON SITE
- Phone:    +91-9896265464
- Email:    quadbiotech@gmail.com
- WhatsApp: wa.me/919896265464
- Address:  Shop no. 16, Ward no. 7, near Tulsidass Petrol Pump,
            Gharaunda, Haryana, India
- Update in both index.html and softgel.html if they change

BROWSER SUPPORT
- Chrome / Edge / Firefox / Safari (latest 2 versions)
- Mobile responsive down to 320px width

TOTAL SIZE
~6 MB
